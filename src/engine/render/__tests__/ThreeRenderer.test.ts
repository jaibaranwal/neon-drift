import { describe, it, expect } from 'vitest';
import { ThreeRenderer } from '../ThreeRenderer';
import { VehicleMeshBuilder } from '../VehicleMeshBuilder';
import { TrackEntityMeshBuilder } from '../TrackEntityMeshBuilder';
import { VehicleConfig } from '../../../types/game';
import { TrackEntity } from '../../track/TrackSpawner';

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

  it('creates distinct 3D meshes for all track entity types', () => {
    const types: TrackEntity['type'][] = [
      'TRAFFIC_CAR',
      'NEON_BARRIER',
      'COIN',
      'SPEED_PAD',
      'EMP_ZONE',
      'CHECKPOINT',
    ];
    for (const type of types) {
      const group = TrackEntityMeshBuilder.createEntityMesh({
        id: `${type.toLowerCase()}_1`,
        type,
        x: 0,
        y: 0.5,
        z: 100,
        width: 2,
        depth: 3,
        speedZ: 15,
      });
      expect(group.children.length).toBeGreaterThan(0);
    }
  });
});
