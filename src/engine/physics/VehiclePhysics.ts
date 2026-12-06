import { InputFrame, TransformSnapshot, VehicleConfig } from '../../types/game';

export class VehiclePhysics {
  // Vehicle transform state
  public x: number = 0;
  public y: number = 0;
  public z: number = 0;
  public vx: number = 0;
  public vz: number = 0;
  public rotationY: number = 0; // Heading angle in radians (+ = screen left / +X)

  // Physics dynamics
  public speed: number = 0; // Signed forward speed (negative = reverse)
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
  public distance: number = 0;

  // Vehicle specification stats
  private config: VehicleConfig;
  private roadWidth: number;

  constructor(config: VehicleConfig, roadWidth: number = 14) {
    this.config = config;
    this.roadWidth = roadWidth;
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
    this.distance = 0;
  }

  public update(dt: number, input: InputFrame): TransformSnapshot {
    const stats = this.config.stats;

    // 1. Nitro Boost
    if (input.nitro && this.nitroGauge > 0 && (input.throttle > 0 || this.speed > 5)) {
      this.isNitroActive = true;
      this.nitroGauge = Math.max(0, this.nitroGauge - 30 * dt);
    } else {
      this.isNitroActive = false;
    }

    const boostFactor = this.isNitroActive ? 1.5 * stats.boostPower : 1.0;
    const maxSpeed = stats.topSpeed * boostFactor;
    const maxReverseSpeed = -12;

    // 2. Acceleration, Braking & Reverse
    let accel = 0;
    if (input.throttle > 0 || this.isNitroActive) {
      const effectiveThrottle = Math.max(input.throttle, this.isNitroActive ? 1 : 0);
      accel = stats.acceleration * effectiveThrottle * boostFactor;
    } else if (input.brake > 0) {
      // Strong braking when moving forward, gentle acceleration into reverse
      accel = this.speed > 0 ? -stats.acceleration * 1.6 * input.brake : -stats.acceleration * 0.7 * input.brake;
    } else {
      // Natural rolling drag
      accel = -this.speed * 0.55;
    }

    this.speed = Math.max(maxReverseSpeed, Math.min(maxSpeed, this.speed + accel * dt));
    if (Math.abs(this.speed) < 0.05 && input.throttle === 0 && input.brake === 0 && !this.isNitroActive) {
      this.speed = 0;
    }

    // 3. Steering & Yaw Rate
    // In Three.js looking toward +Z with +Y up, +X is screen LEFT and -X is screen RIGHT.
    // Steering -1 (left) produces positive rotationY (+X forward component) when moving forward.
    const absSpeed = Math.abs(this.speed);
    const speedRatio = Math.min(1, absSpeed / (stats.topSpeed * 0.25));
    const steerDir = input.steering;
    const reverseSign = this.speed < -0.5 ? -1 : 1;
    const yawRate = -steerDir * reverseSign * stats.handling * 2.2 * speedRatio;

    this.rotationY += yawRate * dt;
    // Gently auto-center heading when no steering input is held so straightaways stay crisp
    if (Math.abs(steerDir) < 0.08 && absSpeed > 2) {
      this.rotationY *= Math.max(0, 1 - 3.5 * dt);
    }
    // Prevent spinning backwards on the endless highway
    const maxYaw = Math.PI * 0.38;
    this.rotationY = Math.max(-maxYaw, Math.min(maxYaw, this.rotationY));

    // 4. Drift Mechanics
    const velAngle = Math.atan2(this.vx, this.vz);
    let slipAngle = Math.abs(this.rotationY - velAngle);
    while (slipAngle > Math.PI) slipAngle -= Math.PI * 2;
    slipAngle = Math.abs(slipAngle);

    const isHandbrake = input.handbrake;
    const highSpeedSharpTurn = this.speed > stats.topSpeed * 0.35 && Math.abs(steerDir) > 0.5;

    if ((isHandbrake || highSpeedSharpTurn) && this.speed > 5) {
      this.isDrifting = true;
      this.driftAngle = Math.min(1.2, Math.max(this.driftAngle + 2.5 * dt, slipAngle + 0.3));
    } else if (this.isDrifting) {
      this.driftAngle -= 2.2 * dt;
      if (this.driftAngle <= 0.05) {
        this.driftAngle = 0;
        this.isDrifting = false;
      }
    }

    // 5. Velocity Vector Update (Grip vs Slide Interpolation)
    const gripFactor = this.isDrifting ? 0.3 / stats.driftFactor : 0.95;
    const forwardX = Math.sin(this.rotationY) * this.speed;
    const forwardZ = Math.cos(this.rotationY) * this.speed;

    const blend = Math.min(1, gripFactor * dt * 6);
    this.vx = this.vx * (1 - blend) + forwardX * blend;
    this.vz = this.vz * (1 - blend) + forwardZ * blend;

    this.x += this.vx * dt;
    this.z += this.vz * dt;
    if (this.vz > 0) {
      this.distance += this.vz * dt;
    }

    // 6. Track Boundary Collision Check
    const halfRoad = this.roadWidth / 2 - 1.2;
    if (Math.abs(this.x) > halfRoad) {
      this.x = Math.sign(this.x) * halfRoad;
      this.vx *= -0.3;
      this.rotationY *= 0.35;
      this.speed *= 0.65;
      this.breakCombo();
    }

    // 7. Scoring & Nitro Regeneration
    if (this.speed > 5) {
      // Base speed/survival points so forward racing always scores
      this.currentScore += Math.floor(this.speed * 0.6 * this.comboMultiplier * dt);
    }

    if (this.isDrifting && this.speed > 8) {
      this.continuousDriftTime += dt;
      this.comboMultiplier = Math.min(10, 1 + Math.floor(this.continuousDriftTime * 1.5));
      const driftPointsPerSec = Math.floor(this.speed * (1 + this.driftAngle) * 15 * this.comboMultiplier);
      this.currentScore += Math.floor(driftPointsPerSec * dt);

      // Refill nitro while drifting
      this.nitroGauge = Math.min(100, this.nitroGauge + 15 * dt);
    } else {
      this.continuousDriftTime = 0;
      // Slow passive nitro trickle at high speed
      if (this.speed > stats.topSpeed * 0.5 && !this.isNitroActive) {
        this.nitroGauge = Math.min(100, this.nitroGauge + 2.5 * dt);
      }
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
      distance: Math.floor(this.distance),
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
