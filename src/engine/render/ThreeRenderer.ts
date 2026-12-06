import * as THREE from 'three';
import { TransformSnapshot, VehicleConfig, TrackConfig } from '../../types/game';
import { TrackEntity } from '../track/TrackSpawner';
import { VehicleMeshBuilder } from './VehicleMeshBuilder';
import { TrackEntityMeshBuilder } from './TrackEntityMeshBuilder';
import { ParticleSystem } from './ParticleSystem';
import { CityBuilder } from './CityBuilder';
import { TRACKS } from '../../data/gameData';

export interface VisualSettings {
  particlesEnabled: boolean;
  screenShakeEnabled: boolean;
  bloomEnabled: boolean;
  reducedMotion: boolean;
}

export class ThreeRenderer {
  private container: HTMLElement | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer | null = null;

  // Scene elements
  private vehicleGroup: THREE.Group | null = null;
  private particleSystem: ParticleSystem;
  private roadGridGroup: THREE.Group;
  private entitiesGroup: THREE.Group;
  private entityMeshes: Map<string, THREE.Group> = new Map();
  private sunGroup: THREE.Group | null = null;
  private cityGroup: THREE.Group | null = null;

  // Dynamic Road Tiles for seamless infinite looping (covers -500..+1500 initially)
  private tileLength = 1000;
  private roadTile1: THREE.Group;
  private roadTile2: THREE.Group;
  private gridHelper: THREE.GridHelper;

  // Lighting
  private sunLight: THREE.DirectionalLight;
  private cyanLight: THREE.DirectionalLight;

  // Camera & Visual settings
  private baseFOV: number = 65;
  private targetFOV: number = 65;
  private screenShakeIntensity: number = 0;
  private visualSettings: VisualSettings = {
    particlesEnabled: true,
    screenShakeEnabled: true,
    bloomEnabled: true,
    reducedMotion: false,
  };

  constructor(trackConfig: TrackConfig = TRACKS[0]) {
    this.scene = new THREE.Scene();
    const skyColor = new THREE.Color(trackConfig.environment.skyColor || '#0c0721');
    this.scene.background = skyColor;
    this.scene.fog = new THREE.FogExp2(new THREE.Color(trackConfig.environment.fogColor), 0.0022);

    this.camera = new THREE.PerspectiveCamera(this.baseFOV, 16 / 9, 0.1, 2000);
    this.particleSystem = new ParticleSystem();
    this.scene.add(this.particleSystem.getGroup());

    this.roadGridGroup = new THREE.Group();
    this.scene.add(this.roadGridGroup);

    this.entitiesGroup = new THREE.Group();
    this.scene.add(this.entitiesGroup);

    // 1. Setup Dynamic Lighting for strong visibility
    const hemi = new THREE.HemisphereLight(0x7aa2ff, 0x1a1033, 1.5);
    this.scene.add(hemi);

    const ambient = new THREE.AmbientLight(0x554477, 1.8);
    this.scene.add(ambient);

    this.sunLight = new THREE.DirectionalLight(new THREE.Color(trackConfig.environment.sunColor), 2.2);
    this.sunLight.position.set(0, 60, 120);
    this.scene.add(this.sunLight);

    this.cyanLight = new THREE.DirectionalLight(new THREE.Color(trackConfig.environment.gridColor), 1.8);
    this.cyanLight.position.set(45, 45, 60);
    this.scene.add(this.cyanLight);

    // 2. Setup Tiled Infinite Road & Grid
    const gridColorHex = new THREE.Color(trackConfig.environment.gridColor);
    this.gridHelper = new THREE.GridHelper(1200, 120, gridColorHex, 0x9d4edd);
    this.gridHelper.position.y = -0.08;
    this.roadGridGroup.add(this.gridHelper);

    this.roadTile1 = this.createRoadTile(trackConfig.roadWidth, gridColorHex);
    this.roadTile1.position.z = 0; // spans -500 to +500

    this.roadTile2 = this.createRoadTile(trackConfig.roadWidth, gridColorHex);
    this.roadTile2.position.z = this.tileLength; // spans +500 to +1500

    this.roadGridGroup.add(this.roadTile1, this.roadTile2);

    // 3. City Skyscrapers & Retro Sun
    const cityData = CityBuilder.populateCityBuildings(this.scene, trackConfig);
    this.cityGroup = cityData.cityGroup;
    this.sunGroup = cityData.sunGroup;
  }

  private createRoadTile(roadWidth: number, gridColor: THREE.Color): THREE.Group {
    const tile = new THREE.Group();

    // Road asphalt surface (dark indigo with controlled roughness so car & obstacles stand out)
    const roadGeo = new THREE.PlaneGeometry(roadWidth, this.tileLength);
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x12152b,
      roughness: 0.55,
      metalness: 0.35,
    });
    const roadMesh = new THREE.Mesh(roadGeo, roadMat);
    roadMesh.rotation.x = -Math.PI / 2;
    tile.add(roadMesh);

    // Bright edge lines + Guardrails
    const halfW = roadWidth / 2;
    const railMat = new THREE.MeshBasicMaterial({ color: gridColor });
    const railGeo = new THREE.BoxGeometry(0.42, 0.95, this.tileLength);

    const railLeft = new THREE.Mesh(railGeo, railMat);
    railLeft.position.set(-halfW, 0.48, 0);
    const railRight = new THREE.Mesh(railGeo, railMat);
    railRight.position.set(halfW, 0.48, 0);
    tile.add(railLeft, railRight);

    // Glowing lane divider dashes (4 lanes -> 3 divider columns)
    const laneStep = roadWidth / 4;
    const dashGeo = new THREE.PlaneGeometry(0.18, 6);
    const centerDashMat = new THREE.MeshBasicMaterial({ color: 0xff007f });
    const sideDashMat = new THREE.MeshBasicMaterial({
      color: gridColor,
      transparent: true,
      opacity: 0.7,
    });

    for (let z = -this.tileLength / 2 + 10; z < this.tileLength / 2; z += 18) {
      const centerDash = new THREE.Mesh(dashGeo, centerDashMat);
      centerDash.rotation.x = -Math.PI / 2;
      centerDash.position.set(0, 0.02, z);
      tile.add(centerDash);

      const leftDash = new THREE.Mesh(dashGeo, sideDashMat);
      leftDash.rotation.x = -Math.PI / 2;
      leftDash.position.set(-laneStep, 0.02, z);
      const rightDash = leftDash.clone();
      rightDash.position.x = laneStep;
      tile.add(leftDash, rightDash);
    }

    // Periodic glowing roadside light arches for speed perception
    const archMat = new THREE.MeshBasicMaterial({
      color: gridColor,
      transparent: true,
      opacity: 0.5,
    });
    for (let z = -this.tileLength / 2 + 50; z < this.tileLength / 2; z += 125) {
      const postGeo = new THREE.BoxGeometry(0.25, 7.5, 0.25);
      const postL = new THREE.Mesh(postGeo, archMat);
      postL.position.set(-halfW - 0.5, 3.75, z);
      const postR = postL.clone();
      postR.position.x = halfW + 0.5;
      const topBeam = new THREE.Mesh(new THREE.BoxGeometry(roadWidth + 1.2, 0.25, 0.25), archMat);
      topBeam.position.set(0, 7.5, z);
      tile.add(postL, postR, topBeam);
    }

    return tile;
  }

  public setVisualSettings(settings: Partial<VisualSettings>) {
    this.visualSettings = { ...this.visualSettings, ...settings };
  }

  public init(container: HTMLElement) {
    this.container = container;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.25;

    container.appendChild(this.renderer.domElement);

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    window.addEventListener('resize', this.onResize);
  }

  private onResize = () => {
    if (!this.container || !this.renderer) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  public setVehicle(config: VehicleConfig) {
    if (this.vehicleGroup) {
      this.scene.remove(this.vehicleGroup);
    }
    this.vehicleGroup = VehicleMeshBuilder.createVehicleMesh(config);
    this.scene.add(this.vehicleGroup);
  }

  public triggerScreenShake(intensity: number = 0.5) {
    if (!this.visualSettings.screenShakeEnabled || this.visualSettings.reducedMotion) return;
    this.screenShakeIntensity = Math.max(this.screenShakeIntensity, intensity);
  }

  public emitSparks(position: { x: number; y: number; z: number }) {
    if (!this.visualSettings.particlesEnabled) return;
    this.particleSystem.emitSparks(new THREE.Vector3(position.x, position.y + 0.5, position.z));
  }

  private syncEntities(entities: TrackEntity[], dt: number) {
    const activeIds = new Set<string>();

    for (const entity of entities) {
      if (entity.collected) continue;
      activeIds.add(entity.id);

      let mesh = this.entityMeshes.get(entity.id);
      if (!mesh) {
        mesh = TrackEntityMeshBuilder.createEntityMesh(entity);
        this.entityMeshes.set(entity.id, mesh);
        this.entitiesGroup.add(mesh);
      }

      mesh.position.set(entity.x, entity.y, entity.z);

      if (entity.type === 'COIN') {
        mesh.rotation.y += dt * 3.5;
      } else if (entity.type === 'EMP_ZONE') {
        mesh.rotation.y -= dt * 2.5;
      }
    }

    // Remove despawned or collected entity meshes
    for (const [id, mesh] of this.entityMeshes.entries()) {
      if (!activeIds.has(id)) {
        this.entitiesGroup.remove(mesh);
        this.entityMeshes.delete(id);
      }
    }
  }

  public update(snapshot: TransformSnapshot, dt: number, entities?: TrackEntity[]) {
    const carZ = snapshot.position.z;

    // 1. Endless Road Tile Relocation
    if (carZ > this.roadTile1.position.z + this.tileLength / 2 + 120) {
      this.roadTile1.position.z += this.tileLength * 2;
    }
    if (carZ > this.roadTile2.position.z + this.tileLength / 2 + 120) {
      this.roadTile2.position.z += this.tileLength * 2;
    }

    this.gridHelper.position.z = Math.floor(carZ / 10) * 10;

    // 2. Dynamically shift directional lights, retro sun, and city ahead of the car
    this.sunLight.position.z = carZ + 150;
    this.cyanLight.position.z = carZ + 100;
    if (this.sunGroup) {
      this.sunGroup.position.z = carZ + 560;
    }
    if (this.cityGroup) {
      this.cityGroup.children.forEach((b) => {
        if (b.position.z < carZ - 80) {
          b.position.z += 1120;
        }
      });
    }

    // 3. Sync Track Obstacles, Traffic & Collectibles
    if (entities) {
      this.syncEntities(entities, dt);
    }

    // 4. Update Vehicle Position & Heading
    if (this.vehicleGroup) {
      this.vehicleGroup.position.set(snapshot.position.x, snapshot.position.y, snapshot.position.z);
      this.vehicleGroup.rotation.y = snapshot.rotationY;

      const rollAngle = -snapshot.driftAngle * Math.sign(this.vehicleGroup.rotation.y) * 0.15;
      this.vehicleGroup.rotation.z = rollAngle;
    }

    // 5. Particle Effects Emitter
    const carPos = new THREE.Vector3(snapshot.position.x, snapshot.position.y, snapshot.position.z);
    if (this.visualSettings.particlesEnabled) {
      if (snapshot.isDrifting) {
        const tireOffsetLeft = new THREE.Vector3(-0.9, 0.15, -1.3)
          .applyAxisAngle(new THREE.Vector3(0, 1, 0), snapshot.rotationY)
          .add(carPos);
        const tireOffsetRight = new THREE.Vector3(0.9, 0.15, -1.3)
          .applyAxisAngle(new THREE.Vector3(0, 1, 0), snapshot.rotationY)
          .add(carPos);
        this.particleSystem.emitSmoke(tireOffsetLeft);
        this.particleSystem.emitSmoke(tireOffsetRight);
      }

      if (Math.abs(snapshot.speed) > 25 && snapshot.nitroGauge > 0) {
        const exhaustPos = new THREE.Vector3(0, 0.42, -2.05)
          .applyAxisAngle(new THREE.Vector3(0, 1, 0), snapshot.rotationY)
          .add(carPos);
        const dir = new THREE.Vector3(Math.sin(snapshot.rotationY), 0, Math.cos(snapshot.rotationY));
        this.particleSystem.emitNitroFlame(exhaustPos, dir);
      }
    }

    this.particleSystem.update(dt);

    // 6. Camera Smooth Spring Follow & FOV
    const cameraOffset = new THREE.Vector3(
      -Math.sin(snapshot.rotationY) * 8.0,
      3.4,
      -Math.cos(snapshot.rotationY) * 8.0
    );

    const targetCamPos = carPos.clone().add(cameraOffset);
    this.camera.position.lerp(targetCamPos, Math.min(1, dt * 10));

    const lookTarget = carPos
      .clone()
      .add(new THREE.Vector3(Math.sin(snapshot.rotationY) * 6, 1.25, Math.cos(snapshot.rotationY) * 10));
    this.camera.lookAt(lookTarget);

    // Camera FOV punch on high speed (reduced when reducedMotion is active)
    const speedRatio = Math.min(1.4, Math.abs(snapshot.speed) / 60);
    const fovDelta = this.visualSettings.reducedMotion ? speedRatio * 4 : speedRatio * 14;
    this.targetFOV = this.baseFOV + fovDelta;
    this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, this.targetFOV, Math.min(1, dt * 5));
    this.camera.updateProjectionMatrix();

    // Screen Shake decay
    if (this.screenShakeIntensity > 0) {
      this.camera.position.x += (Math.random() - 0.5) * this.screenShakeIntensity;
      this.camera.position.y += (Math.random() - 0.5) * this.screenShakeIntensity;
      this.screenShakeIntensity = Math.max(0, this.screenShakeIntensity - dt * 2.5);
    }

    // 7. Render WebGL Frame
    if (this.renderer) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  public destroy() {
    window.removeEventListener('resize', this.onResize);
    this.particleSystem.dispose();
    this.entityMeshes.clear();
    if (this.renderer && this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
      this.renderer.dispose();
    }
  }
}
