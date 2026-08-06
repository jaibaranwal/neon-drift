import * as THREE from 'three';
import { TrackConfig } from '../../types/game';

export class CityBuilder {
  public static createSkyscraper(
    height: number,
    width: number,
    depth: number,
    colorHex: string
  ): THREE.Group {
    const group = new THREE.Group();

    // Main building mesh
    const mat = new THREE.MeshStandardMaterial({
      color: 0x0a0a1a,
      roughness: 0.2,
      metalness: 0.9,
    });
    const geo = new THREE.BoxGeometry(width, height, depth);
    const buildingMesh = new THREE.Mesh(geo, mat);
    buildingMesh.position.y = height / 2;
    group.add(buildingMesh);

    // Neon Window Grid Overlay Lines
    const lineMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex),
    });

    const windowCount = Math.floor(height / 4);
    for (let i = 1; i < windowCount; i++) {
      const lineGeo = new THREE.BoxGeometry(width + 0.1, 0.15, depth + 0.1);
      const lineMesh = new THREE.Mesh(lineGeo, lineMat);
      lineMesh.position.y = i * 4;
      group.add(lineMesh);
    }

    // Rooftop Neon Beacon Light
    const beaconGeo = new THREE.SphereGeometry(0.5, 8, 8);
    const beaconMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex) });
    const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
    beaconMesh.position.set(0, height + 0.5, 0);
    group.add(beaconMesh);

    return group;
  }

  public static createRetroSun(colorHex: string): THREE.Group {
    const group = new THREE.Group();

    // Concentric Retro Synthwave Sun Disc
    const sunMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex),
      side: THREE.DoubleSide,
    });

    const discGeo = new THREE.CircleGeometry(35, 32);
    const sunMesh = new THREE.Mesh(discGeo, sunMat);
    group.add(sunMesh);

    // Horizontal blind cuts across lower sun disc
    const blindMat = new THREE.MeshBasicMaterial({ color: 0x050512 });
    for (let i = 0; i < 6; i++) {
      const blindGeo = new THREE.PlaneGeometry(72, 1.2 + i * 0.4);
      const blindMesh = new THREE.Mesh(blindGeo, blindMat);
      blindMesh.position.set(0, -18 + i * 4.5, 0.1);
      group.add(blindMesh);
    }

    return group;
  }

  public static populateCityBuildings(
    scene: THREE.Scene,
    config: TrackConfig
  ): { cityGroup: THREE.Group; sunGroup: THREE.Group } {
    const cityGroup = new THREE.Group();

    // Retro Sun on Horizon
    const sunGroup = CityBuilder.createRetroSun(config.environment.sunColor || '#ffaa00');
    sunGroup.position.set(0, 30, 600);
    scene.add(sunGroup);

    // Populate Left & Right Skyscrapers
    const buildingColors = config.environment.buildingColors;
    const count = 30;

    for (let i = 0; i < count; i++) {
      const z = i * 35;
      const heightLeft = 20 + Math.random() * 50;
      const heightRight = 20 + Math.random() * 50;

      const colorLeft = buildingColors[i % buildingColors.length];
      const colorRight = buildingColors[(i + 1) % buildingColors.length];

      const bLeft = CityBuilder.createSkyscraper(heightLeft, 12, 16, colorLeft);
      bLeft.position.set(-25 - Math.random() * 10, 0, z);

      const bRight = CityBuilder.createSkyscraper(heightRight, 12, 16, colorRight);
      bRight.position.set(25 + Math.random() * 10, 0, z);

      cityGroup.add(bLeft, bRight);
    }

    scene.add(cityGroup);
    return { cityGroup, sunGroup };
  }
}
