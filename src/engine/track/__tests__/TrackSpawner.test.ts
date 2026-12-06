import { describe, it, expect } from 'vitest';
import { TrackSpawner } from '../TrackSpawner';
import { SeededRNG } from '../../../utils/SeededRNG';

describe('SeededRNG & TrackSpawner', () => {
  it('produces identical pseudo-random sequences for the same seed', () => {
    const rng1 = new SeededRNG('2026-08-06');
    const rng2 = new SeededRNG('2026-08-06');

    const seq1 = [rng1.next(), rng1.next(), rng1.next()];
    const seq2 = [rng2.next(), rng2.next(), rng2.next()];

    expect(seq1).toEqual(seq2);
  });

  it('spawns track entities continuously ahead of player position', () => {
    const spawner = new TrackSpawner(12345);
    const entities = spawner.update(100, 0.016);

    expect(entities.length).toBeGreaterThan(0);
    const maxZ = Math.max(...entities.map((e) => e.z));
    expect(maxZ).toBeGreaterThan(300);
  });

  it('spawns checkpoint gate correctly for time trial mode', () => {
    const spawner = new TrackSpawner();
    const cp = spawner.spawnCheckpoint(250);

    expect(cp.type).toBe('CHECKPOINT');
    expect(cp.z).toBe(250);
  });

  it('keeps spawned entities within custom narrow roadWidth bounds', () => {
    const spawner = new TrackSpawner('narrow-seed', 11);
    const entities = spawner.update(500, 0.016);
    const nonCheckpoint = entities.filter((e) => e.type !== 'CHECKPOINT');

    expect(nonCheckpoint.length).toBeGreaterThan(0);
    for (const e of nonCheckpoint) {
      expect(Math.abs(e.x)).toBeLessThanOrEqual(4.5);
    }
  });
});
