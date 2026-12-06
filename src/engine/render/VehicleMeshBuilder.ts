import * as THREE from 'three';
import { VehicleConfig } from '../../types/game';

export class VehicleMeshBuilder {
  public static createVehicleMesh(config: VehicleConfig): THREE.Group {
    const group = new THREE.Group();

    const bodyColor = new THREE.Color(config.visuals.bodyColor);
    const glowColor = new THREE.Color(config.visuals.glowColor);

    const bodyMat = new THREE.MeshStandardMaterial({
      color: bodyColor,
      emissive: bodyColor,
      emissiveIntensity: 0.35,
      metalness: 0.7,
      roughness: 0.25,
    });

    const glowMat = new THREE.MeshBasicMaterial({
      color: glowColor,
    });

    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x0c142e,
      emissive: glowColor,
      emissiveIntensity: 0.15,
      metalness: 0.9,
      roughness: 0.15,
    });

    const wheelMat = new THREE.MeshStandardMaterial({
      color: 0x161822,
      metalness: 0.5,
      roughness: 0.5,
    });

    const rimMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(config.visuals.wheelColor),
    });

    // 1. Car Body Base Chassis
    let bodyGeo: THREE.BufferGeometry;
    if (config.id === 'hyperion_gt') {
      bodyGeo = new THREE.BoxGeometry(2.2, 0.72, 4.4);
    } else if (config.id === 'apex_vector') {
      bodyGeo = new THREE.ConeGeometry(1.4, 4.2, 4);
      bodyGeo.rotateX(Math.PI / 2);
    } else {
      bodyGeo = new THREE.BoxGeometry(2.0, 0.78, 4.0);
    }

    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.position.y = 0.6;
    group.add(bodyMesh);

    // 2. Cabin / Windshield
    const cabinGeo = new THREE.BoxGeometry(1.56, 0.56, 2.0);
    const cabinMesh = new THREE.Mesh(cabinGeo, glassMat);
    cabinMesh.position.set(0, 1.12, -0.2);
    group.add(cabinMesh);

    // 3. Neon Side & Roof Accents + Underglow
    const underglowGeo = new THREE.PlaneGeometry(2.2, 3.9);
    const underglowMat = new THREE.MeshBasicMaterial({
      color: glowColor,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
    });
    const underglowMesh = new THREE.Mesh(underglowGeo, underglowMat);
    underglowMesh.rotation.x = -Math.PI / 2;
    underglowMesh.position.y = 0.08;
    group.add(underglowMesh);

    const trimLeft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 3.7), glowMat);
    trimLeft.position.set(-1.02, 0.62, 0);
    const trimRight = trimLeft.clone();
    trimRight.position.x = 1.02;
    group.add(trimLeft, trimRight);

    // Rear spoiler wing with neon edge
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.1, 0.35), bodyMat);
    wing.position.set(0, 1.12, -1.85);
    const wingTrim = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.06, 0.1), glowMat);
    wingTrim.position.set(0, 1.18, -2.0);
    group.add(wing, wingTrim);

    // 4. Glowing Headlights & Taillights
    const headlightGeo = new THREE.BoxGeometry(0.5, 0.15, 0.1);
    const headlightLeft = new THREE.Mesh(headlightGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }));
    headlightLeft.position.set(-0.7, 0.6, 2.04);
    const headlightRight = headlightLeft.clone();
    headlightRight.position.x = 0.7;
    group.add(headlightLeft, headlightRight);

    const taillightMat = new THREE.MeshBasicMaterial({ color: 0xff0055 });
    const taillight = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.16, 0.12), taillightMat);
    taillight.position.set(0, 0.65, -2.04);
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
