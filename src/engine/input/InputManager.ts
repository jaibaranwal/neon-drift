import { InputFrame } from '../../types/game';

export class InputManager {
  private keys: Record<string, boolean> = {};
  private touchSteer: number = 0;
  private touchThrottle: number = 0;
  private touchBrake: number = 0;
  private touchHandbrake: boolean = false;
  private touchNitro: boolean = false;
  private sequenceNumber: number = 0;

  // Steering & Throttle Damping State
  private smoothedSteer: number = 0;
  private lastTimestamp: number = performance.now();

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', (e) => this.onKeyDown(e));
      window.addEventListener('keyup', (e) => this.onKeyUp(e));
    }
  }

  private onKeyDown(e: KeyboardEvent) {
    this.keys[e.code] = true;
  }

  private onKeyUp(e: KeyboardEvent) {
    this.keys[e.code] = false;
  }

  public setTouchSteer(value: number) {
    this.touchSteer = Math.max(-1, Math.min(1, value));
  }

  public setTouchThrottle(value: number) {
    this.touchThrottle = Math.max(0, Math.min(1, value));
  }

  public setTouchBrake(value: number) {
    this.touchBrake = Math.max(0, Math.min(1, value));
  }

  public setTouchHandbrake(active: boolean) {
    this.touchHandbrake = active;
  }

  public setTouchNitro(active: boolean) {
    this.touchNitro = active;
  }

  public getCurrentFrame(): InputFrame {
    this.sequenceNumber++;
    const now = performance.now();
    const dt = Math.min(0.05, (now - this.lastTimestamp) / 1000);
    this.lastTimestamp = now;

    // Keyboard raw inputs
    let targetSteer = 0;
    if (this.keys['KeyA'] || this.keys['ArrowLeft']) targetSteer -= 1;
    if (this.keys['KeyD'] || this.keys['ArrowRight']) targetSteer += 1;

    let throttle = 0;
    if (this.keys['KeyW'] || this.keys['ArrowUp']) throttle = 1;

    let brake = 0;
    if (this.keys['KeyS'] || this.keys['ArrowDown']) brake = 1;

    const handbrake = !!(this.keys['Space'] || this.touchHandbrake);
    const nitro = !!(this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.touchNitro);

    // Merge touch control inputs
    if (this.touchSteer !== 0) targetSteer = this.touchSteer;
    if (this.touchThrottle > 0) throttle = this.touchThrottle;
    if (this.touchBrake > 0) brake = this.touchBrake;

    // Smooth Steering Interpolation (Damping)
    const steerSpeed = targetSteer !== 0 ? 12.0 : 16.0;
    this.smoothedSteer += (targetSteer - this.smoothedSteer) * Math.min(1, steerSpeed * (dt || 0.016));

    return {
      sequence: this.sequenceNumber,
      timestamp: now,
      steering: this.smoothedSteer,
      throttle,
      brake,
      handbrake,
      nitro,
    };
  }

  public isPausePressed(): boolean {
    return !!(this.keys['Escape'] || this.keys['KeyP']);
  }

  public destroy() {
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', (e) => this.onKeyDown(e));
      window.removeEventListener('keyup', (e) => this.onKeyUp(e));
    }
  }
}

export const inputManager = new InputManager();
