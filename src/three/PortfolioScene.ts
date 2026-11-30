import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  CAMERA_PRESETS,
  FINISHES,
  JOURNEY_STOPS,
  getChapterAtProgress,
  type CameraPresetId,
  type ChapterId,
  type FinishConfig,
  type FinishId,
  type NodeChapterId,
} from '../data/portfolio';
import { createProceduralTextures, type ProceduralTextureSet } from './textures';
import { createSkyAtmosphere, type SkyAtmosphereRig } from './skyAtmosphere';
import {
  createDistantHorizon,
  type DistantHorizonRig,
} from './distantHorizon';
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
  onCorePulse: () => void;
  onFloorRipple: () => void;
  onLabelsUpdate: (labels: ProjectedNodeLabel[]) => void;
  onScrollSync: (smoothedProgress: number, activeChapter: ChapterId) => void;
  onUserInteract: () => void;
  onContextLost: () => void;
  onContextRestored: () => void;
}

// Pre-allocated math helpers outside render loop (zero GC)
const _camGoalPos = new THREE.Vector3(0, 3.3, 9.6);
const _camGoalTarget = new THREE.Vector3(0, 0.35, 0);
const _splinePos = new THREE.Vector3();
const _splineTarget = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();
const _floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 2.25);
const _floorHit = new THREE.Vector3();
const _rimTargetColor = new THREE.Color(0xd8b26e);
const _colorA = new THREE.Color();
const _colorB = new THREE.Color();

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
  private skyRig: SkyAtmosphereRig;
  private horizonRig: DistantHorizonRig;
  private terrainRig: TerrainFieldRig;
  private coreRig: NeuralCoreRig;
  private nodesRig: OrbitalNodesRig;
  private interactiveMeshes: THREE.Mesh[];

  private cameraPosCurve: THREE.CatmullRomCurve3;
  private cameraTargetCurve: THREE.CatmullRomCurve3;

  private envTarget: THREE.WebGLRenderTarget;
  private rimLight: THREE.DirectionalLight;
  private accentPointLight: THREE.PointLight;
  private softboxA: THREE.RectAreaLight | null = null;
  private softboxB: THREE.RectAreaLight | null = null;

  private frameId = 0;
  private isDisposed = false;

  private navMode: 'spline' | 'preset' | 'manual' = 'spline';
  private scrollTarget = 0;
  private scrollCurrent = 0;
  private lastReportedChapter: ChapterId = 'overview';

  private explodedTarget = 0;
  private activeNodeId: NodeChapterId | null = null;
  private hoveredNodeId: NodeChapterId | null = null;
  private hoveredCore = false;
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

    this.cameraPosCurve = new THREE.CatmullRomCurve3(
      JOURNEY_STOPS.map((s) => new THREE.Vector3(...s.cameraPosition)),
      false,
      'catmullrom',
      0.45
    );
    this.cameraTargetCurve = new THREE.CatmullRomCurve3(
      JOURNEY_STOPS.map((s) => new THREE.Vector3(...s.cameraTarget)),
      false,
      'catmullrom',
      0.45
    );

    // 1. Renderer setup with Software WebGL Guard & ACES Filmic Color Pipeline
    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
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

    // 2. Scene, Soft Atmospheric Horizon Fog & Studio RoomEnvironment Reflections
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(initialFinish.backgroundHex);
    this.scene.fog = new THREE.FogExp2(initialFinish.backgroundHex, 0.011);

    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3. Perspective Camera & OrbitControls (scroll zoom disabled so scroll pilots the 3D journey)
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 240);
    this.camera.position.set(...JOURNEY_STOPS[0].cameraPosition);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(...JOURNEY_STOPS[0].cameraTarget);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.06;
    this.controls.enableZoom = false;
    this.controls.enablePan = false;
    this.controls.minPolarAngle = 0.2;
    this.controls.maxPolarAngle = Math.PI * 0.48;
    this.controls.rotateSpeed = 0.65;

    this.controls.addEventListener('start', () => {
      this.navMode = 'manual';
      this.callbacks.onUserInteract();
    });

    // 4. Balanced 3-Point Studio Lighting + Warm/Cool Contrast
    const hemiLight = new THREE.HemisphereLight(0x9fbce4, 0x111520, 0.78);
    this.scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff2de, 1.9);
    keyLight.position.set(7, 11, 8);
    if (!this.isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 28;
      const d = 9;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    this.scene.add(keyLight);

    this.rimLight = new THREE.DirectionalLight(initialFinish.accentHex, 1.45);
    this.rimLight.position.set(-7, 5, -8);
    this.scene.add(this.rimLight);

    this.accentPointLight = new THREE.PointLight(
      initialFinish.accentHex,
      4.2,
      16,
      1.5
    );
    this.accentPointLight.position.set(0, 0.7, 0);
    this.scene.add(this.accentPointLight);

    if (!this.isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      this.softboxA = new THREE.RectAreaLight(0xfff4e0, 2.8, 5.5, 2.4);
      this.softboxA.position.set(5.5, 4.4, 4.8);
      this.softboxA.lookAt(0, 0.4, 0);
      this.scene.add(this.softboxA);

      this.softboxB = new THREE.RectAreaLight(0x93b8e8, 2.0, 5.5, 2.4);
      this.softboxB.position.set(-5.8, 3.4, -3.8);
      this.softboxB.lookAt(0, 0.4, 0);
      this.scene.add(this.softboxB);
    }

    // 5. Build Living World Subsystems
    const maxAnisotropy = this.renderer.capabilities.getMaxAnisotropy();
    this.textures = createProceduralTextures(maxAnisotropy);
    this.skyRig = createSkyAtmosphere(initialFinish);
    this.horizonRig = createDistantHorizon(initialFinish);
    this.terrainRig = createTerrainField(initialFinish);
    this.coreRig = createNeuralCore(
      initialFinish,
      this.textures,
      this.isSoftwareGl
    );
    this.nodesRig = createOrbitalNodes(initialFinish);

    this.scene.add(this.skyRig.group);
    this.scene.add(this.horizonRig.group);
    this.scene.add(this.terrainRig.group);
    this.scene.add(this.coreRig.group);
    this.scene.add(this.nodesRig.group);

    // 6. Raycaster dedicated to Layer 1 interactive proxies (7 orbital lenses + central core)
    this.interactiveMeshes = [...this.nodesRig.hitMeshes, this.coreRig.coreHitMesh];
    this.raycaster = new THREE.Raycaster();
    this.raycaster.layers.set(1);

    this.clock = new THREE.Clock();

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
    el.addEventListener('pointerleave', this.handlePointerLeave);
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

  private handlePointerLeave = (): void => {
    this.terrainRig.setPointerWorld(0, 0, false);
  };

  private handlePointerMove = (event: PointerEvent): void => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.pointerX = nx;
    this.pointerY = ny;

    const now = performance.now();
    if (now - this.lastRaycastTime < 32) return;
    this.lastRaycastTime = now;

    _pointerNdc.set(nx, ny);
    this.raycaster.setFromCamera(_pointerNdc, this.camera);

    // Live interactive floor ripple ray-plane intersection
    if (this.raycaster.ray.intersectPlane(_floorPlane, _floorHit)) {
      this.terrainRig.setPointerWorld(_floorHit.x, _floorHit.z, true);
    } else {
      this.terrainRig.setPointerWorld(0, 0, false);
    }

    // Check 7 orbital lenses + central core hit proxies
    const hits = this.raycaster.intersectObjects(this.interactiveMeshes, false);
    const topHit = hits[0]?.object;

    const nextHoverNode: NodeChapterId | null =
      topHit && topHit.userData.nodeId
        ? (topHit.userData.nodeId as NodeChapterId)
        : null;
    const nextHoverCore = Boolean(topHit && topHit.userData.isCore);

    if (nextHoverNode !== this.hoveredNodeId || nextHoverCore !== this.hoveredCore) {
      this.hoveredNodeId = nextHoverNode;
      this.hoveredCore = nextHoverCore;
      this.renderer.domElement.style.cursor =
        nextHoverNode || nextHoverCore ? 'pointer' : 'grab';
      this.callbacks.onNodeHover(nextHoverNode);
    }
  };

  private handlePointerDown = (event: PointerEvent): void => {
    this.pointerDownPos.x = event.clientX;
    this.pointerDownPos.y = event.clientY;
    if (!this.hoveredNodeId && !this.hoveredCore) {
      this.renderer.domElement.style.cursor = 'grabbing';
    }
  };

  private handlePointerUp = (event: PointerEvent): void => {
    this.renderer.domElement.style.cursor =
      this.hoveredNodeId || this.hoveredCore ? 'pointer' : 'grab';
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
    const hits = this.raycaster.intersectObjects(this.interactiveMeshes, false);

    if (hits.length > 0) {
      const hitObj = hits[0].object;
      if (hitObj.userData.nodeId) {
        const nodeId = hitObj.userData.nodeId as NodeChapterId;
        this.callbacks.onNodeSelect(nodeId);
        return;
      }
      if (hitObj.userData.isCore) {
        // Tactile central sculpture resonance pulse + floor wave from origin!
        this.coreRig.triggerPulse();
        this.terrainRig.triggerShockwave(0, 0);
        this.horizonRig.triggerPulse();
        this.energyBoost = 1.1;
        this.callbacks.onCorePulse();
        return;
      }
    }

    // Clicking anywhere else on the 3D obsidian floor sends an interactive shockwave ripple!
    if (this.raycaster.ray.intersectPlane(_floorPlane, _floorHit)) {
      this.terrainRig.triggerShockwave(_floorHit.x, _floorHit.z);
      this.horizonRig.triggerPulse();
      this.energyBoost = Math.max(this.energyBoost, 0.5);
      this.callbacks.onFloorRipple();
    }
  };

  public setScrollTarget(progress: number): void {
    this.scrollTarget = THREE.MathUtils.clamp(progress, 0, 1);
    this.navMode = 'spline';
  }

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
    this.skyRig.applyFinish(finish);
    this.horizonRig.applyFinish(finish);
    this.terrainRig.applyFinish(finish);
    this.coreRig.applyFinish(finish);
    this.nodesRig.applyFinish(finish);
    this.terrainRig.triggerShockwave(0, 0);
    this.horizonRig.triggerPulse();
    this.energyBoost = 1.0;
  }

  public focusCameraPreset(presetId: CameraPresetId): void {
    const preset =
      CAMERA_PRESETS.find((p) => p.id === presetId) ?? CAMERA_PRESETS[0];
    this.activeNodeId = null;
    _camGoalPos.set(...preset.position);
    _camGoalTarget.set(...preset.target);
    this.navMode = 'preset';
    this.energyBoost = 0.7;
  }

  private sampleRimColorAtProgress(p: number): void {
    const totalSegs = JOURNEY_STOPS.length - 1;
    const scaled = THREE.MathUtils.clamp(p, 0, 1) * totalSegs;
    const idxA = Math.min(Math.floor(scaled), totalSegs - 1);
    const idxB = idxA + 1;
    const localT = scaled - idxA;
    _colorA.setHex(JOURNEY_STOPS[idxA].accentHex);
    _colorB.setHex(JOURNEY_STOPS[idxB].accentHex);
    _rimTargetColor.copy(_colorA).lerp(_colorB, localT);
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

      const prevScroll = this.scrollCurrent;
      this.scrollCurrent = THREE.MathUtils.damp(
        this.scrollCurrent,
        this.scrollTarget,
        this.reducedMotion ? 16 : 5.2,
        delta
      );

      const scrollVelocity = Math.min(
        1,
        (Math.abs(this.scrollCurrent - prevScroll) / Math.max(delta, 0.008)) * 1.4
      );
      this.energyBoost = Math.max(
        THREE.MathUtils.damp(this.energyBoost, 0, 2.5, delta),
        scrollVelocity * 0.95
      );

      const targetFov = this.reducedMotion ? 44 : 44 + scrollVelocity * 7.5;
      if (Math.abs(this.camera.fov - targetFov) > 0.02) {
        this.camera.fov = THREE.MathUtils.damp(
          this.camera.fov,
          targetFov,
          6,
          delta
        );
        this.camera.updateProjectionMatrix();
      }

      if (this.navMode === 'spline') {
        const u = THREE.MathUtils.clamp(this.scrollCurrent, 0, 1);
        this.cameraPosCurve.getPoint(u, _splinePos);
        this.cameraTargetCurve.getPoint(u, _splineTarget);

        if (!this.reducedMotion) {
          _splinePos.x += this.pointerX * 0.28;
          _splinePos.y += this.pointerY * 0.16;
        }

        const camLambda = this.reducedMotion ? 16 : 6.8;
        this.camera.position.x = THREE.MathUtils.damp(
          this.camera.position.x,
          _splinePos.x,
          camLambda,
          delta
        );
        this.camera.position.y = THREE.MathUtils.damp(
          this.camera.position.y,
          _splinePos.y,
          camLambda,
          delta
        );
        this.camera.position.z = THREE.MathUtils.damp(
          this.camera.position.z,
          _splinePos.z,
          camLambda,
          delta
        );

        this.controls.target.x = THREE.MathUtils.damp(
          this.controls.target.x,
          _splineTarget.x,
          camLambda,
          delta
        );
        this.controls.target.y = THREE.MathUtils.damp(
          this.controls.target.y,
          _splineTarget.y,
          camLambda,
          delta
        );
        this.controls.target.z = THREE.MathUtils.damp(
          this.controls.target.z,
          _splineTarget.z,
          camLambda,
          delta
        );

        this.sampleRimColorAtProgress(u);

        const targetChapter = getChapterAtProgress(this.scrollTarget);
        this.activeNodeId = targetChapter === 'overview' ? null : targetChapter;

        if (
          targetChapter !== this.lastReportedChapter ||
          Math.abs(this.scrollCurrent - prevScroll) > 0.0004
        ) {
          this.lastReportedChapter = targetChapter;
          this.callbacks.onScrollSync(u, targetChapter);
        }
      } else if (this.navMode === 'preset') {
        const lambda = this.reducedMotion ? 16 : 4.8;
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
          this.navMode = 'manual';
        }
      }

      const journeyBreath =
        Math.exp(-Math.pow((this.scrollCurrent - 0.43) / 0.14, 2)) * 0.22;
      const effectiveExploded = Math.min(
        1,
        Math.max(this.explodedTarget, journeyBreath)
      );

      this.rimLight.color.lerp(_rimTargetColor, 1 - Math.exp(-3.8 * delta));
      this.accentPointLight.intensity = 4.2 + this.energyBoost * 3.0;

      this.controls.update();

      // Update all living 3D world subsystems
      this.skyRig.update(
        elapsed,
        delta,
        this.pointerX,
        this.pointerY,
        scrollVelocity,
        this.reducedMotion
      );
      this.horizonRig.update(
        elapsed,
        delta,
        scrollVelocity,
        this.reducedMotion
      );
      this.terrainRig.update(
        elapsed,
        delta,
        scrollVelocity,
        this.reducedMotion
      );
      this.coreRig.update(
        elapsed,
        delta,
        effectiveExploded,
        this.pointerX,
        this.pointerY,
        this.energyBoost,
        this.reducedMotion
      );
      this.nodesRig.update(
        elapsed,
        delta,
        effectiveExploded,
        this.activeNodeId,
        this.hoveredNodeId,
        this.reducedMotion
      );

      this.renderer.render(this.scene, this.camera);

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
    el.removeEventListener('pointerleave', this.handlePointerLeave);
    el.removeEventListener('pointerdown', this.handlePointerDown);
    el.removeEventListener('pointerup', this.handlePointerUp);
    el.removeEventListener('webglcontextlost', this.handleContextLost);
    el.removeEventListener('webglcontextrestored', this.handleContextRestored);

    this.controls.dispose();
    this.skyRig.dispose();
    this.horizonRig.dispose();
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
