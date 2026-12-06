import * as THREE from 'three';

export interface Particle {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  startScale: number;
  ownsMaterial: boolean;
}

export class ParticleSystem {
  private group: THREE.Group;
  private particles: Particle[] = [];
  private smokeMat: THREE.MeshBasicMaterial;
  private nitroMat: THREE.MeshBasicMaterial;
  private sparkMat: THREE.MeshBasicMaterial;
  private sphereGeo: THREE.SphereGeometry;

  constructor() {
    this.group = new THREE.Group();
    this.sphereGeo = new THREE.SphereGeometry(0.2, 8, 8);

    this.smokeMat = new THREE.MeshBasicMaterial({
      color: 0x00f3ff,
      transparent: true,
      opacity: 0.6,
    });

    this.nitroMat = new THREE.MeshBasicMaterial({
      color: 0xff007f,
      transparent: true,
      opacity: 0.9,
    });

    this.sparkMat = new THREE.MeshBasicMaterial({
      color: 0xffcc00,
      transparent: true,
      opacity: 1.0,
    });
  }

  public getGroup(): THREE.Group {
    return this.group;
  }

  public emitSmoke(position: THREE.Vector3) {
    const mesh = new THREE.Mesh(this.sphereGeo, this.smokeMat.clone());
    mesh.position.copy(position);
    const scale = 0.4 + Math.random() * 0.4;
    mesh.scale.set(scale, scale, scale);

    this.group.add(mesh);
    this.particles.push({
      mesh,
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 1.5,
        Math.random() * 1.0 + 0.5,
        (Math.random() - 0.5) * 1.5
      ),
      life: 0,
      maxLife: 0.4 + Math.random() * 0.3,
      startScale: scale,
      ownsMaterial: true,
    });
  }

  public emitNitroFlame(position: THREE.Vector3, direction: THREE.Vector3) {
    const mesh = new THREE.Mesh(this.sphereGeo, this.nitroMat.clone());
    mesh.position.copy(position);
    const scale = 0.3 + Math.random() * 0.3;
    mesh.scale.set(scale, scale, scale);

    const vel = direction.clone().negate().multiplyScalar(15).add(
      new THREE.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2)
    );

    this.group.add(mesh);
    this.particles.push({
      mesh,
      velocity: vel,
      life: 0,
      maxLife: 0.2 + Math.random() * 0.15,
      startScale: scale,
      ownsMaterial: true,
    });
  }

  public emitSparks(position: THREE.Vector3) {
    for (let i = 0; i < 12; i++) {
      const mesh = new THREE.Mesh(this.sphereGeo, this.sparkMat.clone());
      mesh.position.copy(position);
      mesh.scale.set(0.2, 0.2, 0.2);

      this.group.add(mesh);
      this.particles.push({
        mesh,
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 12,
          Math.random() * 8 + 2,
          (Math.random() - 0.5) * 12
        ),
        life: 0,
        maxLife: 0.35,
        startScale: 0.2,
        ownsMaterial: true,
      });
    }
  }

  public update(dt: number) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;

      if (p.life >= p.maxLife) {
        this.group.remove(p.mesh);
        if (p.ownsMaterial && p.mesh.material instanceof THREE.Material) {
          p.mesh.material.dispose();
        }
        this.particles.splice(i, 1);
        continue;
      }

      const progress = p.life / p.maxLife;
      p.mesh.position.addScaledVector(p.velocity, dt);

      const mat = p.mesh.material as THREE.MeshBasicMaterial;
      if (mat) {
        mat.opacity = (1 - progress) * 0.85;
      }
      const s = p.startScale * (1 + progress * 1.5);
      p.mesh.scale.set(s, s, s);
    }
  }

  public clear() {
    this.particles.forEach((p) => {
      this.group.remove(p.mesh);
      if (p.ownsMaterial && p.mesh.material instanceof THREE.Material) {
        p.mesh.material.dispose();
      }
    });
    this.particles = [];
  }

  public dispose() {
    this.clear();
    this.sphereGeo.dispose();
    this.smokeMat.dispose();
    this.nitroMat.dispose();
    this.sparkMat.dispose();
  }
}
