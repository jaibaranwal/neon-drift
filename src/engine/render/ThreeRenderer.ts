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

  // Camera settings
  private baseFOV: number = 65;
  private targetFOV: number = 65;
  private screenShakeIntensity: number = 0;

  constructor(trackConfig: TrackConfig = TRACKS[0]) {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(new THREE.Color(trackConfig.environment.fogColor), 0.015);

    this.camera = new THREE.PerspectiveCamera(this.baseFOV, 16 / 9, 0.1, 1000);
    this.particleSystem = new ParticleSystem();
    this.scene.add(this.particleSystem.getGroup());

    this.roadGridGroup = new THREE.Group();
    this.scene.add(this.roadGridGroup);

    this.setupLighting(trackConfig);
    this.setupSynthwaveGrid(trackConfig);
    CityBuilder.populateCityBuildings(this.scene, trackConfig);
  }

  public init(container: HTMLElement) {
    this.container = container;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;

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

  private setupLighting(trackConfig: TrackConfig) {
    const ambient = new THREE.AmbientLight(0x221133, 1.5);
    this.scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(new THREE.Color(trackConfig.environment.sunColor), 2.0);
    sunLight.position.set(0, 50, -100);
    this.scene.add(sunLight);

    const cyanLight = new THREE.DirectionalLight(new THREE.Color(trackConfig.environment.gridColor), 1.5);
    cyanLight.position.set(50, 30, 50);
    this.scene.add(cyanLight);
  }

  private setupSynthwaveGrid(trackConfig: TrackConfig) {
    const gridColorHex = new THREE.Color(trackConfig.environment.gridColor);
    const gridHelper = new THREE.GridHelper(600, 100, gridColorHex, 0x9d4edd);
    gridHelper.position.y = -0.05;
    this.roadGridGroup.add(gridHelper);

    // Road Track Surface with Glossy Metallic Finish
    const roadGeo = new THREE.PlaneGeometry(trackConfig.roadWidth, 1200);
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x070714,
      roughness: 0.25,
      metalness: 0.85,
    });
    const roadMesh = new THREE.Mesh(roadGeo, roadMat);
    roadMesh.rotation.x = -Math.PI / 2;
    roadMesh.position.z = 550;
    this.roadGridGroup.add(roadMesh);

    // Neon Guardrails
    const railMat = new THREE.MeshBasicMaterial({ color: gridColorHex });
    const railGeo = new THREE.BoxGeometry(0.3, 0.8, 1200);

    const railLeft = new THREE.Mesh(railGeo, railMat);
    railLeft.position.set(-trackConfig.roadWidth / 2, 0.4, 550);

    const railRight = new THREE.Mesh(railGeo, railMat);
    railRight.position.set(trackConfig.roadWidth / 2, 0.4, 550);

    this.roadGridGroup.add(railLeft, railRight);
  }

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
    // 1. Update Vehicle Position & Heading
    if (this.vehicleGroup) {
      this.vehicleGroup.position.set(snapshot.position.x, snapshot.position.y, snapshot.position.z);
      this.vehicleGroup.rotation.y = snapshot.rotationY;

      // Drift roll angle tilt
      const rollAngle = -snapshot.driftAngle * Math.sign(this.vehicleGroup.rotation.y) * 0.15;
      this.vehicleGroup.rotation.z = rollAngle;
    }

    // 2. Particle Effects Emitter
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

    // 3. Camera Smooth Spring Follow & FOV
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

    // 4. Render WebGL Frame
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
