import { describe, it, expect } from 'vitest';
import { ThreeRenderer } from '../ThreeRenderer';
import { VehicleMeshBuilder } from '../VehicleMeshBuilder';
import { VehicleConfig } from '../../../types/game';

const TEST_VEHICLE: VehicleConfig = {
  id: 'cyber_rider',
  name: 'Cyber Rider',
  description: 'Futuristic speedster',
  price: 0,
  stats: {
    topSpeed: 45,
    acceleration: 20,
    handling: 1.5,
    driftFactor: 1.2,
    boostPower: 1.3,
  },
  visuals: {
    bodyColor: '#00f3ff',
    glowColor: '#00f3ff',
    wheelColor: '#ffffff',
  },
};

describe('ThreeRenderer & VehicleMeshBuilder', () => {
  it('creates 3D vehicle group with expected mesh hierarchy', () => {
    const meshGroup = VehicleMeshBuilder.createVehicleMesh(TEST_VEHICLE);
    expect(meshGroup).toBeDefined();
    expect(meshGroup.children.length).toBeGreaterThan(0);
  });

  it('instantiates ThreeRenderer without throwing errors', () => {
    expect(() => new ThreeRenderer()).not.toThrow();
  });
});
