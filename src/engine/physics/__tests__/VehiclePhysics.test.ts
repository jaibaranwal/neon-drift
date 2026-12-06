import { describe, it, expect, beforeEach } from 'vitest';
import { VehiclePhysics } from '../VehiclePhysics';
import { VehicleConfig } from '../../../types/game';

const TEST_VEHICLE: VehicleConfig = {
  id: 'test_car',
  name: 'Test Car',
  description: 'Test Vehicle Config',
  price: 0,
  stats: {
    topSpeed: 50,
    acceleration: 20,
    handling: 1.5,
    driftFactor: 1.2,
    boostPower: 1.4,
  },
  visuals: {
    bodyColor: '#00f3ff',
    glowColor: '#00f3ff',
    wheelColor: '#ffffff',
  },
};

describe('VehiclePhysics', () => {
  let physics: VehiclePhysics;

  beforeEach(() => {
    physics = new VehiclePhysics(TEST_VEHICLE);
    physics.reset(0, 0);
  });

  it('accelerates forward when throttle input is applied', () => {
    const input = {
      sequence: 1,
      timestamp: 1000,
      steering: 0,
      throttle: 1,
      brake: 0,
      handbrake: false,
      nitro: false,
    };

    const snapshot = physics.update(0.1, input);
    expect(snapshot.speed).toBeGreaterThan(0);
    expect(snapshot.position.z).toBeGreaterThan(0);
  });

  it('activates drift mode when handbrake is pulled during speed', () => {
    // Build initial speed
    for (let i = 0; i < 10; i++) {
      physics.update(0.1, {
        sequence: i,
        timestamp: 1000 + i * 100,
        steering: 0,
        throttle: 1,
        brake: 0,
        handbrake: false,
        nitro: false,
      });
    }

    expect(physics.speed).toBeGreaterThan(10);

    // Apply turn + handbrake
    const driftSnapshot = physics.update(0.1, {
      sequence: 11,
      timestamp: 2100,
      steering: 1,
      throttle: 1,
      brake: 0,
      handbrake: true,
      nitro: false,
    });

    expect(driftSnapshot.isDrifting).toBe(true);
    expect(driftSnapshot.driftAngle).toBeGreaterThan(0);
  });

  it('consumes nitro gauge when nitro is triggered', () => {
    const initialNitro = physics.nitroGauge;
    physics.update(0.2, {
      sequence: 1,
      timestamp: 1000,
      steering: 0,
      throttle: 1,
      brake: 0,
      handbrake: false,
      nitro: true,
    });

    expect(physics.nitroGauge).toBeLessThan(initialNitro);
  });

  it('breaks combo on wall collision', () => {
    physics.comboMultiplier = 5;
    physics.x = 20; // Beyond road width border
    physics.update(0.1, {
      sequence: 1,
      timestamp: 1000,
      steering: 0,
      throttle: 1,
      brake: 0,
      handbrake: false,
      nitro: false,
    });

    expect(physics.comboMultiplier).toBe(1);
  });

  it('steers visually left (+X) for negative steering and right (-X) for positive steering', () => {
    for (let i = 0; i < 8; i++) {
      physics.update(0.1, {
        sequence: i,
        timestamp: 1000 + i * 100,
        steering: -1,
        throttle: 1,
        brake: 0,
        handbrake: false,
        nitro: false,
      });
    }
    expect(physics.x).toBeGreaterThan(0);

    physics.reset(0, 0);
    for (let i = 0; i < 8; i++) {
      physics.update(0.1, {
        sequence: i,
        timestamp: 1000 + i * 100,
        steering: 1,
        throttle: 1,
        brake: 0,
        handbrake: false,
        nitro: false,
      });
    }
    expect(physics.x).toBeLessThan(0);
  });

  it('supports braking and reverse when stopped', () => {
    const snap = physics.update(0.5, {
      sequence: 1,
      timestamp: 1000,
      steering: 0,
      throttle: 0,
      brake: 1,
      handbrake: false,
      nitro: false,
    });
    expect(snap.speed).toBeLessThan(0);
  });
});
