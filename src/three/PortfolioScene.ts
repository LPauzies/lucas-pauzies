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

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.clock = new THREE.Clock();
    this.bindEvents();
    this.startLoop();
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize);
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
    this.dragStartYaw = this.orbitYawTarget;
    this.dragStartPitch = this.orbitPitchTarget;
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

  public focusCameraPreset(presetId: CameraPresetId): void {
    if (presetId === 'camp') {
      this.scrollTarget = JOURNEY_STOPS[0].progress;
      this.orbitRadiusBiasTarget = 0;
    } else if (presetId === 'valley') {
      this.scrollTarget = JOURNEY_STOPS[4].progress;
      this.orbitRadiusBiasTarget = 3.5;
    } else {
      this.scrollTarget = JOURNEY_STOPS[7].progress;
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
