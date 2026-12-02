import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  FINISHES,
  JOURNEY_STOPS,
  PORTFOLIO_NODES,
  getChapterAtProgress,
  type CameraPresetId,
  type ChapterId,
  type FinishConfig,
  type FinishId,
  type NodeChapterId,
} from '../data/portfolio';
import { createFantasyPbrLibrary, type FantasyPbrLibrary } from './pbrAssets';
import { createValleyWorld, type ValleyWorldRig } from './valleyWorld';
import {
  createFantasyLandmarks,
  type FantasyLandmarksRig,
} from './fantasyLandmarks';
import {
  BRIDGE_HALF_SPAN,
  BRIDGE_Z,
  findSafeExploreSpawn,
  resolveWalkMovement,
  type WorldCollider,
} from './worldCollision';

export interface ProjectedNodeLabel {
  id: NodeChapterId;
  index: string;
  label: string;
  landmarkName: string;
  x: number;
  y: number;
  visible: boolean;
  isActive: boolean;
  isHovered: boolean;
}

export interface SceneCallbacks {
  onNodeHover: (id: NodeChapterId | null) => void;
  onNodeSelect: (id: NodeChapterId) => void;
  onCorePulse: () => void;
  onFloorRipple: () => void;
  onLabelsUpdate: (labels: ProjectedNodeLabel[]) => void;
  onScrollSync: (smoothedProgress: number, activeChapter: ChapterId) => void;
  onExploreProximityChange: (id: NodeChapterId | null) => void;
  onUserInteract: () => void;
  onContextLost: () => void;
  onContextRestored: () => void;
}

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

// Reusable math scratch vectors (zero GC allocations in animation loop)
const _camPos = new THREE.Vector3();
const _camTarget = new THREE.Vector3();
const _orbitOffset = new THREE.Vector3();
const _spherical = new THREE.Spherical();
const _projVec = new THREE.Vector3();
const _rayNdc = new THREE.Vector2();
const _lookDir = new THREE.Vector3();
const _exploreForward = new THREE.Vector3();

const PLAYER_RADIUS = 0.56;
const PLAYER_EYE_HEIGHT = 1.68;
const JUMP_VELOCITY = 6.8;
const GRAVITY = 19.5;

const LANDMARK_PROXIMITY_RADII: Record<NodeChapterId, { enter: number; exit: number }> = {
  me: { enter: 10.5, exit: 13.0 },
  experiences: { enter: 10.5, exit: 13.0 },
  skills: { enter: 11.5, exit: 14.0 },
  education: { enter: 13.5, exit: 16.0 },
  projects: { enter: 10.5, exit: 13.0 },
  languages: { enter: 18.5, exit: 21.0 },
  hobbies: { enter: 16.5, exit: 19.5 },
};

export class PortfolioScene {
  private container: HTMLElement;
  private callbacks: SceneCallbacks;
  private isSoftwareGl: boolean;
  private reducedMotion: boolean;

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private clock: THREE.Clock;
  private envRenderTarget: THREE.WebGLRenderTarget;

  private pbrLibrary: FantasyPbrLibrary;
  private valleyWorld: ValleyWorldRig;
  private landmarksRig: FantasyLandmarksRig;
  private allColliders: WorldCollider[] = [];

  private posCurve: THREE.CatmullRomCurve3;
  private lookCurve: THREE.CatmullRomCurve3;

  private fog: THREE.FogExp2;
  private keyLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private targetFogColor: THREE.Color;
  private targetKeyColor: THREE.Color;
  private targetHemiSky: THREE.Color;
  private targetHemiGround: THREE.Color;
  private targetKeyIntensity: number;
  private targetHemiIntensity: number;

  private landmarkRaycaster: THREE.Raycaster;
  private worldRaycaster: THREE.Raycaster;

  private frameId = 0;
  private isDisposed = false;

  private scrollTarget = 0;
  private scrollCurrent = 0;
  private lastReportedChapter: ChapterId = 'overview';

  private magicIntensityTarget = 0.3;
  private orbitRadiusBiasTarget = 0;
  private orbitRadiusBiasCurrent = 0;

  private activeNodeId: NodeChapterId | null = null;
  private hoveredNodeId: NodeChapterId | null = null;

  private pointerX = 0;
  private pointerY = 0;
  private isDragging = false;
  private orbitYawTarget = 0;
  private orbitPitchTarget = 0;
  private orbitYawCurrent = 0;
  private orbitPitchCurrent = 0;
  private dragStartX = 0;
  private dragStartY = 0;
  private dragStartYaw = 0;
  private dragStartPitch = 0;
  private pointerDownPos = { x: 0, y: 0 };
  private lastLabelPushTime = 0;
  private lastRaycastTime = 0;

  // First-person 3D Free-Roam Exploration state
  private exploreMode = false;
  private explorePos = new THREE.Vector3(0, 1.5, 4);
  private exploreFeetY = 1.5;
  private exploreVelY = 0;
  private isGrounded = true;
  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private landingDip = 0;
  private exploreEyeY = 2.8;
  private exploreYawTarget = 0;
  private explorePitchTarget = 0;
  private exploreYawCurrent = 0;
  private explorePitchCurrent = 0;
  private exploreVelX = 0;
  private exploreVelZ = 0;
  private walkBobPhase = 0;
  private exploreNearbyNodeId: NodeChapterId | null = null;
  private pressedKeys = new Set<string>();

  constructor(
    container: HTMLElement,
    callbacks: SceneCallbacks,
    initialFinishId?: FinishId
  ) {
    this.container = container;
    this.callbacks = callbacks;
    this.isSoftwareGl = detectSoftwareGl();
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const initialFinish =
      FINISHES.find((f) => f.id === initialFinishId) ?? FINISHES[0];

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    this.renderer.setSize(width, height);
    this.renderer.domElement.style.cursor = 'grab';
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(initialFinish.backgroundHex);
    this.fog = new THREE.FogExp2(initialFinish.fogHex, 0.0056);
    this.scene.fog = this.fog;

    // Studio IBL environment map kept subtle (0.42) so matte stone & foliage retain rich shadow depth
    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.envRenderTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    this.scene.environmentIntensity = 0.42;
    pmremGenerator.dispose();

    this.camera = new THREE.PerspectiveCamera(
      48,
      width / Math.max(1, height),
      0.2,
      360
    );
    this.camera.layers.enable(0);

    // Balanced 3-point Cinematic Fantasy lighting rig with genuine shadow contrast
    this.hemiLight = new THREE.HemisphereLight(
      initialFinish.hemiSkyHex,
      initialFinish.hemiGroundHex,
      initialFinish.hemiIntensity
    );
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(
      initialFinish.sunLightHex,
      initialFinish.sunIntensity
    );
    this.keyLight.position.set(-28, 30, -22);
    this.keyLight.castShadow = !this.isSoftwareGl;
    this.keyLight.shadow.mapSize.width = 2048;
    this.keyLight.shadow.mapSize.height = 2048;
    this.keyLight.shadow.camera.near = 2;
    this.keyLight.shadow.camera.far = 110;
    const d = 36;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.keyLight.shadow.bias = -0.0005;
    this.keyLight.shadow.normalBias = 0.03;
    this.scene.add(this.keyLight);
    this.scene.add(this.keyLight.target);

    this.rimLight = new THREE.DirectionalLight(0x88b4e4, 0.72);
    this.rimLight.position.set(24, 18, -60);
    this.scene.add(this.rimLight);

    this.targetFogColor = new THREE.Color(initialFinish.fogHex);
    this.targetKeyColor = new THREE.Color(initialFinish.sunLightHex);
    this.targetHemiSky = new THREE.Color(initialFinish.hemiSkyHex);
    this.targetHemiGround = new THREE.Color(initialFinish.hemiGroundHex);
    this.targetKeyIntensity = initialFinish.sunIntensity;
    this.targetHemiIntensity = initialFinish.hemiIntensity;

    // Load photorealistic PBR textures + Sobel normal/roughness maps and assemble true 3D valley + landmarks
    this.pbrLibrary = createFantasyPbrLibrary(
      this.renderer.capabilities.getMaxAnisotropy()
    );
    this.valleyWorld = createValleyWorld(this.pbrLibrary, initialFinish);
    this.landmarksRig = createFantasyLandmarks(this.pbrLibrary, initialFinish);
    this.allColliders = [
      ...this.valleyWorld.colliders,
      ...this.landmarksRig.colliders,
    ];
    this.scene.add(this.valleyWorld.group);
    this.scene.add(this.landmarksRig.group);

    // Build smooth 3D camera flight splines through all 8 Baldur's Gate chapter stops
    this.posCurve = new THREE.CatmullRomCurve3(
      this.landmarksRig.cameraKeyframes.map((k) => k.position.clone()),
      false,
      'centripetal',
      0.5
    );
    this.lookCurve = new THREE.CatmullRomCurve3(
      this.landmarksRig.cameraKeyframes.map((k) => k.lookAt.clone()),
      false,
      'centripetal',
      0.5
    );

    this.landmarkRaycaster = new THREE.Raycaster();
    this.landmarkRaycaster.layers.set(1);
    this.worldRaycaster = new THREE.Raycaster();

    // Place camera at initial overview position before first render
    this.camera.position.copy(this.landmarksRig.cameraKeyframes[0].position);
    this.camera.lookAt(this.landmarksRig.cameraKeyframes[0].lookAt);

    // Pre-position the 5 pooled landmark lights for frame 0 before shader compilation
    this.landmarksRig.update({
      elapsed: 0,
      delta: 0.016,
      cameraPos: this.camera.position,
      hoveredId: null,
      activeId: null,
      magicIntensity: this.magicIntensityTarget,
      reducedMotion: this.reducedMotion,
    });

    if (!this.isSoftwareGl) {
      if (typeof this.renderer.compileAsync === 'function') {
        void this.renderer.compileAsync(this.scene, this.camera);
      } else {
        this.renderer.compile(this.scene, this.camera);
      }
    }

    this.clock = new THREE.Clock();
    this.bindEvents();
    this.startLoop();
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('keydown', this.handleExploreKeyDown);
    window.addEventListener('keyup', this.handleExploreKeyUp);
    window.addEventListener('blur', this.handleWindowBlur);
    const el = this.renderer.domElement;
    el.addEventListener('pointermove', this.handlePointerMove);
    el.addEventListener('pointerleave', this.handlePointerLeave);
    el.addEventListener('pointerdown', this.handlePointerDown);
    window.addEventListener('pointerup', this.handlePointerUp);
    el.addEventListener('webglcontextlost', this.handleContextLost, false);
    el.addEventListener(
      'webglcontextrestored',
      this.handleContextRestored,
      false
    );
  }

  private handleExploreKeyDown = (event: KeyboardEvent): void => {
    if (!this.exploreMode) return;
    const tag = (event.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (event.code === 'Space') {
      event.preventDefault();
      if (!event.repeat) {
        this.jumpBufferTimer = 0.13;
      }
      return;
    }
    if (
      event.code === 'KeyW' ||
      event.code === 'KeyA' ||
      event.code === 'KeyS' ||
      event.code === 'KeyD' ||
      event.code === 'ArrowUp' ||
      event.code === 'ArrowDown' ||
      event.code === 'ArrowLeft' ||
      event.code === 'ArrowRight' ||
      event.code === 'ShiftLeft' ||
      event.code === 'ShiftRight'
    ) {
      this.pressedKeys.add(event.code);
      if (event.code.startsWith('Arrow')) {
        event.preventDefault();
      }
    }
  };

  private handleExploreKeyUp = (event: KeyboardEvent): void => {
    this.pressedKeys.delete(event.code);
  };

  private handleWindowBlur = (): void => {
    this.pressedKeys.clear();
    this.isDragging = false;
  };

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
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  private handlePointerLeave = (): void => {
    this.pointerX = 0;
    this.pointerY = 0;
    if (this.hoveredNodeId !== null) {
      this.hoveredNodeId = null;
      this.callbacks.onNodeHover(null);
    }
  };

  private raycastLandmark(ndcX: number, ndcY: number): NodeChapterId | null {
    _rayNdc.set(ndcX, ndcY);
    this.landmarkRaycaster.setFromCamera(_rayNdc, this.camera);
    const hits = this.landmarkRaycaster.intersectObjects(
      this.landmarksRig.hitProxies,
      false
    );
    if (hits.length > 0) {
      return (hits[0].object.userData.nodeId as NodeChapterId) ?? null;
    }
    return null;
  }

  private handlePointerMove = (event: PointerEvent): void => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    this.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
    this.pointerY = THREE.MathUtils.clamp(ny, -1, 1);

    if (this.isDragging) {
      const dx = (event.clientX - this.dragStartX) / Math.max(1, rect.width);
      const dy = (event.clientY - this.dragStartY) / Math.max(1, rect.height);
      if (this.exploreMode) {
        // Smooth 360° first-person free-roam look
        this.exploreYawTarget = this.dragStartYaw - dx * 3.1;
        this.explorePitchTarget = THREE.MathUtils.clamp(
          this.dragStartPitch - dy * 2.1,
          -1.08,
          1.08
        );
      } else {
        // True 3D spherical camera orbit around the current landmark!
        this.orbitYawTarget = THREE.MathUtils.clamp(
          this.dragStartYaw - dx * 2.2,
          -1.05,
          1.05
        );
        this.orbitPitchTarget = THREE.MathUtils.clamp(
          this.dragStartPitch + dy * 0.95,
          -0.28,
          0.48
        );
      }
      this.callbacks.onUserInteract();
      return;
    }

    const now = performance.now();
    if (now - this.lastRaycastTime < 36) return;
    this.lastRaycastTime = now;

    const nextHover = this.raycastLandmark(this.pointerX, this.pointerY);
    if (nextHover !== this.hoveredNodeId) {
      this.hoveredNodeId = nextHover;
      this.renderer.domElement.style.cursor = nextHover ? 'pointer' : 'grab';
      this.callbacks.onNodeHover(nextHover);
    }
  };

  private handlePointerDown = (event: PointerEvent): void => {
    this.pointerDownPos.x = event.clientX;
    this.pointerDownPos.y = event.clientY;
    this.isDragging = true;
    this.dragStartX = event.clientX;
    this.dragStartY = event.clientY;
    this.dragStartYaw = this.exploreMode ? this.exploreYawTarget : this.orbitYawTarget;
    this.dragStartPitch = this.exploreMode ? this.explorePitchTarget : this.orbitPitchTarget;
    this.renderer.domElement.style.cursor = 'grabbing';
  };

  private handlePointerUp = (event: PointerEvent): void => {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.renderer.domElement.style.cursor = this.hoveredNodeId
      ? 'pointer'
      : 'grab';

    const dist = Math.hypot(
      event.clientX - this.pointerDownPos.x,
      event.clientY - this.pointerDownPos.y
    );
    if (dist > 7) return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndcX = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ndcY = -((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;

    // 1. Check 3D monument click
    const hitNode = this.raycastLandmark(ndcX, ndcY);
    if (hitNode) {
      this.landmarksRig.triggerPulse();
      if (hitNode === this.activeNodeId) {
        this.callbacks.onCorePulse();
      } else {
        this.callbacks.onNodeSelect(hitNode);
      }
      return;
    }

    // 2. Check 3D river / valley click to launch a real 3D golden water shockwave ripple!
    _rayNdc.set(ndcX, ndcY);
    this.worldRaycaster.setFromCamera(_rayNdc, this.camera);
    const waterHits = this.worldRaycaster.intersectObjects(
      [this.valleyWorld.riverMesh, this.valleyWorld.terrainMesh],
      false
    );
    if (waterHits.length > 0) {
      this.valleyWorld.triggerWaterRipple(waterHits[0].point);
      this.landmarksRig.triggerPulse();
    }
    this.callbacks.onFloorRipple();
  };

  public setScrollTarget(progress: number): void {
    this.scrollTarget = THREE.MathUtils.clamp(progress, 0, 1);
    this.orbitRadiusBiasTarget = 0;
  }

  public setExploded(value: number): void {
    this.magicIntensityTarget = THREE.MathUtils.clamp(value, 0, 1);
  }

  public setFinish(finishId: FinishId): void {
    const finish: FinishConfig =
      FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];
    this.targetFogColor.setHex(finish.fogHex);
    this.targetKeyColor.setHex(finish.sunLightHex);
    this.targetHemiSky.setHex(finish.hemiSkyHex);
    this.targetHemiGround.setHex(finish.hemiGroundHex);
    this.targetKeyIntensity = finish.sunIntensity;
    this.targetHemiIntensity = finish.hemiIntensity;
    this.valleyWorld.applyFinish(finish);
    this.landmarksRig.applyFinish(finish);
    this.landmarksRig.triggerPulse();
  }

  public setExploreMode(enabled: boolean): void {
    if (this.exploreMode === enabled) return;
    this.exploreMode = enabled;
    this.pressedKeys.clear();
    this.isDragging = false;
    this.exploreVelX = 0;
    this.exploreVelZ = 0;
    this.exploreVelY = 0;
    this.isGrounded = true;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.landingDip = 0;

    if (enabled) {
      // Release focus from any HUD button so Space jumps instead of re-clicking a button
      if (
        document.activeElement instanceof HTMLElement &&
        document.activeElement.tagName !== 'INPUT' &&
        document.activeElement.tagName !== 'TEXTAREA'
      ) {
        document.activeElement.blur();
      }
      this.camera.getWorldDirection(_lookDir);
      const yaw = Math.atan2(-_lookDir.x, -_lookDir.z);
      const pitch = THREE.MathUtils.clamp(
        Math.asin(THREE.MathUtils.clamp(_lookDir.y, -0.95, 0.95)) * 0.65,
        -0.55,
        0.55
      );
      const spawn = findSafeExploreSpawn(
        this.camera.position.x,
        this.camera.position.z,
        this.camera.position.x + _lookDir.x * 8,
        PLAYER_RADIUS,
        this.allColliders
      );
      this.explorePos.set(spawn.x, spawn.y, spawn.z);
      this.exploreFeetY = spawn.y;
      this.exploreEyeY = spawn.y + PLAYER_EYE_HEIGHT;
      this.exploreYawTarget = yaw;
      this.exploreYawCurrent = yaw;
      this.explorePitchTarget = pitch;
      this.explorePitchCurrent = pitch;
      this.camera.rotation.order = 'YXZ';
      this.exploreNearbyNodeId = null;
      this.updateExploreProximity();
      this.landmarksRig.triggerPulse();
    } else {
      if (this.exploreNearbyNodeId !== null) {
        this.exploreNearbyNodeId = null;
        this.callbacks.onExploreProximityChange(null);
      }
      this.orbitYawTarget = 0;
      this.orbitPitchTarget = 0;
      this.orbitYawCurrent = 0;
      this.orbitPitchCurrent = 0;
    }
  }

  private updateExploreProximity(): void {
    const px = this.explorePos.x;
    const pz = this.explorePos.z;
    let bestId: NodeChapterId | null = null;
    let bestScore = Infinity;

    for (const lm of this.landmarksRig.landmarks) {
      const radii = LANDMARK_PROXIMITY_RADII[lm.id];
      const isCurrent = lm.id === this.exploreNearbyNodeId;

      if (lm.id === 'languages') {
        // Bridge is 35m wide along X: trigger as soon as player steps onto or approaches the span
        const dx = Math.abs(px - lm.anchorWorld.x);
        const dz = Math.abs(pz - BRIDGE_Z);
        const maxDx = isCurrent ? BRIDGE_HALF_SPAN + 3.5 : BRIDGE_HALF_SPAN + 1.2;
        const maxDz = isCurrent ? 7.8 : 5.4;
        if (dx <= maxDx && dz <= maxDz) {
          const score = Math.hypot(Math.max(0, dx - BRIDGE_HALF_SPAN), dz);
          if (score < bestScore) {
            bestScore = score;
            bestId = lm.id;
          }
        }
        continue;
      }

      const dist = Math.hypot(px - lm.anchorWorld.x, pz - lm.anchorWorld.z);
      const threshold = isCurrent ? radii.exit : radii.enter;
      if (dist <= threshold && dist < bestScore) {
        bestScore = dist;
        bestId = lm.id;
      }
    }

    if (bestId !== this.exploreNearbyNodeId) {
      this.exploreNearbyNodeId = bestId;
      this.activeNodeId = bestId;
      this.callbacks.onExploreProximityChange(bestId);
    }
  }

  public focusCameraPreset(presetId: CameraPresetId): void {
    if (presetId === 'camp') {
      this.scrollTarget = JOURNEY_STOPS[0].progress;
      this.orbitRadiusBiasTarget = 0;
    } else if (presetId === 'valley') {
      this.scrollTarget = JOURNEY_STOPS[4].progress;
      this.orbitRadiusBiasTarget = 3.5;
    } else {
      this.scrollTarget = JOURNEY_STOPS[JOURNEY_STOPS.length - 1].progress;
      this.orbitRadiusBiasTarget = -1.5;
    }
    this.orbitYawTarget = 0;
    this.orbitPitchTarget = 0;
    this.landmarksRig.triggerPulse();
  }

  private projectLandmarkLabels(width: number, height: number): ProjectedNodeLabel[] {
    const camPos = this.camera.position;
    return PORTFOLIO_NODES.map((cfg) => {
      const rec = this.landmarksRig.landmarks.find((l) => l.id === cfg.id);
      if (!rec) {
        return {
          id: cfg.id,
          index: cfg.index,
          label: cfg.shortLabel,
          landmarkName: cfg.landmarkName,
          x: -500,
          y: -500,
          visible: false,
          isActive: false,
          isHovered: false,
        };
      }

      const dist = camPos.distanceTo(rec.anchorWorld);
      _projVec.copy(rec.labelWorld).project(this.camera);

      const inFront = _projVec.z > -1 && _projVec.z < 1;
      const sx = (_projVec.x * 0.5 + 0.5) * width;
      const sy = (-_projVec.y * 0.5 + 0.5) * height;
      const inBounds =
        sx > 48 && sx < width - 48 && sy > 76 && sy < height - 110;

      // Show callout cleanly for nearby landmarks in front of the 3D camera
      const visible = inFront && inBounds && dist < 44;

      return {
        id: cfg.id,
        index: cfg.index,
        label: cfg.shortLabel,
        landmarkName: cfg.landmarkName,
        x: sx,
        y: sy,
        visible,
        isActive: cfg.id === this.activeNodeId,
        isHovered: cfg.id === this.hoveredNodeId,
      };
    });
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

      if (this.exploreMode) {
        // First-Person Free-Roam Walking with ZQSD / WASD / Arrows + Solid World Collision
        this.exploreYawCurrent = THREE.MathUtils.damp(
          this.exploreYawCurrent,
          this.exploreYawTarget,
          12.0,
          delta
        );
        this.explorePitchCurrent = THREE.MathUtils.damp(
          this.explorePitchCurrent,
          this.explorePitchTarget,
          12.0,
          delta
        );

        const moveForward =
          (this.pressedKeys.has('KeyW') || this.pressedKeys.has('ArrowUp') ? 1 : 0) -
          (this.pressedKeys.has('KeyS') || this.pressedKeys.has('ArrowDown') ? 1 : 0);
        const moveStrafe =
          (this.pressedKeys.has('KeyD') || this.pressedKeys.has('ArrowRight') ? 1 : 0) -
          (this.pressedKeys.has('KeyA') || this.pressedKeys.has('ArrowLeft') ? 1 : 0);

        const sprinting =
          this.pressedKeys.has('ShiftLeft') || this.pressedKeys.has('ShiftRight');
        const speed = sprinting ? 9.6 : 5.4;

        let wishX = 0;
        let wishZ = 0;
        if (moveForward !== 0 || moveStrafe !== 0) {
          const fwdX = -Math.sin(this.exploreYawCurrent);
          const fwdZ = -Math.cos(this.exploreYawCurrent);
          const rightX = Math.cos(this.exploreYawCurrent);
          const rightZ = -Math.sin(this.exploreYawCurrent);

          wishX = fwdX * moveForward + rightX * moveStrafe;
          wishZ = fwdZ * moveForward + rightZ * moveStrafe;
          const len = Math.hypot(wishX, wishZ) || 1;
          wishX = (wishX / len) * speed;
          wishZ = (wishZ / len) * speed;
        }

        const accel = this.isGrounded
          ? moveForward !== 0 || moveStrafe !== 0
            ? 11.0
            : 13.0
          : moveForward !== 0 || moveStrafe !== 0
            ? 5.8
            : 2.2;
        this.exploreVelX = THREE.MathUtils.damp(this.exploreVelX, wishX, accel, delta);
        this.exploreVelZ = THREE.MathUtils.damp(this.exploreVelZ, wishZ, accel, delta);

        const nextX = this.explorePos.x + this.exploreVelX * delta;
        const nextZ = this.explorePos.z + this.exploreVelZ * delta;
        const resolved = resolveWalkMovement(
          this.explorePos.x,
          this.explorePos.z,
          nextX,
          nextZ,
          PLAYER_RADIUS,
          this.allColliders,
          this.exploreFeetY
        );
        const actualMoveSpeed =
          Math.hypot(resolved.x - this.explorePos.x, resolved.z - this.explorePos.z) /
          Math.max(0.001, delta);

        // Coyote time & buffered jump trigger (responsive Space jump)
        if (this.isGrounded) {
          this.coyoteTimer = 0.12;
        } else {
          this.coyoteTimer = Math.max(0, this.coyoteTimer - delta);
        }
        if (this.jumpBufferTimer > 0) {
          this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - delta);
        }
        if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
          this.exploreVelY = JUMP_VELOCITY;
          this.isGrounded = false;
          this.coyoteTimer = 0;
          this.jumpBufferTimer = 0;
        }

        // Vertical jump & gravity integration with smooth slope / bridge / stair tracking
        if (!this.isGrounded) {
          this.exploreVelY -= GRAVITY * delta;
          this.exploreFeetY += this.exploreVelY * delta;
          if (this.exploreFeetY <= resolved.y) {
            const impact = Math.abs(this.exploreVelY);
            this.exploreFeetY = resolved.y;
            this.exploreVelY = 0;
            this.isGrounded = true;
            if (!this.reducedMotion && impact > 2.4) {
              this.landingDip = -Math.min(0.15, impact * 0.017);
            }
          }
        } else if (this.exploreFeetY > resolved.y + 0.45) {
          // Stepped off a raised edge (e.g. Citadel terrace): fall naturally under gravity
          this.isGrounded = false;
          this.exploreVelY = 0;
        } else {
          this.exploreFeetY = THREE.MathUtils.damp(this.exploreFeetY, resolved.y, 16.0, delta);
          this.exploreVelY = 0;
        }

        this.explorePos.set(resolved.x, this.exploreFeetY, resolved.z);
        this.updateExploreProximity();
        this.landingDip = THREE.MathUtils.damp(this.landingDip, 0, 12.0, delta);
        this.exploreEyeY = this.exploreFeetY + PLAYER_EYE_HEIGHT + this.landingDip;

        let bobOffset = 0;
        if (!this.reducedMotion && this.isGrounded && actualMoveSpeed > 0.35) {
          this.walkBobPhase += delta * (sprinting ? 12.5 : 8.8);
          bobOffset = Math.sin(this.walkBobPhase) * Math.min(0.06, actualMoveSpeed * 0.009);
        }

        this.camera.position.set(
          this.explorePos.x,
          this.exploreEyeY + bobOffset,
          this.explorePos.z
        );
        this.camera.rotation.order = 'YXZ';
        this.camera.rotation.set(
          this.explorePitchCurrent,
          this.exploreYawCurrent,
          0
        );

        // Keep shadow frustum smoothly following the walking explorer
        _exploreForward.set(
          -Math.sin(this.exploreYawCurrent) * 8,
          0,
          -Math.cos(this.exploreYawCurrent) * 8
        );
        _camTarget.copy(this.explorePos).add(_exploreForward);
        this.keyLight.position.set(
          _camTarget.x - 24,
          _camTarget.y + 32,
          _camTarget.z - 18
        );
        this.keyLight.target.position.copy(_camTarget);
      } else {
        const prevScroll = this.scrollCurrent;
        this.scrollCurrent = THREE.MathUtils.damp(
          this.scrollCurrent,
          this.scrollTarget,
          this.reducedMotion ? 16 : 4.2,
          delta
        );

        this.orbitRadiusBiasCurrent = THREE.MathUtils.damp(
          this.orbitRadiusBiasCurrent,
          this.orbitRadiusBiasTarget,
          4.0,
          delta
        );

        // Slowly relax manual 3D orbit back toward scenic composition only slightly when idle
        if (!this.isDragging) {
          this.orbitYawTarget = THREE.MathUtils.damp(this.orbitYawTarget, 0, 0.35, delta);
          this.orbitPitchTarget = THREE.MathUtils.damp(this.orbitPitchTarget, 0, 0.35, delta);
        }
        this.orbitYawCurrent = THREE.MathUtils.damp(this.orbitYawCurrent, this.orbitYawTarget, 6.0, delta);
        this.orbitPitchCurrent = THREE.MathUtils.damp(this.orbitPitchCurrent, this.orbitPitchTarget, 6.0, delta);

        const targetChapter = getChapterAtProgress(this.scrollTarget);
        this.activeNodeId = targetChapter === 'overview' ? null : targetChapter;

        if (
          targetChapter !== this.lastReportedChapter ||
          Math.abs(this.scrollCurrent - prevScroll) > 0.0004
        ) {
          this.lastReportedChapter = targetChapter;
          this.callbacks.onScrollSync(this.scrollCurrent, targetChapter);
        }

        // Smoothly sample real 3D camera flight spline + apply spherical 3D orbit-drag & gentle hover parallax!
        const u = THREE.MathUtils.clamp(this.scrollCurrent, 0, 1);
        this.posCurve.getPoint(u, _camPos);
        this.lookCurve.getPoint(u, _camTarget);

        _orbitOffset.copy(_camPos).sub(_camTarget);
        _spherical.setFromVector3(_orbitOffset);
        _spherical.radius = Math.max(5.5, _spherical.radius + this.orbitRadiusBiasCurrent);
        _spherical.theta += this.orbitYawCurrent + (this.reducedMotion ? 0 : -this.pointerX * 0.08);
        _spherical.phi = THREE.MathUtils.clamp(
          _spherical.phi - this.orbitPitchCurrent + (this.reducedMotion ? 0 : this.pointerY * 0.045),
          0.48,
          1.48
        );
        _orbitOffset.setFromSpherical(_spherical);

        this.camera.position.copy(_camTarget).add(_orbitOffset);
        // Gentle living breathing float on camera
        if (!this.reducedMotion) {
          this.camera.position.y += Math.sin(elapsed * 0.75) * 0.09;
        }
        this.camera.lookAt(_camTarget);

        // Keep directional key light shadow frustum centered around active valley camera
        this.keyLight.position.set(
          _camTarget.x - 24,
          _camTarget.y + 32,
          _camTarget.z - 18
        );
        this.keyLight.target.position.copy(_camTarget);
      }

      // Smoothly transition seasonal atmosphere fog & cinematic lighting rig
      const atmLerp = 1 - Math.exp(-3.2 * delta);
      this.fog.color.lerp(this.targetFogColor, atmLerp);
      if (this.scene.background instanceof THREE.Color) {
        this.scene.background.lerp(this.targetFogColor, atmLerp);
      }
      this.keyLight.color.lerp(this.targetKeyColor, atmLerp);
      this.keyLight.intensity = THREE.MathUtils.lerp(
        this.keyLight.intensity,
        this.targetKeyIntensity,
        atmLerp
      );
      this.hemiLight.color.lerp(this.targetHemiSky, atmLerp);
      this.hemiLight.groundColor.lerp(this.targetHemiGround, atmLerp);
      this.hemiLight.intensity = THREE.MathUtils.lerp(
        this.hemiLight.intensity,
        this.targetHemiIntensity,
        atmLerp
      );

      // Update living 3D valley world + all 7 animated landmarks
      this.valleyWorld.update({
        elapsed,
        delta,
        cameraPos: this.camera.position,
        magicIntensity: this.magicIntensityTarget,
        reducedMotion: this.reducedMotion,
      });

      this.landmarksRig.update({
        elapsed,
        delta,
        cameraPos: this.camera.position,
        hoveredId: this.hoveredNodeId,
        activeId: this.activeNodeId,
        magicIntensity: this.magicIntensityTarget,
        reducedMotion: this.reducedMotion,
      });

      this.renderer.render(this.scene, this.camera);

      const now = performance.now();
      if (now - this.lastLabelPushTime > 32) {
        this.lastLabelPushTime = now;
        const width = this.container.clientWidth || window.innerWidth;
        const height = this.container.clientHeight || window.innerHeight;
        const projected = this.projectLandmarkLabels(width, height);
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
    window.removeEventListener('keydown', this.handleExploreKeyDown);
    window.removeEventListener('keyup', this.handleExploreKeyUp);
    window.removeEventListener('blur', this.handleWindowBlur);
    const el = this.renderer.domElement;
    el.removeEventListener('pointermove', this.handlePointerMove);
    el.removeEventListener('pointerleave', this.handlePointerLeave);
    el.removeEventListener('pointerdown', this.handlePointerDown);
    window.removeEventListener('pointerup', this.handlePointerUp);
    el.removeEventListener('webglcontextlost', this.handleContextLost);
    el.removeEventListener('webglcontextrestored', this.handleContextRestored);

    this.landmarksRig.dispose();
    this.valleyWorld.dispose();
    this.pbrLibrary.dispose();
    this.envRenderTarget.dispose();
    this.renderer.dispose();

    if (el.parentElement === this.container) {
      this.container.removeChild(el);
    }
  }
}
