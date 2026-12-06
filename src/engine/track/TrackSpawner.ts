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
  private nextSpawnZ: number = 80;
  private rng: SeededRNG;
  private idCounter: number = 0;
  private roadWidth: number;
  private lanes: number[];

  constructor(seed: number | string = Date.now(), roadWidth: number = 14) {
    this.rng = new SeededRNG(seed);
    this.roadWidth = roadWidth;
    this.lanes = this.computeLanes(roadWidth);
  }

  private computeLanes(roadWidth: number): number[] {
    const usableHalf = Math.max(3.5, roadWidth / 2 - 2.0);
    return [-usableHalf, -usableHalf / 3, usableHalf / 3, usableHalf];
  }

  public reset(seed: number | string = Date.now(), roadWidth?: number) {
    this.entities = [];
    this.nextSpawnZ = 80;
    this.idCounter = 0;
    this.rng = new SeededRNG(seed);
    if (roadWidth !== undefined) {
      this.roadWidth = roadWidth;
      this.lanes = this.computeLanes(roadWidth);
    }
  }

  public update(playerZ: number, dt: number): TrackEntity[] {
    // 1. Despawn entities behind player camera
    this.entities = this.entities.filter((e) => e.z > playerZ - 30);

    // 2. Move active traffic entities
    this.entities.forEach((e) => {
      if (e.type === 'TRAFFIC_CAR') {
        e.z += e.speedZ * dt;
      }
    });

    // 3. Progressive difficulty scaling based on distance traveled
    const difficulty = Math.min(1, Math.max(0, playerZ / 4000));
    const minSpacing = 44 - difficulty * 16; // 44m down to 28m
    const maxSpacing = 60 - difficulty * 20; // 60m down to 40m

    // 4. Spawn new track entities ahead of player
    while (this.nextSpawnZ < playerZ + 420) {
      this.spawnChunk(this.nextSpawnZ, difficulty);
      this.nextSpawnZ += this.rng.nextRange(minSpacing, maxSpacing);
    }

    return this.entities;
  }

  private spawnChunk(zPos: number, difficulty: number) {
    const laneCount = this.lanes.length;
    const primaryLaneIdx = this.rng.nextInt(0, laneCount - 1);
    const primaryLane = this.lanes[primaryLaneIdx];
    const roll = this.rng.next();

    if (roll < 0.36 + difficulty * 0.08) {
      // Spawn Traffic Car
      this.entities.push({
        id: `traffic_${this.idCounter++}`,
        type: 'TRAFFIC_CAR',
        x: primaryLane,
        y: 0.6,
        z: zPos,
        width: 1.8,
        depth: 3.6,
        speedZ: this.rng.nextRange(14, 24 + difficulty * 10),
      });

      // Fair secondary spawn in a different lane as difficulty climbs (always leaves >= 2 open lanes)
      if (this.rng.next() < 0.25 + difficulty * 0.35) {
        const otherIdx = (primaryLaneIdx + this.rng.nextInt(1, laneCount - 1)) % laneCount;
        const otherLane = this.lanes[otherIdx];
        if (this.rng.next() < 0.55) {
          this.entities.push({
            id: `traffic_${this.idCounter++}`,
            type: 'TRAFFIC_CAR',
            x: otherLane,
            y: 0.6,
            z: zPos + this.rng.nextRange(4, 12),
            width: 1.8,
            depth: 3.6,
            speedZ: this.rng.nextRange(14, 24 + difficulty * 10),
          });
        } else {
          this.spawnCoinLine(otherLane, zPos, 3);
        }
      }
    } else if (roll < 0.58 + difficulty * 0.06) {
      // Spawn Neon Barrier
      this.entities.push({
        id: `barrier_${this.idCounter++}`,
        type: 'NEON_BARRIER',
        x: primaryLane,
        y: 0.5,
        z: zPos,
        width: 2.0,
        depth: 1.0,
        speedZ: 0,
      });

      // Pair with coins or boost pad in a clearly separate lane
      const safeIdx = (primaryLaneIdx + 2) % laneCount;
      if (this.rng.next() < 0.5) {
        this.spawnCoinLine(this.lanes[safeIdx], zPos, 3);
      }
    } else if (roll < 0.75) {
      // Spawn Speed Boost Pad
      this.entities.push({
        id: `boost_${this.idCounter++}`,
        type: 'SPEED_PAD',
        x: primaryLane,
        y: 0.05,
        z: zPos,
        width: 2.4,
        depth: 4.0,
        speedZ: 0,
        collected: false,
      });
    } else if (roll < 0.86) {
      // Spawn EMP Hazard Zone
      this.entities.push({
        id: `emp_${this.idCounter++}`,
        type: 'EMP_ZONE',
        x: primaryLane,
        y: 0.05,
        z: zPos,
        width: 2.6,
        depth: 4.0,
        speedZ: 0,
        collected: false,
      });
    } else {
      // Spawn Coin Line
      this.spawnCoinLine(primaryLane, zPos, 5);
    }
  }

  private spawnCoinLine(laneX: number, zPos: number, count: number) {
    for (let i = 0; i < count; i++) {
      this.entities.push({
        id: `coin_${this.idCounter++}`,
        type: 'COIN',
        x: laneX,
        y: 0.9,
        z: zPos + i * 4.5,
        width: 1.0,
        depth: 1.0,
        speedZ: 0,
        collected: false,
      });
    }
  }

  public spawnCheckpoint(zPos: number): TrackEntity {
    const cp: TrackEntity = {
      id: `cp_${this.idCounter++}`,
      type: 'CHECKPOINT',
      x: 0,
      y: 2.0,
      z: zPos,
      width: this.roadWidth,
      depth: 1.5,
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
