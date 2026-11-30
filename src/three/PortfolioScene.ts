import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  CAMERA_PRESETS,
  FINISHES,
  PORTFOLIO_NODES,
  type CameraPresetId,
  type FinishConfig,
  type FinishId,
  type NodeChapterId,
} from '../data/portfolio';
import { createProceduralTextures, type ProceduralTextureSet } from './textures';
import { createTerrainField, type TerrainFieldRig } from './terrainField';
import { createNeuralCore, type NeuralCoreRig } from './neuralCore';
import {
  createOrbitalNodes,
  type OrbitalNodesRig,
  type ProjectedNodeLabel,
} from './orbitalNodes';

export interface SceneCallbacks {
  onNodeHover: (id: NodeChapterId | null) => void;
  onNodeSelect: (id: NodeChapterId) => void;
  onLabelsUpdate: (labels: ProjectedNodeLabel[]) => void;
  onUserInteract: () => void;
  onContextLost: () => void;
  onContextRestored: () => void;
}

// Pre-allocated vectors outside animation loop (zero GC)
const _camGoalPos = new THREE.Vector3(0, 3.4, 9.6);
const _camGoalTarget = new THREE.Vector3(0, 0.3, 0);
const _pointerNdc = new THREE.Vector2();
const _rimTargetColor = new THREE.Color(0xf59e0b);

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export class PortfolioScene {
  private container: HTMLElement;
  private callbacks: SceneCallbacks;
  private isSoftwareGl: boolean;
  private reducedMotion: boolean;

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private clock: THREE.Clock;
  private raycaster: THREE.Raycaster;

  private textures: ProceduralTextureSet;
  private terrainRig: TerrainFieldRig;
  private coreRig: NeuralCoreRig;
  private nodesRig: OrbitalNodesRig;

  private envTarget: THREE.WebGLRenderTarget;
  private rimLight: THREE.DirectionalLight;
  private accentPointLight: THREE.PointLight;
  private softboxA: THREE.RectAreaLight | null = null;
  private softboxB: THREE.RectAreaLight | null = null;

  private frameId = 0;
  private isDisposed = false;
  private isAnimatingCamera = false;
  private explodedTarget = 0;
  private activeNodeId: NodeChapterId | null = null;
  private hoveredNodeId: NodeChapterId | null = null;
  private pointerX = 0;
  private pointerY = 0;
  private energyBoost = 0;
  private lastRaycastTime = 0;
  private lastLabelPushTime = 0;
  private pointerDownPos = { x: 0, y: 0 };

  constructor(container: HTMLElement, callbacks: SceneCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.isSoftwareGl = detectSoftwareGl();
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const initialFinish = FINISHES[0];

    // 1. Renderer setup with Software WebGL Guard & ACES Filmic Color Pipeline
    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(
      container.clientWidth || window.innerWidth,
      container.clientHeight || window.innerHeight
    );
    container.appendChild(this.renderer.domElement);

    // 2. Scene, Horizon Fog & Studio RoomEnvironment Reflections
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(initialFinish.backgroundHex);
    this.scene.fog = new THREE.FogExp2(initialFinish.backgroundHex, 0.03);

    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3. Perspective Camera & Smooth OrbitControls
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 120);
    this.camera.position.set(0, 3.4, 9.6);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(0, 0.3, 0);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.055;
    this.controls.enablePan = false;
    this.controls.minDistance = 4.2;
    this.controls.maxDistance = 16.5;
    this.controls.minPolarAngle = 0.2;
    this.controls.maxPolarAngle = Math.PI * 0.48;
    this.controls.rotateSpeed = 0.65;
    this.controls.zoomSpeed = 0.8;

    // Cancel scripted camera transition immediately when user interacts
    this.controls.addEventListener('start', () => {
      this.isAnimatingCamera = false;
      this.callbacks.onUserInteract();
    });

    // 4. Balanced 3-Point Studio Lighting + Warm/Cool Contrast
    const hemiLight = new THREE.HemisphereLight(0x94b8e8, 0x111520, 0.72);
    this.scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.85);
    keyLight.position.set(7, 11, 8);
    if (!this.isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 28;
      const d = 8.5;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    this.scene.add(keyLight);

    this.rimLight = new THREE.DirectionalLight(initialFinish.accentHex, 1.35);
    this.rimLight.position.set(-7, 5, -8);
    this.scene.add(this.rimLight);

    this.accentPointLight = new THREE.PointLight(
      initialFinish.accentHex,
      4.5,
      14,
      1.6
    );
    this.accentPointLight.position.set(0, 0.6, 0);
    this.scene.add(this.accentPointLight);

    // Studio Area Softboxes on GPU devices
    if (!this.isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      this.softboxA = new THREE.RectAreaLight(0xfff4e0, 2.6, 5, 2.2);
      this.softboxA.position.set(5.5, 4.2, 4.5);
      this.softboxA.lookAt(0, 0.4, 0);
      this.scene.add(this.softboxA);

      this.softboxB = new THREE.RectAreaLight(0x7dd3fc, 1.9, 5, 2.2);
      this.softboxB.position.set(-5.8, 3.2, -3.5);
      this.softboxB.lookAt(0, 0.4, 0);
      this.scene.add(this.softboxB);
    }

    // 5. Build Procedural Textures & 3D World Subsystems
    const maxAnisotropy = this.renderer.capabilities.getMaxAnisotropy();
    this.textures = createProceduralTextures(maxAnisotropy);
    this.terrainRig = createTerrainField(initialFinish);
    this.coreRig = createNeuralCore(
      initialFinish,
      this.textures,
      this.isSoftwareGl
    );
    this.nodesRig = createOrbitalNodes(initialFinish);

    this.scene.add(this.terrainRig.group);
    this.scene.add(this.coreRig.group);
    this.scene.add(this.nodesRig.group);

    // 6. Raycaster dedicated to Layer 1 hit proxies
    this.raycaster = new THREE.Raycaster();
    this.raycaster.layers.set(1);

    this.clock = new THREE.Clock();

    // Pre-warm shaders on GPU
    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.bindEvents();
    this.startLoop();
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize);
    const el = this.renderer.domElement;
    el.addEventListener('pointermove', this.handlePointerMove);
    el.addEventListener('pointerdown', this.handlePointerDown);
    el.addEventListener('pointerup', this.handlePointerUp);
    el.addEventListener('webglcontextlost', this.handleContextLost, false);
    el.addEventListener(
      'webglcontextrestored',
      this.handleContextRestored,
      false
    );
  }

  private handleContextLost = (event: Event): void => {
    event.preventDefault();
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);
    this.callbacks.onContextLost();
  };

  private handleContextRestored = (): void => {
    this.callbacks.onContextRestored();
    this.startLoop();
  };

  private handleResize = (): void => {
    if (this.isDisposed) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  private handlePointerMove = (event: PointerEvent): void => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.pointerX = nx;
    this.pointerY = ny;

    // Throttle raycasting to ~24Hz for smooth performance
    const now = performance.now();
    if (now - this.lastRaycastTime < 42) return;
    this.lastRaycastTime = now;

    _pointerNdc.set(nx, ny);
    this.raycaster.setFromCamera(_pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.nodesRig.hitMeshes, false);

    const nextHover: NodeChapterId | null =
      hits.length > 0
        ? ((hits[0].object.userData.nodeId as NodeChapterId) ?? null)
        : null;

    if (nextHover !== this.hoveredNodeId) {
      this.hoveredNodeId = nextHover;
      this.renderer.domElement.style.cursor = nextHover ? 'pointer' : 'grab';
      this.callbacks.onNodeHover(nextHover);
    }
  };

  private handlePointerDown = (event: PointerEvent): void => {
    this.pointerDownPos.x = event.clientX;
    this.pointerDownPos.y = event.clientY;
    if (!this.hoveredNodeId) {
      this.renderer.domElement.style.cursor = 'grabbing';
    }
  };

  private handlePointerUp = (event: PointerEvent): void => {
    this.renderer.domElement.style.cursor = this.hoveredNodeId
      ? 'pointer'
      : 'grab';
    // Ignore drags (only treat clean click < 7px movement as node selection)
    const dist = Math.hypot(
      event.clientX - this.pointerDownPos.x,
      event.clientY - this.pointerDownPos.y
    );
    if (dist > 7) return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    _pointerNdc.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(_pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.nodesRig.hitMeshes, false);
    if (hits.length > 0) {
      const nodeId = hits[0].object.userData.nodeId as NodeChapterId | undefined;
      if (nodeId) {
        this.callbacks.onNodeSelect(nodeId);
      }
    }
  };

  public setExploded(value: number): void {
    this.explodedTarget = THREE.MathUtils.clamp(value, 0, 1);
  }

  public setFinish(finishId: FinishId): void {
    const finish: FinishConfig =
      FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];
    this.scene.background = new THREE.Color(finish.backgroundHex);
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.setHex(finish.backgroundHex);
    }
    _rimTargetColor.setHex(finish.accentHex);
    this.accentPointLight.color.setHex(finish.accentHex);
    this.terrainRig.applyFinish(finish);
    this.coreRig.applyFinish(finish);
    this.nodesRig.applyFinish(finish);
    this.energyBoost = 1.0;
  }

  public focusCameraPreset(presetId: CameraPresetId): void {
    const preset =
      CAMERA_PRESETS.find((p) => p.id === presetId) ?? CAMERA_PRESETS[0];
    this.activeNodeId = null;
    _camGoalPos.set(...preset.position);
    _camGoalTarget.set(...preset.target);
    this.isAnimatingCamera = true;
    this.energyBoost = 0.65;
  }

  public focusNode(nodeId: NodeChapterId | null): void {
    this.activeNodeId = nodeId;
    if (!nodeId) {
      this.focusCameraPreset('orbit');
      return;
    }
    const cfg = PORTFOLIO_NODES.find((n) => n.id === nodeId);
    if (!cfg) return;
    _camGoalPos.set(...cfg.cameraPosition);
    _camGoalTarget.set(...cfg.cameraTarget);
    _rimTargetColor.setHex(cfg.accentHex);
    this.isAnimatingCamera = true;
    this.energyBoost = 1.0;
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (this.isDisposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          this.frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          this.frameId = window.setTimeout(cb, 80);
        }
      };
      this.frameId = window.setTimeout(poll, 5);
    } else {
      this.frameId = window.setTimeout(cb, 80);
    }
  }

  private startLoop(): void {
    const tick = () => {
      if (this.isDisposed) return;

      const rawDelta = this.clock.getDelta();
      const delta = Math.min(rawDelta, 0.1);
      const elapsed = this.clock.getElapsedTime();

      // Smoothly decay energy pulse after transitions
      this.energyBoost = THREE.MathUtils.damp(this.energyBoost, 0, 2.4, delta);

      // Smooth rim light color shift
      this.rimLight.color.lerp(_rimTargetColor, 1 - Math.exp(-3.5 * delta));
      this.accentPointLight.intensity = 4.2 + this.energyBoost * 2.5;

      // Smooth exponential camera choreography (cleared on arrival or user drag)
      if (this.isAnimatingCamera) {
        const lambda = this.reducedMotion ? 16 : 4.2;
        this.camera.position.x = THREE.MathUtils.damp(
          this.camera.position.x,
          _camGoalPos.x,
          lambda,
          delta
        );
        this.camera.position.y = THREE.MathUtils.damp(
          this.camera.position.y,
          _camGoalPos.y,
          lambda,
          delta
        );
        this.camera.position.z = THREE.MathUtils.damp(
          this.camera.position.z,
          _camGoalPos.z,
          lambda,
          delta
        );

        this.controls.target.x = THREE.MathUtils.damp(
          this.controls.target.x,
          _camGoalTarget.x,
          lambda,
          delta
        );
        this.controls.target.y = THREE.MathUtils.damp(
          this.controls.target.y,
          _camGoalTarget.y,
          lambda,
          delta
        );
        this.controls.target.z = THREE.MathUtils.damp(
          this.controls.target.z,
          _camGoalTarget.z,
          lambda,
          delta
        );

        if (
          this.camera.position.distanceTo(_camGoalPos) < 0.04 &&
          this.controls.target.distanceTo(_camGoalTarget) < 0.03
        ) {
          this.isAnimatingCamera = false;
        }
      }

      this.controls.update();

      // Update procedural 3D subsystems
      this.terrainRig.update(elapsed, this.reducedMotion);
      this.coreRig.update(
        elapsed,
        delta,
        this.explodedTarget,
        this.pointerX,
        this.pointerY,
        this.energyBoost,
        this.reducedMotion
      );
      this.nodesRig.update(
        elapsed,
        delta,
        this.explodedTarget,
        this.activeNodeId,
        this.hoveredNodeId,
        this.reducedMotion
      );

      this.renderer.render(this.scene, this.camera);

      // Push 3D-projected beacon screen positions for semantic DOM overlays (~30Hz)
      const now = performance.now();
      if (now - this.lastLabelPushTime > 32) {
        this.lastLabelPushTime = now;
        const w = this.container.clientWidth || window.innerWidth;
        const h = this.container.clientHeight || window.innerHeight;
        const projected = this.nodesRig.projectLabels(this.camera, w, h);
        projected.forEach((lbl) => {
          lbl.isActive = lbl.id === this.activeNodeId;
          lbl.isHovered = lbl.id === this.hoveredNodeId;
        });
        this.callbacks.onLabelsUpdate(projected);
      }

      if (this.isSoftwareGl) {
        this.afterDraw(tick);
      } else {
        this.frameId = requestAnimationFrame(tick);
      }
    };

    tick();
  }

  public dispose(): void {
    this.isDisposed = true;
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);

    window.removeEventListener('resize', this.handleResize);
    const el = this.renderer.domElement;
    el.removeEventListener('pointermove', this.handlePointerMove);
    el.removeEventListener('pointerdown', this.handlePointerDown);
    el.removeEventListener('pointerup', this.handlePointerUp);
    el.removeEventListener('webglcontextlost', this.handleContextLost);
    el.removeEventListener('webglcontextrestored', this.handleContextRestored);

    this.controls.dispose();
    this.terrainRig.dispose();
    this.coreRig.dispose();
    this.nodesRig.dispose();
    this.textures.dispose();
    this.envTarget.dispose();
    this.renderer.dispose();

    if (el.parentElement === this.container) {
      this.container.removeChild(el);
    }
  }
}
