import { VehiclePhysics } from './physics/VehiclePhysics';
import { InputManager, inputManager } from './input/InputManager';
import { ThreeRenderer, VisualSettings } from './render/ThreeRenderer';
import { audioEngine } from './audio/AudioEngine';
import { TrackSpawner, TrackEntity } from './track/TrackSpawner';
import { GameMode, TransformSnapshot, VehicleConfig, TrackConfig } from '../types/game';
import { TRACKS } from '../data/gameData';

export interface GameEngineCallbacks {
  onScoreUpdate: (score: number, multiplier: number, speed: number, nitro: number, distance: number) => void;
  onCoinCollected: (totalCoins: number) => void;
  onTimeTrialCheckpoint?: (timeAdded: number) => void;
  onGameOver: (finalScore: number, coinsEarned: number, maxCombo: number, distance: number) => void;
}

export class GameEngine {
  private physics: VehiclePhysics;
  private inputManager: InputManager;
  private renderer: ThreeRenderer;
  private trackSpawner: TrackSpawner;

  private mode: GameMode = 'ENDLESS';
  private trackConfig: TrackConfig;
  private callbacks: GameEngineCallbacks | null = null;

  // Game Loop state
  private isRunning: boolean = false;
  private isPaused: boolean = false;
  private isCrashing: boolean = false;
  private crashTimer: number = 0;
  private rafId: number | null = null;
  private lastTime: number = 0;
  private timeRemaining: number = 60;
  private maxComboReached: number = 1;
  private lastNitroSoundTime: number = 0;

  constructor(vehicleConfig: VehicleConfig, trackConfig: TrackConfig = TRACKS[0]) {
    this.trackConfig = trackConfig;
    this.physics = new VehiclePhysics(vehicleConfig, trackConfig.roadWidth);
    this.inputManager = inputManager;
    this.renderer = new ThreeRenderer(trackConfig);
    this.trackSpawner = new TrackSpawner(Date.now(), trackConfig.roadWidth);
    this.renderer.setVehicle(vehicleConfig);
  }

  public init(container: HTMLElement, mode: GameMode, seed?: number | string) {
    this.mode = mode;
    this.inputManager.init();
    this.inputManager.reset();
    this.renderer.init(container);
    this.trackSpawner.reset(seed || Date.now(), this.trackConfig.roadWidth);
    this.timeRemaining = mode === 'TIME_TRIAL' ? 45 : 0;
    this.maxComboReached = 1;
    this.isCrashing = false;
    this.crashTimer = 0;
    this.physics.reset(0, 0);

    // Spawn initial checkpoint for time trial
    if (mode === 'TIME_TRIAL') {
      this.trackSpawner.spawnCheckpoint(300);
    }

    // Render initial frame immediately so scene is never blank on frame 0
    const initialSnapshot = this.physics.update(0, this.inputManager.getCurrentFrame());
    const initialEntities = this.trackSpawner.update(0, 0);
    this.renderer.update(initialSnapshot, 0, initialEntities);
  }

  public applySettings(visual: Partial<VisualSettings>, audio?: { master: number; sfx: number; music: number }) {
    this.renderer.setVisualSettings(visual);
    if (audio) {
      audioEngine.setVolumes(audio.master, audio.sfx, audio.music);
    }
  }

  public setCallbacks(callbacks: GameEngineCallbacks) {
    this.callbacks = callbacks;
  }

  public start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.isPaused = false;
    this.lastTime = performance.now();

    audioEngine.init();
    audioEngine.resume();
    audioEngine.startMusic();

    this.rafId = requestAnimationFrame(this.loop);
  }

  public pause() {
    if (!this.isRunning || this.isPaused) return;
    this.isPaused = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.inputManager.reset();
    audioEngine.stopMusic();
    audioEngine.updateEngine(0, false);
    audioEngine.updateDrift(false, 0);
  }

  public resume() {
    if (!this.isRunning || !this.isPaused) return;
    this.isPaused = false;
    this.lastTime = performance.now();
    this.inputManager.reset();
    audioEngine.resume();
    audioEngine.startMusic();
    this.rafId = requestAnimationFrame(this.loop);
  }

  public stop() {
    this.isRunning = false;
    this.isPaused = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    audioEngine.stopAllAudio();
  }

  private loop = (time: number) => {
    if (!this.isRunning || this.isPaused) return;

    const dt = Math.min(0.05, Math.max(0.001, (time - this.lastTime) / 1000));
    this.lastTime = time;

    if (this.isCrashing) {
      this.crashTimer -= dt;
      const entities = this.trackSpawner.getEntities();
      const snap = this.physics.update(0, {
        sequence: 0,
        timestamp: time,
        steering: 0,
        throttle: 0,
        brake: 0,
        handbrake: false,
        nitro: false,
      });
      this.renderer.update(snap, dt, entities);
      if (this.crashTimer <= 0) {
        this.gameOver();
        return;
      }
      this.rafId = requestAnimationFrame(this.loop);
      return;
    }

    // 1. Get Inputs & Step Physics
    const input = this.inputManager.getCurrentFrame();
    const snapshot = this.physics.update(dt, input);

    if (snapshot.multiplier > this.maxComboReached) {
      this.maxComboReached = snapshot.multiplier;
    }

    // 2. Audio updates
    const speedNormalized = Math.abs(snapshot.speed) / 50;
    audioEngine.updateEngine(speedNormalized, input.throttle > 0);
    audioEngine.updateDrift(snapshot.isDrifting, snapshot.driftAngle);

    if (input.nitro && snapshot.nitroGauge > 0 && time - this.lastNitroSoundTime > 450) {
      audioEngine.playNitroSound();
      this.lastNitroSoundTime = time;
    }

    // 3. Track Entity Updates & Collision Resolution
    const entities = this.trackSpawner.update(snapshot.position.z, dt);
    this.checkCollisions(snapshot, entities);

    if (this.isCrashing) {
      this.rafId = requestAnimationFrame(this.loop);
      return;
    }

    // 4. Time Trial Countdown
    if (this.mode === 'TIME_TRIAL') {
      this.timeRemaining -= dt;
      if (this.timeRemaining <= 0) {
        this.gameOver();
        return;
      }
    }

    // 5. Render Scene Frame with Track Entities
    this.renderer.update(snapshot, dt, entities);

    // 6. Notify Callbacks
    if (this.callbacks) {
      this.callbacks.onScoreUpdate(
        snapshot.score,
        snapshot.multiplier,
        Math.floor(Math.abs(snapshot.speed) * 3.6),
        snapshot.nitroGauge,
        snapshot.distance ?? Math.floor(this.physics.distance)
      );
    }

    this.rafId = requestAnimationFrame(this.loop);
  };

  private triggerCrashImpact(snapshot: TransformSnapshot) {
    if (this.isCrashing) return;
    this.isCrashing = true;
    this.crashTimer = 0.35;
    this.physics.speed = 0;
    this.physics.breakCombo();
    this.renderer.emitSparks(snapshot.position);
    this.renderer.triggerScreenShake(0.95);
    audioEngine.stopMusic();
    audioEngine.updateEngine(0, false);
    audioEngine.updateDrift(false, 0);
    audioEngine.playCrashSound();
  }

  private checkCollisions(snapshot: TransformSnapshot, entities: TrackEntity[]) {
    const px = snapshot.position.x;
    const pz = snapshot.position.z;
    const pWidth = 1.6;
    const pDepth = 3.4;

    for (const e of entities) {
      if (e.collected) continue;

      const overlapX = Math.abs(px - e.x) < (pWidth + e.width) / 2;
      const overlapZ = Math.abs(pz - e.z) < (pDepth + e.depth) / 2;

      // Near Miss Check for Traffic Cars
      if (e.type === 'TRAFFIC_CAR' && !e.nearMissTriggered && !overlapX && Math.abs(pz - e.z) < 2.5) {
        const dist = Math.abs(px - e.x);
        if (dist > (pWidth + e.width) / 2 && dist < 2.8 && snapshot.speed > 20) {
          e.nearMissTriggered = true;
          this.physics.registerNearMiss();
          audioEngine.playCoinSound();
        }
      }

      if (overlapX && overlapZ) {
        if (e.type === 'COIN') {
          e.collected = true;
          this.physics.addCoins(1);
          audioEngine.playCoinSound();
          if (this.callbacks) {
            this.callbacks.onCoinCollected(this.physics.coinsCollected);
          }
        } else if (e.type === 'SPEED_PAD') {
          e.collected = true;
          this.physics.speed = Math.min(75, Math.max(this.physics.speed, 25) + 18);
          this.physics.nitroGauge = 100;
          audioEngine.playNitroSound();
          this.renderer.triggerScreenShake(0.3);
        } else if (e.type === 'EMP_ZONE') {
          e.collected = true;
          this.physics.nitroGauge = 0;
          this.physics.speed *= 0.65;
          this.physics.breakCombo();
          audioEngine.playCrashSound();
          this.renderer.triggerScreenShake(0.5);
        } else if (e.type === 'CHECKPOINT') {
          e.collected = true;
          this.timeRemaining += 15;
          audioEngine.playAchievementSound();
          if (this.callbacks && this.callbacks.onTimeTrialCheckpoint) {
            this.callbacks.onTimeTrialCheckpoint(15);
          }
          this.trackSpawner.spawnCheckpoint(pz + 450);
        } else if (e.type === 'TRAFFIC_CAR' || e.type === 'NEON_BARRIER') {
          this.triggerCrashImpact(snapshot);
          return;
        }
      }
    }
  }

  public gameOver() {
    this.stop();
    if (this.callbacks) {
      this.callbacks.onGameOver(
        this.physics.currentScore,
        this.physics.coinsCollected,
        this.maxComboReached,
        Math.floor(this.physics.distance)
      );
    }
  }

  public getTimeRemaining(): number {
    return Math.max(0, Math.ceil(this.timeRemaining));
  }

  public destroy() {
    this.stop();
    this.inputManager.destroy();
    this.renderer.destroy();
  }
}
