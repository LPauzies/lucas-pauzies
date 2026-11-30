import * as THREE from 'three';
import {
  FINISHES,
  getChapterAtProgress,
  type CameraPresetId,
  type ChapterId,
  type FinishConfig,
  type FinishId,
  type NodeChapterId,
} from '../data/portfolio';
import {
  createCinematicStage,
  getPresetScrollProgress,
  type CinematicStageRig,
  type ProjectedNodeLabel,
} from './cinematicStage';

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

export class PortfolioScene {
  private container: HTMLElement;
  private callbacks: SceneCallbacks;
  private isSoftwareGl: boolean;
  private reducedMotion: boolean;

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private clock: THREE.Clock;
  private stageRig: CinematicStageRig;

  private frameId = 0;
  private isDisposed = false;

  private scrollTarget = 0;
  private scrollCurrent = 0;
  private lastReportedChapter: ChapterId = 'overview';

  private magicIntensityTarget = 0.3;
  private zoomBiasTarget = 0;
  private zoomBiasCurrent = 0;

  private activeNodeId: NodeChapterId | null = null;
  private hoveredNodeId: NodeChapterId | null = null;

  private pointerX = 0;
  private pointerY = 0;
  private isDragging = false;
  private dragOffsetX = 0;
  private dragOffsetY = 0;
  private dragOriginX = 0;
  private dragOriginY = 0;
  private dragStartOffsetX = 0;
  private dragStartOffsetY = 0;
  private pointerDownPos = { x: 0, y: 0 };
  private lastLabelPushTime = 0;

  constructor(container: HTMLElement, callbacks: SceneCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.isSoftwareGl = detectSoftwareGl();
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const initialFinish = FINISHES[0];

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    this.renderer.setSize(width, height);
    this.renderer.domElement.style.cursor = 'grab';
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(initialFinish.backgroundHex);

    this.camera = new THREE.PerspectiveCamera(46, width / Math.max(1, height), 0.1, 40);
    this.camera.position.set(0, 0, 4.5);

    this.stageRig = createCinematicStage(
      initialFinish,
      this.renderer.capabilities.getMaxAnisotropy()
    );
    this.scene.add(this.stageRig.group);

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

  private handlePointerMove = (event: PointerEvent): void => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    this.pointerX = THREE.MathUtils.clamp(nx, -1, 1);
    this.pointerY = THREE.MathUtils.clamp(ny, -1, 1);

    if (this.isDragging) {
      const dx = (event.clientX - this.dragOriginX) / Math.max(1, rect.width);
      const dy = (event.clientY - this.dragOriginY) / Math.max(1, rect.height);
      this.dragOffsetX = THREE.MathUtils.clamp(this.dragStartOffsetX - dx * 2.2, -1, 1);
      this.dragOffsetY = THREE.MathUtils.clamp(this.dragStartOffsetY + dy * 2.2, -1, 1);
      this.callbacks.onUserInteract();
      return;
    }

    const aspect = rect.width / Math.max(1, rect.height);
    const nextHover = this.stageRig.isPointNearHotspot(
      this.pointerX,
      this.pointerY,
      this.scrollCurrent,
      aspect
    );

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
    this.dragOriginX = event.clientX;
    this.dragOriginY = event.clientY;
    this.dragStartOffsetX = this.dragOffsetX;
    this.dragStartOffsetY = this.dragOffsetY;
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
    const uvX = THREE.MathUtils.clamp(
      (event.clientX - rect.left) / Math.max(1, rect.width),
      0,
      1
    );
    const uvY = THREE.MathUtils.clamp(
      1 - (event.clientY - rect.top) / Math.max(1, rect.height),
      0,
      1
    );

    // Trigger liquid-gold arcane ripple at exact click location
    this.stageRig.triggerRipple(uvX, uvY);

    const aspect = rect.width / Math.max(1, rect.height);
    const hitNode = this.stageRig.isPointNearHotspot(
      uvX * 2 - 1,
      uvY * 2 - 1,
      this.scrollCurrent,
      aspect
    );

    if (hitNode) {
      if (hitNode === this.activeNodeId) {
        this.callbacks.onCorePulse();
      } else {
        this.callbacks.onNodeSelect(hitNode);
      }
      return;
    }

    this.callbacks.onFloorRipple();
  };

  public setScrollTarget(progress: number): void {
    this.scrollTarget = THREE.MathUtils.clamp(progress, 0, 1);
    this.zoomBiasTarget = 0;
  }

  public setExploded(value: number): void {
    this.magicIntensityTarget = THREE.MathUtils.clamp(value, 0, 1);
  }

  public setFinish(finishId: FinishId): void {
    const finish: FinishConfig =
      FINISHES.find((f) => f.id === finishId) ?? FINISHES[0];
    this.scene.background = new THREE.Color(finish.backgroundHex);
    this.stageRig.applyFinish(finish);
  }

  public focusCameraPreset(presetId: CameraPresetId): void {
    this.scrollTarget = getPresetScrollProgress(presetId);
    this.zoomBiasTarget = presetId === 'valley' ? -0.02 : presetId === 'citadel' ? 0.04 : 0;
    this.dragOffsetX = 0;
    this.dragOffsetY = 0;
    this.stageRig.triggerPulse();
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
        this.reducedMotion ? 16 : 4.6,
        delta
      );

      this.zoomBiasCurrent = THREE.MathUtils.damp(
        this.zoomBiasCurrent,
        this.zoomBiasTarget,
        4.2,
        delta
      );

      // Slowly relax drag look-around back toward natural center when released
      if (!this.isDragging) {
        this.dragOffsetX = THREE.MathUtils.damp(this.dragOffsetX, 0, 1.4, delta);
        this.dragOffsetY = THREE.MathUtils.damp(this.dragOffsetY, 0, 1.4, delta);
      }

      const targetChapter = getChapterAtProgress(this.scrollTarget);
      this.activeNodeId = targetChapter === 'overview' ? null : targetChapter;

      if (
        targetChapter !== this.lastReportedChapter ||
        Math.abs(this.scrollCurrent - prevScroll) > 0.0004
      ) {
        this.lastReportedChapter = targetChapter;
        this.callbacks.onScrollSync(this.scrollCurrent, targetChapter);
      }

      // Subtle true 3D camera shift for genuine foreground mist/god-ray/particle depth parallax
      if (!this.reducedMotion) {
        const camX = (this.pointerX * 0.28 + this.dragOffsetX * 0.48);
        const camY = (this.pointerY * 0.18 + this.dragOffsetY * 0.34);
        this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, camX, 5.2, delta);
        this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, camY, 5.2, delta);
        this.camera.lookAt(0, 0, -2.5);
      }

      const width = this.container.clientWidth || window.innerWidth;
      const height = this.container.clientHeight || window.innerHeight;
      const aspect = width / Math.max(1, height);

      this.stageRig.update({
        elapsed,
        delta,
        scrollProgress: this.scrollCurrent,
        pointerX: this.pointerX,
        pointerY: this.pointerY,
        dragX: this.dragOffsetX,
        dragY: this.dragOffsetY,
        zoomBias: this.zoomBiasCurrent,
        magicIntensity: this.magicIntensityTarget,
        viewportAspect: aspect,
        reducedMotion: this.reducedMotion,
      });

      this.renderer.render(this.scene, this.camera);

      const now = performance.now();
      if (now - this.lastLabelPushTime > 32) {
        this.lastLabelPushTime = now;
        const projected = this.stageRig.projectLabels(
          this.scrollCurrent,
          width,
          height,
          this.pointerX,
          this.pointerY,
          this.activeNodeId,
          this.hoveredNodeId
        );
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

    this.stageRig.dispose();
    this.renderer.dispose();

    if (el.parentElement === this.container) {
      this.container.removeChild(el);
    }
  }
}
