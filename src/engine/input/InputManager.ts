import { InputFrame } from '../../types/game';

export class InputManager {
  private keys: Record<string, boolean> = {};
  private touchSteer: number = 0;
  private touchThrottle: number = 0;
  private touchBrake: number = 0;
  private touchHandbrake: boolean = false;
  private touchNitro: boolean = false;
  private sequenceNumber: number = 0;

  // Steering damping state
  private smoothedSteer: number = 0;
  private lastTimestamp: number = performance.now();
  private listenersAttached: boolean = false;

  private handleKeyDown = (e: KeyboardEvent) => {
    this.keys[e.code] = true;
    // Prevent page scrolling on arrow keys during gameplay
    if (
      this.listenersAttached &&
      (e.code === 'ArrowUp' || e.code === 'ArrowDown' || e.code === 'ArrowLeft' || e.code === 'ArrowRight')
    ) {
      e.preventDefault();
    }
  };

  private handleKeyUp = (e: KeyboardEvent) => {
    this.keys[e.code] = false;
  };

  private handleBlur = () => {
    this.reset();
  };

  constructor() {
    this.init();
  }

  public init() {
    if (typeof window !== 'undefined' && !this.listenersAttached) {
      window.addEventListener('keydown', this.handleKeyDown);
      window.addEventListener('keyup', this.handleKeyUp);
      window.addEventListener('blur', this.handleBlur);
      this.listenersAttached = true;
    }
  }

  public reset() {
    this.keys = {};
    this.touchSteer = 0;
    this.touchThrottle = 0;
    this.touchBrake = 0;
    this.touchHandbrake = false;
    this.touchNitro = false;
    this.smoothedSteer = 0;
    this.lastTimestamp = performance.now();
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
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTimestamp) / 1000));
    this.lastTimestamp = now;

    // Keyboard raw inputs
    let targetSteer = 0;
    if (this.keys['KeyA'] || this.keys['ArrowLeft']) targetSteer -= 1;
    if (this.keys['KeyD'] || this.keys['ArrowRight']) targetSteer += 1;

    let throttle = 0;
    if (this.keys['KeyW'] || this.keys['ArrowUp']) throttle = 1;

    let brake = 0;
    if (this.keys['KeyS'] || this.keys['ArrowDown']) brake = 1;

    // C / E / Ctrl triggers manual drift handbrake (Space is reserved for Pause/Resume)
    const handbrake = !!(
      this.keys['KeyC'] ||
      this.keys['KeyE'] ||
      this.keys['ControlLeft'] ||
      this.keys['ControlRight'] ||
      this.touchHandbrake
    );
    const nitro = !!(this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.touchNitro);

    // Merge touch control inputs
    if (this.touchSteer !== 0) targetSteer = this.touchSteer;
    if (this.touchThrottle > 0) throttle = Math.max(throttle, this.touchThrottle);
    if (this.touchBrake > 0) {
      brake = Math.max(brake, this.touchBrake);
      throttle = 0;
    }

    // Smooth steering interpolation
    const steerSpeed = targetSteer !== 0 ? 12.0 : 16.0;
    this.smoothedSteer += (targetSteer - this.smoothedSteer) * Math.min(1, steerSpeed * dt);
    if (Math.abs(this.smoothedSteer) < 0.001 && targetSteer === 0) {
      this.smoothedSteer = 0;
    }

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
    return !!(this.keys['Escape'] || this.keys['KeyP'] || this.keys['Space']);
  }

  public destroy() {
    if (typeof window !== 'undefined' && this.listenersAttached) {
      window.removeEventListener('keydown', this.handleKeyDown);
      window.removeEventListener('keyup', this.handleKeyUp);
      window.removeEventListener('blur', this.handleBlur);
      this.listenersAttached = false;
    }
    this.reset();
  }
}

export const inputManager = new InputManager();
