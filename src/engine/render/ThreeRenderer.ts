import * as THREE from 'three';
import { TransformSnapshot, VehicleConfig, TrackConfig } from '../../types/game';
import { VehicleMeshBuilder } from './VehicleMeshBuilder';
import { ParticleSystem } from './ParticleSystem';
import { CityBuilder } from './CityBuilder';
import { TRACKS } from '../../data/gameData';

export class ThreeRenderer {
  private container: HTMLElement | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer | null = null;

  // Scene elements
  private vehicleGroup: THREE.Group | null = null;
  private particleSystem: ParticleSystem;
  private roadGridGroup: THREE.Group;
  private sunGroup: THREE.Group | null = null;
  private cityGroup: THREE.Group | null = null;

  // Dynamic Road Meshes for infinite looping
  private roadTile1: THREE.Mesh;
  private roadTile2: THREE.Mesh;
  private railLeft1: THREE.Mesh;
  private railRight1: THREE.Mesh;
  private railLeft2: THREE.Mesh;
  private railRight2: THREE.Mesh;
  private gridHelper: THREE.GridHelper;

  // Lighting
  private sunLight: THREE.DirectionalLight;
  private cyanLight: THREE.DirectionalLight;

  // Camera settings
  private baseFOV: number = 65;
  private targetFOV: number = 65;
  private screenShakeIntensity: number = 0;

  constructor(trackConfig: TrackConfig = TRACKS[0]) {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(new THREE.Color(trackConfig.environment.fogColor), 0.005); // Mild fog for clear visibility

    this.camera = new THREE.PerspectiveCamera(this.baseFOV, 16 / 9, 0.1, 2000);
    this.particleSystem = new ParticleSystem();
    this.scene.add(this.particleSystem.getGroup());

    this.roadGridGroup = new THREE.Group();
    this.scene.add(this.roadGridGroup);

    // 1. Setup Dynamic Lighting
    const ambient = new THREE.AmbientLight(0x332244, 2.0);
    this.scene.add(ambient);

    this.sunLight = new THREE.DirectionalLight(new THREE.Color(trackConfig.environment.sunColor), 2.5);
    this.sunLight.position.set(0, 60, 100);
    this.scene.add(this.sunLight);

    this.cyanLight = new THREE.DirectionalLight(new THREE.Color(trackConfig.environment.gridColor), 1.8);
    this.cyanLight.position.set(50, 40, 50);
    this.scene.add(this.cyanLight);

    // 2. Setup Tiled Infinite Road & Grid
    const gridColorHex = new THREE.Color(trackConfig.environment.gridColor);
    this.gridHelper = new THREE.GridHelper(1000, 100, gridColorHex, 0x9d4edd);
    this.gridHelper.position.y = -0.05;
    this.roadGridGroup.add(this.gridHelper);

    const tileLength = 1000;
    const roadGeo = new THREE.PlaneGeometry(trackConfig.roadWidth, tileLength);
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a18,
      roughness: 0.25,
      metalness: 0.85,
    });

    this.roadTile1 = new THREE.Mesh(roadGeo, roadMat);
    this.roadTile1.rotation.x = -Math.PI / 2;
    this.roadTile1.position.z = tileLength / 2;

    this.roadTile2 = new THREE.Mesh(roadGeo, roadMat);
    this.roadTile2.rotation.x = -Math.PI / 2;
    this.roadTile2.position.z = tileLength * 1.5;

    this.roadGridGroup.add(this.roadTile1, this.roadTile2);

    // Neon Guardrails
    const railMat = new THREE.MeshBasicMaterial({ color: gridColorHex });
    const railGeo = new THREE.BoxGeometry(0.4, 1.0, tileLength);

    const halfW = trackConfig.roadWidth / 2;
    this.railLeft1 = new THREE.Mesh(railGeo, railMat);
    this.railLeft1.position.set(-halfW, 0.5, tileLength / 2);

    this.railRight1 = new THREE.Mesh(railGeo, railMat);
    this.railRight1.position.set(halfW, 0.5, tileLength / 2);

    this.railLeft2 = new THREE.Mesh(railGeo, railMat);
    this.railLeft2.position.set(-halfW, 0.5, tileLength * 1.5);

    this.railRight2 = new THREE.Mesh(railGeo, railMat);
    this.railRight2.position.set(halfW, 0.5, tileLength * 1.5);

    this.roadGridGroup.add(this.railLeft1, this.railRight1, this.railLeft2, this.railRight2);

    // 3. City Skyscrapers & Retro Sun
    const cityData = CityBuilder.populateCityBuildings(this.scene, trackConfig);
    this.cityGroup = cityData.cityGroup;
    this.sunGroup = cityData.sunGroup;
  }

  public init(container: HTMLElement) {
    this.container = container;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.3;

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
    this.screenShakeIntensity = intensity;
  }

  public update(snapshot: TransformSnapshot, dt: number) {
    const carZ = snapshot.position.z;
    const tileLength = 1000;

    // 1. Endless Road Tile Relocation
    if (carZ > this.roadTile1.position.z + tileLength / 2) {
      this.roadTile1.position.z += tileLength * 2;
      this.railLeft1.position.z += tileLength * 2;
      this.railRight1.position.z += tileLength * 2;
    }
    if (carZ > this.roadTile2.position.z + tileLength / 2) {
      this.roadTile2.position.z += tileLength * 2;
      this.railLeft2.position.z += tileLength * 2;
      this.railRight2.position.z += tileLength * 2;
    }

    this.gridHelper.position.z = Math.floor(carZ / 10) * 10;

    // 2. Dynamically shift directional lights and retro sun ahead of the car
    this.sunLight.position.z = carZ + 150;
    this.cyanLight.position.z = carZ + 100;
    if (this.sunGroup) {
      this.sunGroup.position.z = carZ + 550;
    }
    if (this.cityGroup) {
      this.cityGroup.children.forEach((b) => {
        if (b.position.z < carZ - 50) {
          b.position.z += 1050;
        }
      });
    }

    // 3. Update Vehicle Position & Heading
    if (this.vehicleGroup) {
      this.vehicleGroup.position.set(snapshot.position.x, snapshot.position.y, snapshot.position.z);
      this.vehicleGroup.rotation.y = snapshot.rotationY;

      // Drift roll angle tilt
      const rollAngle = -snapshot.driftAngle * Math.sign(this.vehicleGroup.rotation.y) * 0.15;
      this.vehicleGroup.rotation.z = rollAngle;
    }

    // 4. Particle Effects Emitter
    const carPos = new THREE.Vector3(snapshot.position.x, snapshot.position.y, snapshot.position.z);
    if (snapshot.isDrifting) {
      const tireOffsetLeft = new THREE.Vector3(-0.9, 0.1, -1.2).applyAxisAngle(new THREE.Vector3(0, 1, 0), snapshot.rotationY).add(carPos);
      const tireOffsetRight = new THREE.Vector3(0.9, 0.1, -1.2).applyAxisAngle(new THREE.Vector3(0, 1, 0), snapshot.rotationY).add(carPos);
      this.particleSystem.emitSmoke(tireOffsetLeft);
      this.particleSystem.emitSmoke(tireOffsetRight);
    }

    if (snapshot.speed > 25 && snapshot.nitroGauge > 0) {
      const exhaustPos = new THREE.Vector3(0, 0.4, -2.0).applyAxisAngle(new THREE.Vector3(0, 1, 0), snapshot.rotationY).add(carPos);
      const dir = new THREE.Vector3(Math.sin(snapshot.rotationY), 0, Math.cos(snapshot.rotationY));
      this.particleSystem.emitNitroFlame(exhaustPos, dir);
    }

    this.particleSystem.update(dt);

    // 5. Camera Smooth Spring Follow & FOV
    const cameraOffset = new THREE.Vector3(
      -Math.sin(snapshot.rotationY) * 7.5,
      3.2,
      -Math.cos(snapshot.rotationY) * 7.5
    );

    const targetCamPos = carPos.clone().add(cameraOffset);
    this.camera.position.lerp(targetCamPos, dt * 8);

    const lookTarget = carPos.clone().add(new THREE.Vector3(0, 1.2, Math.cos(snapshot.rotationY) * 10));
    this.camera.lookAt(lookTarget);

    // Camera FOV punch on high speed / nitro
    const speedRatio = snapshot.speed / 60;
    this.targetFOV = this.baseFOV + speedRatio * 15;
    this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, this.targetFOV, dt * 5);
    this.camera.updateProjectionMatrix();

    // Screen Shake decay
    if (this.screenShakeIntensity > 0) {
      this.camera.position.x += (Math.random() - 0.5) * this.screenShakeIntensity;
      this.camera.position.y += (Math.random() - 0.5) * this.screenShakeIntensity;
      this.screenShakeIntensity = Math.max(0, this.screenShakeIntensity - dt * 2);
    }

    // 6. Render WebGL Frame
    if (this.renderer) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  public destroy() {
    window.removeEventListener('resize', this.onResize);
    if (this.renderer && this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
      this.renderer.dispose();
    }
  }
}
