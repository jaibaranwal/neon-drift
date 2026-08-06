import { SeededRNG } from '../../utils/SeededRNG';

export type ObstacleType = 'TRAFFIC_CAR' | 'NEON_BARRIER' | 'COIN' | 'CHECKPOINT' | 'SPEED_PAD' | 'EMP_ZONE';

export interface TrackEntity {
  id: string;
  type: ObstacleType;
  x: number;
  y: number;
  z: number;
  width: number;
  depth: number;
  speedZ: number; // Speed for traffic vehicles
  collected?: boolean;
  nearMissTriggered?: boolean;
}

export class TrackSpawner {
  private entities: TrackEntity[] = [];
  private nextSpawnZ: number = 50;
  private rng: SeededRNG;
  private idCounter: number = 0;

  constructor(seed: number | string = Date.now()) {
    this.rng = new SeededRNG(seed);
  }

  public reset(seed: number | string = Date.now()) {
    this.entities = [];
    this.nextSpawnZ = 50;
    this.rng = new SeededRNG(seed);
  }

  public update(playerZ: number, dt: number): TrackEntity[] {
    // 1. Despawn entities far behind player
    this.entities = this.entities.filter((e) => e.z > playerZ - 30);

    // 2. Move active traffic entities
    this.entities.forEach((e) => {
      if (e.type === 'TRAFFIC_CAR') {
        e.z += e.speedZ * dt;
      }
    });

    // 3. Spawn new track entities ahead of player
    while (this.nextSpawnZ < playerZ + 400) {
      this.spawnChunk(this.nextSpawnZ);
      this.nextSpawnZ += this.rng.nextRange(35, 55);
    }

    return this.entities;
  }

  private spawnChunk(zPos: number) {
    const lanes = [-4.5, -1.5, 1.5, 4.5];
    const roll = this.rng.next();

    if (roll < 0.35) {
      // Spawn Traffic Car
      const lane = lanes[this.rng.nextInt(0, lanes.length - 1)];
      this.entities.push({
        id: `traffic_${this.idCounter++}`,
        type: 'TRAFFIC_CAR',
        x: lane,
        y: 0.6,
        z: zPos,
        width: 1.6,
        depth: 3.4,
        speedZ: this.rng.nextRange(15, 28),
      });
    } else if (roll < 0.55) {
      // Spawn Neon Barrier
      const lane = lanes[this.rng.nextInt(0, lanes.length - 1)];
      this.entities.push({
        id: `barrier_${this.idCounter++}`,
        type: 'NEON_BARRIER',
        x: lane,
        y: 0.5,
        z: zPos,
        width: 1.8,
        depth: 0.8,
        speedZ: 0,
      });
    } else if (roll < 0.75) {
      // Spawn Speed Boost Pad
      const lane = lanes[this.rng.nextInt(0, lanes.length - 1)];
      this.entities.push({
        id: `boost_${this.idCounter++}`,
        type: 'SPEED_PAD',
        x: lane,
        y: 0.05,
        z: zPos,
        width: 2.2,
        depth: 3.5,
        speedZ: 0,
        collected: false,
      });
    } else if (roll < 0.85) {
      // Spawn EMP Hazard Zone
      const lane = lanes[this.rng.nextInt(0, lanes.length - 1)];
      this.entities.push({
        id: `emp_${this.idCounter++}`,
        type: 'EMP_ZONE',
        x: lane,
        y: 0.05,
        z: zPos,
        width: 2.5,
        depth: 4.0,
        speedZ: 0,
        collected: false,
      });
    } else {
      // Spawn Coin Line
      const lane = lanes[this.rng.nextInt(0, lanes.length - 1)];
      for (let i = 0; i < 5; i++) {
        this.entities.push({
          id: `coin_${this.idCounter++}`,
          type: 'COIN',
          x: lane,
          y: 0.8,
          z: zPos + i * 4,
          width: 0.8,
          depth: 0.8,
          speedZ: 0,
          collected: false,
        });
      }
    }
  }

  public spawnCheckpoint(zPos: number): TrackEntity {
    const cp: TrackEntity = {
      id: `cp_${this.idCounter++}`,
      type: 'CHECKPOINT',
      x: 0,
      y: 2.0,
      z: zPos,
      width: 14.0,
      depth: 1.0,
      speedZ: 0,
      collected: false,
    };
    this.entities.push(cp);
    return cp;
  }

  public getEntities(): TrackEntity[] {
    return this.entities;
  }
}
