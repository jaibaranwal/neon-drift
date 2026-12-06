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

    const mat = new THREE.MeshStandardMaterial({
      color: 0x10132a,
      emissive: new THREE.Color(colorHex),
      emissiveIntensity: 0.06,
      roughness: 0.3,
      metalness: 0.8,
    });
    const geo = new THREE.BoxGeometry(width, height, depth);
    const buildingMesh = new THREE.Mesh(geo, mat);
    buildingMesh.position.y = height / 2;
    group.add(buildingMesh);

    const lineMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex),
    });

    const windowCount = Math.floor(height / 4);
    for (let i = 1; i < windowCount; i++) {
      const lineGeo = new THREE.BoxGeometry(width + 0.12, 0.16, depth + 0.12);
      const lineMesh = new THREE.Mesh(lineGeo, lineMat);
      lineMesh.position.y = i * 4;
      group.add(lineMesh);
    }

    const beaconGeo = new THREE.SphereGeometry(0.55, 8, 8);
    const beaconMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex) });
    const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
    beaconMesh.position.set(0, height + 0.55, 0);
    group.add(beaconMesh);

    return group;
  }

  public static createRetroSun(colorHex: string, skyHex: string = '#0c0721'): THREE.Group {
    const group = new THREE.Group();

    // Fog-exempt retro sun so the synthwave horizon always shines clearly
    const sunMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex),
      side: THREE.DoubleSide,
      fog: false,
    });

    const discGeo = new THREE.CircleGeometry(42, 40);
    const sunMesh = new THREE.Mesh(discGeo, sunMat);
    group.add(sunMesh);

    // Outer halo ring
    const haloMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex),
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
      fog: false,
    });
    const haloMesh = new THREE.Mesh(new THREE.RingGeometry(42, 54, 40), haloMat);
    group.add(haloMesh);

    // Horizontal blind cuts across lower sun disc
    const blindMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(skyHex), fog: false });
    for (let i = 0; i < 6; i++) {
      const blindGeo = new THREE.PlaneGeometry(88, 1.4 + i * 0.45);
      const blindMesh = new THREE.Mesh(blindGeo, blindMat);
      blindMesh.position.set(0, -22 + i * 5.2, 0.2);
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
    const sunGroup = CityBuilder.createRetroSun(
      config.environment.sunColor || '#ffaa00',
      config.environment.skyColor || '#0c0721'
    );
    sunGroup.position.set(0, 40, 560);
    scene.add(sunGroup);

    // Populate Left & Right Skyscrapers outside the road
    const buildingColors = config.environment.buildingColors;
    const count = 32;
    const baseOffset = Math.max(24, config.roadWidth / 2 + 16);

    for (let i = 0; i < count; i++) {
      const z = -100 + i * 35;
      const heightLeft = 22 + Math.random() * 52;
      const heightRight = 22 + Math.random() * 52;

      const colorLeft = buildingColors[i % buildingColors.length];
      const colorRight = buildingColors[(i + 1) % buildingColors.length];

      const bLeft = CityBuilder.createSkyscraper(heightLeft, 12, 16, colorLeft);
      bLeft.position.set(-baseOffset - Math.random() * 10, 0, z);

      const bRight = CityBuilder.createSkyscraper(heightRight, 12, 16, colorRight);
      bRight.position.set(baseOffset + Math.random() * 10, 0, z);

      cityGroup.add(bLeft, bRight);
    }

    scene.add(cityGroup);
    return { cityGroup, sunGroup };
  }
}
