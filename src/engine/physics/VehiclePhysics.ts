import { InputFrame, TransformSnapshot, VehicleConfig } from '../../types/game';

export class VehiclePhysics {
  // Vehicle transform state
  public x: number = 0;
  public y: number = 0;
  public z: number = 0;
  public vx: number = 0;
  public vz: number = 0;
  public rotationY: number = 0; // Heading angle in radians

  // Physics dynamics
  public speed: number = 0; // Forward speed magnitude
  public driftAngle: number = 0; // Radians slip angle between velocity & heading
  public isDrifting: boolean = false;
  public nitroGauge: number = 100; // 0 to 100
  public isNitroActive: boolean = false;

  // Scoring & Combo
  public currentScore: number = 0;
  public comboMultiplier: number = 1;
  public continuousDriftTime: number = 0;
  public coinsCollected: number = 0;
  public nearMissCount: number = 0;

  // Vehicle specification stats
  private config: VehicleConfig;
  private roadWidth: number = 14;

  constructor(config: VehicleConfig) {
    this.config = config;
  }

  public reset(startX: number = 0, startZ: number = 0) {
    this.x = startX;
    this.y = 0;
    this.z = startZ;
    this.vx = 0;
    this.vz = 0;
    this.rotationY = 0;
    this.speed = 0;
    this.driftAngle = 0;
    this.isDrifting = false;
    this.nitroGauge = 100;
    this.isNitroActive = false;
    this.currentScore = 0;
    this.comboMultiplier = 1;
    this.continuousDriftTime = 0;
    this.coinsCollected = 0;
    this.nearMissCount = 0;
  }

  public update(dt: number, input: InputFrame): TransformSnapshot {
    const stats = this.config.stats;

    // 1. Nitro Boost
    if (input.nitro && this.nitroGauge > 0) {
      this.isNitroActive = true;
      this.nitroGauge = Math.max(0, this.nitroGauge - 35 * dt);
    } else {
      this.isNitroActive = false;
    }

    const boostFactor = this.isNitroActive ? 1.5 * stats.boostPower : 1.0;
    const maxSpeed = stats.topSpeed * boostFactor;

    // 2. Acceleration & Braking
    let accel = 0;
    if (input.throttle > 0) {
      accel = stats.acceleration * input.throttle * boostFactor;
    } else if (input.brake > 0) {
      accel = -stats.acceleration * 1.2 * input.brake;
    } else {
      // Natural drag
      accel = -this.speed * 0.5;
    }

    this.speed = Math.max(0, Math.min(maxSpeed, this.speed + accel * dt));

    // 3. Steering & Yaw Rate
    const speedRatio = Math.min(1, this.speed / (stats.topSpeed * 0.3));
    const steerDir = input.steering;
    const yawRate = steerDir * stats.handling * 2.2 * speedRatio;

    this.rotationY += yawRate * dt;

    // 4. Drift Mechanics
    const velAngle = Math.atan2(this.vx, this.vz);
    let slipAngle = Math.abs(this.rotationY - velAngle);

    // Normalize slip angle to [0, PI]
    while (slipAngle > Math.PI) slipAngle -= Math.PI * 2;
    slipAngle = Math.abs(slipAngle);

    const isHandbrake = input.handbrake;
    const highSpeedSharpTurn = this.speed > stats.topSpeed * 0.4 && Math.abs(steerDir) > 0.6;

    if ((isHandbrake || highSpeedSharpTurn) && this.speed > 5) {
      this.isDrifting = true;
      this.driftAngle = Math.min(1.2, Math.max(this.driftAngle + 2.5 * dt, slipAngle + 0.3));
    } else if (this.isDrifting) {
      this.driftAngle -= 2.0 * dt;
      if (this.driftAngle <= 0.05) {
        this.driftAngle = 0;
        this.isDrifting = false;
      }
    }

    // 5. Velocity Vector Update (Grip vs Slide Interpolation)
    const gripFactor = this.isDrifting ? 0.3 / stats.driftFactor : 0.92;
    const forwardX = Math.sin(this.rotationY) * this.speed;
    const forwardZ = Math.cos(this.rotationY) * this.speed;

    this.vx = this.vx * (1 - gripFactor * dt * 5) + forwardX * (gripFactor * dt * 5);
    this.vz = this.vz * (1 - gripFactor * dt * 5) + forwardZ * (gripFactor * dt * 5);

    this.x += this.vx * dt;
    this.z += this.vz * dt;

    // 6. Track Boundary Collision Check
    const halfRoad = this.roadWidth / 2 - 1.2;
    if (Math.abs(this.x) > halfRoad) {
      this.x = Math.sign(this.x) * halfRoad;
      this.vx *= -0.3; // Bounce back
      this.speed *= 0.6;
      this.breakCombo();
    }

    // 7. Scoring & Nitro Regeneration during Drift
    if (this.isDrifting && this.speed > 8) {
      this.continuousDriftTime += dt;
      this.comboMultiplier = Math.min(10, 1 + Math.floor(this.continuousDriftTime * 1.5));
      const driftPointsPerSec = Math.floor(this.speed * (1 + this.driftAngle) * 15 * this.comboMultiplier);
      this.currentScore += Math.floor(driftPointsPerSec * dt);

      // Refill nitro
      this.nitroGauge = Math.min(100, this.nitroGauge + 15 * dt);
    } else {
      this.continuousDriftTime = 0;
    }

    return {
      sequence: input.sequence,
      timestamp: input.timestamp,
      position: { x: this.x, y: this.y, z: this.z },
      velocity: { x: this.vx, y: 0, z: this.vz },
      rotationY: this.rotationY,
      driftAngle: this.driftAngle,
      speed: this.speed,
      isDrifting: this.isDrifting,
      nitroGauge: this.nitroGauge,
      score: this.currentScore,
      multiplier: this.comboMultiplier,
      nearMissCount: this.nearMissCount,
    };
  }

  public registerNearMiss() {
    this.nearMissCount++;
    this.currentScore += 500 * this.comboMultiplier;
  }

  public breakCombo() {
    this.comboMultiplier = 1;
    this.continuousDriftTime = 0;
  }

  public addCoins(amount: number) {
    this.coinsCollected += amount;
  }
}
