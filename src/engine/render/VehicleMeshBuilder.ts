import * as THREE from 'three';
import { VehicleConfig } from '../../types/game';

export class VehicleMeshBuilder {
  public static createVehicleMesh(config: VehicleConfig): THREE.Group {
    const group = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(config.visuals.bodyColor),
      metalness: 0.8,
      roughness: 0.2,
    });

    const glowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(config.visuals.glowColor),
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x050510,
      metalness: 0.9,
      roughness: 0.1,
      transmission: 0.6,
      transparent: true,
    });

    const wheelMat = new THREE.MeshStandardMaterial({
      color: 0x111115,
      metalness: 0.5,
      roughness: 0.5,
    });

    const rimMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(config.visuals.wheelColor),
    });

    // 1. Car Body Base Chassis
    let bodyGeo: THREE.BufferGeometry;
    if (config.id === 'hyperion_gt') {
      bodyGeo = new THREE.BoxGeometry(2.2, 0.7, 4.4);
    } else if (config.id === 'apex_vector') {
      bodyGeo = new THREE.ConeGeometry(1.4, 4.2, 4);
      bodyGeo.rotateX(Math.PI / 2);
    } else {
      bodyGeo = new THREE.BoxGeometry(2.0, 0.8, 4.0);
    }

    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.position.y = 0.6;
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    group.add(bodyMesh);

    // 2. Cabin / Windshield
    const cabinGeo = new THREE.BoxGeometry(1.6, 0.6, 2.0);
    const cabinMesh = new THREE.Mesh(cabinGeo, glassMat);
    cabinMesh.position.set(0, 1.1, -0.2);
    group.add(cabinMesh);

    // 3. Neon Underglow Strip
    const underglowGeo = new THREE.PlaneGeometry(1.8, 3.6);
    const underglowMesh = new THREE.Mesh(underglowGeo, glowMat);
    underglowMesh.rotation.x = -Math.PI / 2;
    underglowMesh.position.y = 0.1;
    group.add(underglowMesh);

    // 4. Glowing Headlights & Taillights
    const headlightGeo = new THREE.BoxGeometry(0.5, 0.15, 0.1);
    const headlightLeft = new THREE.Mesh(headlightGeo, glowMat);
    headlightLeft.position.set(-0.7, 0.6, 2.02);
    const headlightRight = headlightLeft.clone();
    headlightRight.position.x = 0.7;
    group.add(headlightLeft, headlightRight);

    const taillightMat = new THREE.MeshBasicMaterial({ color: 0xff0055 });
    const taillight = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.12, 0.1), taillightMat);
    taillight.position.set(0, 0.65, -2.02);
    group.add(taillight);

    // 5. Wheels
    const wheelPositions = [
      [-1.05, 0.4, 1.3],
      [1.05, 0.4, 1.3],
      [-1.05, 0.4, -1.3],
      [1.05, 0.4, -1.3],
    ];

    wheelPositions.forEach(([x, y, z]) => {
      const wheelGroup = new THREE.Group();
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16), wheelMat);
      tire.rotation.z = Math.PI / 2;

      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.05, 8, 16), rimMat);
      rim.rotation.y = Math.PI / 2;

      wheelGroup.add(tire, rim);
      wheelGroup.position.set(x, y, z);
      group.add(wheelGroup);
    });

    return group;
  }
}
