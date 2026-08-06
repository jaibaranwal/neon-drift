import { VehiclePhysics } from './physics/VehiclePhysics';
import { InputManager } from './input/InputManager';
import { ThreeRenderer } from './render/ThreeRenderer';
import { audioEngine } from './audio/AudioEngine';
import { TrackSpawner, TrackEntity } from './track/TrackSpawner';
import { GameMode, TransformSnapshot, VehicleConfig, TrackConfig } from '../types/game';

export interface GameEngineCallbacks {
  onScoreUpdate: (score: number, multiplier: number, speed: number, nitro: number) => void;
  onCoinCollected: (totalCoins: number) => void;
  onTimeTrialCheckpoint?: (timeAdded: number) => void;
  onGameOver: (finalScore: number, coinsEarned: number, maxCombo: number) => void;
}

export class GameEngine {
  private physics: VehiclePhysics;
  private inputManager: InputManager;
  private renderer: ThreeRenderer;
  private trackSpawner: TrackSpawner;

  private mode: GameMode = 'ENDLESS';
  private callbacks: GameEngineCallbacks | null = null;

  // Game Loop state
  private isRunning: boolean = false;
  private isPaused: boolean = false;
  private lastTime: number = 0;
  private timeRemaining: number = 60; // For Time Trial mode
  private maxComboReached: number = 1;

  constructor(vehicleConfig: VehicleConfig, trackConfig?: TrackConfig) {
    this.physics = new VehiclePhysics(vehicleConfig);
    this.inputManager = new InputManager();
    this.renderer = new ThreeRenderer(trackConfig);
    this.trackSpawner = new TrackSpawner();
    this.renderer.setVehicle(vehicleConfig);
  }

  public init(container: HTMLElement, mode: GameMode, seed?: number | string) {
    this.mode = mode;
    this.renderer.init(container);
    this.trackSpawner.reset(seed || Date.now());
    this.timeRemaining = mode === 'TIME_TRIAL' ? 45 : 0;
    this.maxComboReached = 1;
    this.physics.reset(0, 0);

    // Spawn initial checkpoint for time trial
    if (mode === 'TIME_TRIAL') {
      this.trackSpawner.spawnCheckpoint(300);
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
    audioEngine.startMusic();

    requestAnimationFrame(this.loop);
  }

  public pause() {
    this.isPaused = true;
    audioEngine.stopMusic();
  }

  public resume() {
    if (!this.isRunning) return;
    this.isPaused = false;
    this.lastTime = performance.now();
    audioEngine.startMusic();
    requestAnimationFrame(this.loop);
  }

  public stop() {
    this.isRunning = false;
    this.isPaused = false;
    audioEngine.stopMusic();
  }

  private loop = (time: number) => {
    if (!this.isRunning || this.isPaused) return;

    const dt = Math.min(0.05, (time - this.lastTime) / 1000);
    this.lastTime = time;

    // 1. Get Inputs & Step Physics
    const input = this.inputManager.getCurrentFrame();
    const snapshot = this.physics.update(dt, input);

    if (snapshot.multiplier > this.maxComboReached) {
      this.maxComboReached = snapshot.multiplier;
    }

    // 2. Audio updates
    const speedNormalized = snapshot.speed / 50;
    audioEngine.updateEngine(speedNormalized, input.throttle > 0);
    audioEngine.updateDrift(snapshot.isDrifting, snapshot.driftAngle);

    if (input.nitro && snapshot.nitroGauge > 0) {
      audioEngine.playNitroSound();
    }

    // 3. Track Entity Updates & Collision Resolution
    const entities = this.trackSpawner.update(snapshot.position.z, dt);
    this.checkCollisions(snapshot, entities);

    // 4. Time Trial Countdown
    if (this.mode === 'TIME_TRIAL') {
      this.timeRemaining -= dt;
      if (this.timeRemaining <= 0) {
        this.gameOver();
        return;
      }
    }

    // 5. Render Scene Frame
    this.renderer.update(snapshot, dt);

    // 6. Notify Callbacks
    if (this.callbacks) {
      this.callbacks.onScoreUpdate(
        snapshot.score,
        snapshot.multiplier,
        Math.floor(snapshot.speed * 3.6), // Convert to km/h
        snapshot.nitroGauge
      );
    }

    requestAnimationFrame(this.loop);
  };

  private checkCollisions(snapshot: TransformSnapshot, entities: TrackEntity[]) {
    const px = snapshot.position.x;
    const pz = snapshot.position.z;
    const pWidth = 1.8;
    const pDepth = 3.8;

    for (const e of entities) {
      if (e.collected) continue;

      const overlapX = Math.abs(px - e.x) < (pWidth + e.width) / 2;
      const overlapZ = Math.abs(pz - e.z) < (pDepth + e.depth) / 2;

      // Near Miss Check for Traffic Cars
      if (e.type === 'TRAFFIC_CAR' && !overlapX && Math.abs(pz - e.z) < 2.0) {
        const dist = Math.abs(px - e.x);
        if (dist > (pWidth + e.width) / 2 && dist < 2.5 && snapshot.speed > 25) {
          e.collected = true; // Mark so near miss only triggers once per traffic car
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
          this.physics.speed = Math.min(75, this.physics.speed + 20);
          this.physics.nitroGauge = 100;
          audioEngine.playNitroSound();
          this.renderer.triggerScreenShake(0.3);
        } else if (e.type === 'EMP_ZONE') {
          e.collected = true;
          this.physics.nitroGauge = 0;
          this.physics.speed *= 0.7;
          audioEngine.playCrashSound();
          this.renderer.triggerScreenShake(0.5);
        } else if (e.type === 'CHECKPOINT') {
          e.collected = true;
          this.timeRemaining += 15;
          audioEngine.playAchievementSound();
          if (this.callbacks && this.callbacks.onTimeTrialCheckpoint) {
            this.callbacks.onTimeTrialCheckpoint(15);
          }
          // Spawn next checkpoint gate ahead
          this.trackSpawner.spawnCheckpoint(pz + 450);
        } else if (e.type === 'TRAFFIC_CAR' || e.type === 'NEON_BARRIER') {
          // Hard Crash impact
          this.physics.speed *= 0.3;
          this.physics.breakCombo();
          this.renderer.triggerScreenShake(0.8);
          audioEngine.playCrashSound();

          if (this.mode === 'DAILY_CHALLENGE' || this.mode === 'ENDLESS') {
            // Endless mode / Daily mode ends on hard crash at high speed if fatal crash rule applies
            if (snapshot.speed > 35) {
              this.gameOver();
              return;
            }
          }
        }
      }
    }
  }

  public gameOver() {
    this.stop();
    audioEngine.playCrashSound();
    if (this.callbacks) {
      this.callbacks.onGameOver(
        this.physics.currentScore,
        this.physics.coinsCollected,
        this.maxComboReached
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
