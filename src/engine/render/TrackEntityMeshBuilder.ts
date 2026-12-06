import * as THREE from 'three';
import { TrackEntity } from '../track/TrackSpawner';

const TRAFFIC_PALETTE = [0xff5500, 0xff00aa, 0xaa33ff, 0x00d9ff, 0xffcc00];

export class TrackEntityMeshBuilder {
  public static createEntityMesh(entity: TrackEntity): THREE.Group {
    switch (entity.type) {
      case 'TRAFFIC_CAR':
        return TrackEntityMeshBuilder.createTrafficCar(entity);
      case 'NEON_BARRIER':
        return TrackEntityMeshBuilder.createNeonBarrier(entity);
      case 'COIN':
        return TrackEntityMeshBuilder.createCoin();
      case 'SPEED_PAD':
        return TrackEntityMeshBuilder.createSpeedPad(entity);
      case 'EMP_ZONE':
        return TrackEntityMeshBuilder.createEmpZone(entity);
      case 'CHECKPOINT':
        return TrackEntityMeshBuilder.createCheckpoint(entity);
    }
  }

  private static createTrafficCar(entity: TrackEntity): THREE.Group {
    const group = new THREE.Group();
    const numericId = parseInt(entity.id.replace(/\D/g, '') || '0', 10);
    const accentColor = TRAFFIC_PALETTE[numericId % TRAFFIC_PALETTE.length];

    const bodyMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.35,
      metalness: 0.65,
      roughness: 0.25,
    });

    const cabinMat = new THREE.MeshStandardMaterial({
      color: 0x0b1024,
      metalness: 0.9,
      roughness: 0.15,
    });

    // Main chassis
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.72, 3.6), bodyMat);
    body.position.y = 0.55;
    group.add(body);

    // Cabin
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.52, 1.8), cabinMat);
    cabin.position.set(0, 1.05, -0.1);
    group.add(cabin);

    // Bright rear brake light bar (facing player camera at -Z)
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xff1144 });
    const tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.18, 0.12), tailMat);
    tailBar.position.set(0, 0.64, -1.82);
    group.add(tailBar);

    // Roof/side neon trim so traffic is unmistakable from afar
    const trimMat = new THREE.MeshBasicMaterial({ color: accentColor });
    const sideStripLeft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 3.3), trimMat);
    sideStripLeft.position.set(-0.9, 0.55, 0);
    const sideStripRight = sideStripLeft.clone();
    sideStripRight.position.x = 0.9;
    group.add(sideStripLeft, sideStripRight);

    // Front headlights (+Z)
    const headMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const headLeft = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.1), headMat);
    headLeft.position.set(-0.55, 0.55, 1.82);
    const headRight = headLeft.clone();
    headRight.position.x = 0.55;
    group.add(headLeft, headRight);

    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 12);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x151520, roughness: 0.6 });
    const offsets: [number, number, number][] = [
      [-0.92, 0.36, 1.1],
      [0.92, 0.36, 1.1],
      [-0.92, 0.36, -1.1],
      [0.92, 0.36, -1.1],
    ];
    for (const [wx, wy, wz] of offsets) {
      const wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(wx, wy, wz);
      group.add(wheel);
    }

    return group;
  }

  private static createNeonBarrier(entity: TrackEntity): THREE.Group {
    const group = new THREE.Group();
    const w = entity.width || 2.0;

    const postMat = new THREE.MeshStandardMaterial({
      color: 0x22102a,
      emissive: 0xff2244,
      emissiveIntensity: 0.4,
      metalness: 0.6,
      roughness: 0.3,
    });

    const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.4, 0.45), postMat);
    leftPost.position.set(-w / 2 + 0.15, 0.7, 0);
    const rightPost = leftPost.clone();
    rightPost.position.x = w / 2 - 0.15;
    group.add(leftPost, rightPost);

    // Glowing hazard laser bars
    const laserRed = new THREE.MeshBasicMaterial({ color: 0xff2244 });
    const laserAmber = new THREE.MeshBasicMaterial({ color: 0xffaa00 });

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.22, 0.22), laserRed);
    topBar.position.set(0, 1.1, 0);
    const midBar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.18, 0.22), laserAmber);
    midBar.position.set(0, 0.6, 0);
    group.add(topBar, midBar);

    return group;
  }

  private static createCoin(): THREE.Group {
    const group = new THREE.Group();

    const coinMat = new THREE.MeshStandardMaterial({
      color: 0xffd700,
      emissive: 0xffaa00,
      emissiveIntensity: 0.85,
      metalness: 0.85,
      roughness: 0.15,
    });
    const coinDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.16, 16), coinMat);
    coinDisc.rotation.x = Math.PI / 2;
    group.add(coinDisc);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.06, 8, 20), ringMat);
    group.add(outerRing);

    return group;
  }

  private static createSpeedPad(entity: TrackEntity): THREE.Group {
    const group = new THREE.Group();
    const w = entity.width || 2.4;
    const d = entity.depth || 4.0;

    const baseMat = new THREE.MeshBasicMaterial({
      color: 0x00ffcc,
      transparent: true,
      opacity: 0.75,
    });
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(w, d), baseMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.y = 0.04;
    group.add(pad);

    // Bright center chevron bars
    const chevronMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (let i = -1; i <= 1; i++) {
      const bar = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.7, 0.32), chevronMat);
      bar.rotation.x = -Math.PI / 2;
      bar.position.set(0, 0.06, i * 1.1);
      group.add(bar);
    }

    return group;
  }

  private static createEmpZone(entity: TrackEntity): THREE.Group {
    const group = new THREE.Group();
    const r = (entity.width || 2.6) / 2;

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff007f,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(r * 0.65, r, 24), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    group.add(ring);

    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x9d4edd,
      transparent: true,
      opacity: 0.55,
    });
    const core = new THREE.Mesh(new THREE.CircleGeometry(r * 0.65, 24), coreMat);
    core.rotation.x = -Math.PI / 2;
    core.position.y = 0.04;
    group.add(core);

    return group;
  }

  private static createCheckpoint(entity: TrackEntity): THREE.Group {
    const group = new THREE.Group();
    const w = entity.width || 14;
    const pillarMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
    const topMat = new THREE.MeshBasicMaterial({ color: 0xffcc00 });

    const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.6, 7.0, 0.6), pillarMat);
    leftPillar.position.set(-w / 2, 3.5, 0);
    const rightPillar = leftPillar.clone();
    rightPillar.position.x = w / 2;

    const archTop = new THREE.Mesh(new THREE.BoxGeometry(w + 0.8, 0.7, 0.8), topMat);
    archTop.position.set(0, 7.0, 0);

    const beamMat = new THREE.MeshBasicMaterial({
      color: 0x00f3ff,
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
    });
    const gatePlane = new THREE.Mesh(new THREE.PlaneGeometry(w, 6.5), beamMat);
    gatePlane.position.set(0, 3.25, 0);

    group.add(leftPillar, rightPillar, archTop, gatePlane);
    return group;
  }
}
