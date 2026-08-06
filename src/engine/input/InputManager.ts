import { InputFrame } from '../../types/game';

export class InputManager {
  private keys: Record<string, boolean> = {};
  private touchSteer: number = 0;
  private touchThrottle: number = 0;
  private touchBrake: number = 0;
  private touchHandbrake: boolean = false;
  private touchNitro: boolean = false;
  private sequenceNumber: number = 0;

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

    // Keyboard inputs
    let steer = 0;
    if (this.keys['KeyA'] || this.keys['ArrowLeft']) steer -= 1;
    if (this.keys['KeyD'] || this.keys['ArrowRight']) steer += 1;

    let throttle = 0;
    if (this.keys['KeyW'] || this.keys['ArrowUp']) throttle = 1;

    let brake = 0;
    if (this.keys['KeyS'] || this.keys['ArrowDown']) brake = 1;

    const handbrake = !!(this.keys['Space'] || this.touchHandbrake);
    const nitro = !!(this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.touchNitro);

    // Merge touch control inputs
    if (this.touchSteer !== 0) steer = this.touchSteer;
    if (this.touchThrottle > 0) throttle = this.touchThrottle;
    if (this.touchBrake > 0) brake = this.touchBrake;

    return {
      sequence: this.sequenceNumber,
      timestamp: performance.now(),
      steering: steer,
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
