import * as THREE from 'three';
import {
  JOURNEY_STOPS,
  PORTFOLIO_NODES,
  type ChapterId,
  type FinishConfig,
  type NodeChapterId,
} from '../data/portfolio';

import riverCampUrl from '../assets/images/bg3_river_camp_1796055577622.jpg';
import runePortalUrl from '../assets/images/bg3_rune_portal_1796055578639.jpg';
import adamantineForgeUrl from '../assets/images/bg3_adamantine_forge_1796055580297.jpg';
import emeraldGroveUrl from '../assets/images/bg3_emerald_grove_1796055596283.jpg';
import astralPrismUrl from '../assets/images/bg3_astral_prism_1796055582585.jpg';
import lanternBridgeUrl from '../assets/images/bg3_lantern_bridge_1796055584126.jpg';
import citadelOverlookUrl from '../assets/images/bg3_citadel_overlook_1796055584159.jpg';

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

export interface CinematicStageRig {
  group: THREE.Group;
  update: (params: {
    elapsed: number;
    delta: number;
    scrollProgress: number;
    pointerX: number;
    pointerY: number;
    dragX: number;
    dragY: number;
    zoomBias: number;
    magicIntensity: number;
    viewportAspect: number;
    reducedMotion: boolean;
  }) => void;
  applyFinish: (finish: FinishConfig) => void;
  triggerRipple: (uvX: number, uvY: number) => void;
  triggerPulse: () => void;
  isPointNearHotspot: (
    ndcX: number,
    ndcY: number,
    scrollProgress: number,
    viewportAspect: number
  ) => NodeChapterId | null;
  projectLabels: (
    scrollProgress: number,
    width: number,
    height: number,
    pointerX: number,
    pointerY: number,
    activeId: NodeChapterId | null,
    hoveredId: NodeChapterId | null
  ) => ProjectedNodeLabel[];
  dispose: () => void;
}

interface StageStopVisual {
  id: ChapterId;
  nodeId: NodeChapterId;
  texIndex: number;
  baseZoom: number;
  panOffset: [number, number];
  /** [xMin, yMin, xMax, yMax] in image UV space (0,0 = bottom-left) for animated water/lava ripples */
  waterRect: [number, number, number, number];
  waterStrength: number;
  /** [xMin, yMin, xMax, yMax] in image UV space for organic wind-swaying tree canopies & ferns */
  windRect: [number, number, number, number];
  windStrength: number;
  /** Whether river wildlife (swans, wading stag, wake ripples) should cross this scene's river */
  riverCrossY: number;
  riverCrossXMin: number;
  riverCrossXMax: number;
  hasRiverWildlife: boolean;
  /** [u, v] focal light source for flickering campfire, lanterns, portal, or Astral Prism */
  glowSpot: [number, number];
  glowRadius: number;
  glowColor: number;
  /** 0 = rising fire embers, 1 = swirling arcane stardust, 2 = fluttering golden autumn leaves, 3 = dusk fireflies */
  fxMode: number;
  /** [u, v] interactive focal landmark callout position in image UV space */
  hotspotUv: [number, number];
  particleColorA: number;
  particleColorB: number;
}

const IMAGE_URLS = [
  riverCampUrl,
  runePortalUrl,
  adamantineForgeUrl,
  emeraldGroveUrl,
  astralPrismUrl,
  lanternBridgeUrl,
  citadelOverlookUrl,
];

const STAGE_STOPS: StageStopVisual[] = [
  {
    // 00: Overview — Wide River Camp Vista
    id: 'overview',
    nodeId: 'me',
    texIndex: 0,
    baseZoom: 1.05,
    panOffset: [0.0, 0.0],
    waterRect: [0.0, 0.16, 0.48, 0.52],
    waterStrength: 0.85,
    windRect: [0.0, 0.46, 1.0, 1.0],
    windStrength: 1.0,
    riverCrossY: -0.58,
    riverCrossXMin: -4.2,
    riverCrossXMax: -0.3,
    hasRiverWildlife: true,
    glowSpot: [0.43, 0.27],
    glowRadius: 0.27,
    glowColor: 0xff9a38,
    fxMode: 0,
    hotspotUv: [0.36, 0.4],
    particleColorA: 0xffb347,
    particleColorB: 0xff5a1a,
  },
  {
    // 01: Profile — Closer Dolly-In to Campfire, Greatsword & Pavilion
    id: 'me',
    nodeId: 'me',
    texIndex: 0,
    baseZoom: 1.18,
    panOffset: [-0.04, -0.05],
    waterRect: [0.0, 0.16, 0.48, 0.52],
    waterStrength: 0.88,
    windRect: [0.0, 0.46, 1.0, 1.0],
    windStrength: 1.05,
    riverCrossY: -0.45,
    riverCrossXMin: -4.0,
    riverCrossXMax: -0.4,
    hasRiverWildlife: true,
    glowSpot: [0.43, 0.27],
    glowRadius: 0.3,
    glowColor: 0xffa642,
    fxMode: 0,
    hotspotUv: [0.35, 0.42],
    particleColorA: 0xffbe55,
    particleColorB: 0xff5e1c,
  },
  {
    // 02: Experiences — Ancient Rune Portal
    id: 'experiences',
    nodeId: 'experiences',
    texIndex: 1,
    baseZoom: 1.07,
    panOffset: [0.0, 0.0],
    waterRect: [0.56, 0.0, 1.0, 0.48],
    waterStrength: 0.92,
    windRect: [0.0, 0.35, 1.0, 1.0],
    windStrength: 0.95,
    riverCrossY: -0.82,
    riverCrossXMin: 0.8,
    riverCrossXMax: 4.1,
    hasRiverWildlife: true,
    glowSpot: [0.3, 0.52],
    glowRadius: 0.28,
    glowColor: 0x5ad4ff,
    fxMode: 1,
    hotspotUv: [0.3, 0.56],
    particleColorA: 0x70deff,
    particleColorB: 0xe6c878,
  },
  {
    // 03: Skills — Adamantine Forge
    id: 'skills',
    nodeId: 'skills',
    texIndex: 2,
    baseZoom: 1.07,
    panOffset: [0.0, 0.0],
    waterRect: [0.36, 0.04, 0.82, 0.4],
    waterStrength: 0.62,
    windRect: [0.68, 0.2, 0.95, 0.8],
    windStrength: 0.22,
    riverCrossY: -1.1,
    riverCrossXMin: 1.2,
    riverCrossXMax: 3.4,
    hasRiverWildlife: false,
    glowSpot: [0.31, 0.44],
    glowRadius: 0.34,
    glowColor: 0xff7b24,
    fxMode: 0,
    hotspotUv: [0.31, 0.56],
    particleColorA: 0xffa038,
    particleColorB: 0xff420a,
  },
  {
    // 04: Education — Emerald Grove
    id: 'education',
    nodeId: 'education',
    texIndex: 3,
    baseZoom: 1.07,
    panOffset: [0.0, 0.0],
    waterRect: [0.48, 0.0, 0.84, 0.44],
    waterStrength: 0.88,
    windRect: [0.0, 0.38, 1.0, 1.0],
    windStrength: 1.25,
    riverCrossY: -1.15,
    riverCrossXMin: 0.3,
    riverCrossXMax: 3.1,
    hasRiverWildlife: true,
    glowSpot: [0.56, 0.7],
    glowRadius: 0.38,
    glowColor: 0xffd978,
    fxMode: 2,
    hotspotUv: [0.36, 0.54],
    particleColorA: 0xf2c252,
    particleColorB: 0x5ce09e,
  },
  {
    // 05: Certifications — Astral Prism Sanctuary
    id: 'certifications',
    nodeId: 'certifications',
    texIndex: 4,
    baseZoom: 1.07,
    panOffset: [0.0, 0.0],
    waterRect: [0.38, 0.22, 0.62, 0.56],
    waterStrength: 0.56,
    windRect: [0.34, 0.38, 0.7, 0.85],
    windStrength: 0.35,
    riverCrossY: -0.6,
    riverCrossXMin: -0.5,
    riverCrossXMax: 1.2,
    hasRiverWildlife: false,
    glowSpot: [0.28, 0.58],
    glowRadius: 0.32,
    glowColor: 0xffd470,
    fxMode: 1,
    hotspotUv: [0.28, 0.6],
    particleColorA: 0xffe08a,
    particleColorB: 0x8acbff,
  },
  {
    // 06: Languages — Lantern Bridge
    id: 'languages',
    nodeId: 'languages',
    texIndex: 5,
    baseZoom: 1.07,
    panOffset: [0.0, 0.0],
    waterRect: [0.0, 0.0, 1.0, 0.46],
    waterStrength: 1.0,
    windRect: [0.0, 0.34, 1.0, 1.0],
    windStrength: 1.05,
    riverCrossY: -1.05,
    riverCrossXMin: -3.2,
    riverCrossXMax: 3.4,
    hasRiverWildlife: true,
    glowSpot: [0.44, 0.68],
    glowRadius: 0.34,
    glowColor: 0xffaa44,
    fxMode: 3,
    hotspotUv: [0.35, 0.58],
    particleColorA: 0xffcc6b,
    particleColorB: 0xff8b36,
  },
  {
    // 07: Hobbies — High Citadel Overlook
    id: 'hobbies',
    nodeId: 'hobbies',
    texIndex: 6,
    baseZoom: 1.07,
    panOffset: [0.0, 0.0],
    waterRect: [0.64, 0.0, 0.96, 0.42],
    waterStrength: 0.72,
    windRect: [0.55, 0.25, 1.0, 0.95],
    windStrength: 0.65,
    riverCrossY: -1.1,
    riverCrossXMin: 1.5,
    riverCrossXMax: 3.6,
    hasRiverWildlife: false,
    glowSpot: [0.3, 0.66],
    glowRadius: 0.34,
    glowColor: 0xffbe5c,
    fxMode: 0,
    hotspotUv: [0.3, 0.65],
    particleColorA: 0xffcc70,
    particleColorB: 0xf07a32,
  },
];

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Generates a richly detailed, real painted lobed oak leaf texture with stem,
 * midrib, lateral veins, and autumn gold-amber-copper shading (NOT a flat dot!).
 */
function createRealOakLeafTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  ctx.save();
  ctx.translate(size / 2, size / 2);

  // Rich sunlit autumn oak leaf gradient
  const grad = ctx.createLinearGradient(0, -108, 0, 108);
  grad.addColorStop(0, '#f2c85b');
  grad.addColorStop(0.45, '#d98a30');
  grad.addColorStop(0.82, '#a64d1c');
  grad.addColorStop(1, '#6e2d11');

  ctx.fillStyle = grad;
  ctx.beginPath();
  // Authentic multi-lobed oak leaf silhouette
  ctx.moveTo(0, 108);
  ctx.bezierCurveTo(-18, 92, -32, 76, -24, 62);
  ctx.bezierCurveTo(-56, 56, -72, 34, -44, 18);
  ctx.bezierCurveTo(-82, 8, -88, -22, -48, -32);
  ctx.bezierCurveTo(-74, -52, -62, -82, -26, -76);
  ctx.bezierCurveTo(-24, -102, 0, -116, 0, -116);
  ctx.bezierCurveTo(0, -116, 24, -102, 26, -76);
  ctx.bezierCurveTo(62, -82, 74, -52, 48, -32);
  ctx.bezierCurveTo(88, -22, 82, 8, 44, 18);
  ctx.bezierCurveTo(72, 34, 56, 56, 24, 62);
  ctx.bezierCurveTo(32, 76, 18, 92, 0, 108);
  ctx.closePath();
  ctx.fill();

  // Crisp botanical dark rim
  ctx.strokeStyle = 'rgba(46, 20, 8, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Central stem & delicate botanical veins
  ctx.strokeStyle = 'rgba(255, 232, 168, 0.55)';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 122);
  ctx.lineTo(0, -104);
  ctx.stroke();

  ctx.lineWidth = 1.8;
  const veins: [number, number, number][] = [
    [54, -42, 36],
    [16, -58, -6],
    [-26, -54, -54],
    [-64, -34, -84],
  ];
  for (const [y0, x1, y1] of veins) {
    ctx.beginPath();
    ctx.moveTo(0, y0);
    ctx.quadraticCurveTo(x1 * 0.5, (y0 + y1) * 0.52, x1, y1);
    ctx.moveTo(0, y0);
    ctx.quadraticCurveTo(-x1 * 0.5, (y0 + y1) * 0.52, -x1, y1);
    ctx.stroke();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an intricate weathered medieval parchment page texture with ink script,
 * astrolabe sketch, and antique-gold illuminated margin for fluttering living pages.
 */
function createParchmentPageTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 340;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rand = seededRandom(99412);

  ctx.clearRect(0, 0, w, h);

  // Deckled aged parchment silhouette
  const pad = 16;
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#f3e5c4');
  bg.addColorStop(0.55, '#e2ca99');
  bg.addColorStop(1, '#c4a16a');

  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(pad, pad + 4);
  ctx.lineTo(w - pad - 3, pad);
  ctx.lineTo(w - pad, h - pad - 6);
  ctx.lineTo(pad + 5, h - pad);
  ctx.closePath();
  ctx.fill();

  // Warm burnt edge vignette & organic parchment fiber grain
  ctx.strokeStyle = 'rgba(102, 66, 30, 0.72)';
  ctx.lineWidth = 4;
  ctx.stroke();

  for (let i = 0; i < 420; i++) {
    ctx.fillStyle =
      rand() > 0.5 ? 'rgba(130, 88, 42, 0.08)' : 'rgba(255, 245, 220, 0.1)';
    ctx.fillRect(
      pad + rand() * (w - pad * 2),
      pad + rand() * (h - pad * 2),
      2 + rand() * 5,
      1.5
    );
  }

  // Fine gilded border & illuminated compass sketch
  ctx.strokeStyle = 'rgba(176, 128, 48, 0.85)';
  ctx.lineWidth = 2;
  ctx.strokeRect(pad + 12, pad + 12, w - (pad + 12) * 2, h - (pad + 12) * 2);

  // Illuminated compass emblem at top
  const cx = w / 2;
  const cy = 78;
  ctx.strokeStyle = 'rgba(150, 92, 26, 0.82)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 14, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 26, cy + Math.sin(a) * 26);
    ctx.stroke();
  }

  // Hand-penned medieval calligraphy lines
  ctx.strokeStyle = 'rgba(64, 42, 22, 0.72)';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (let row = 0; row < 11; row++) {
    const y = 128 + row * 16;
    let x = pad + 26;
    const maxX = w - pad - 28 - (row === 10 ? 55 : rand() * 20);
    while (x < maxX) {
      const wordLen = 14 + rand() * 30;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(
        x + wordLen * 0.3,
        y - 2.5 + rand() * 5,
        x + wordLen * 0.7,
        y - 2.5 + rand() * 5,
        Math.min(maxX, x + wordLen),
        y
      );
      ctx.stroke();
      x += wordLen + 8 + rand() * 5;
    }
  }

  // Crimson wax seal in lower right corner
  ctx.fillStyle = '#8f1f1f';
  ctx.beginPath();
  ctx.arc(w - 54, h - 52, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d9ad5b';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a painterly graceful white-gold twilight swan texture swimming rightward.
 */
function createRiverSwanTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Soft warm dusk lighting gradient on white feathers
  const bodyGrad = ctx.createLinearGradient(40, 40, 210, 140);
  bodyGrad.addColorStop(0, '#fff4dc');
  bodyGrad.addColorStop(0.55, '#dfd3c3');
  bodyGrad.addColorStop(1, '#7a757e');

  ctx.fillStyle = bodyGrad;
  // Plump feathered wing & floating body
  ctx.beginPath();
  ctx.moveTo(46, 128);
  ctx.bezierCurveTo(54, 92, 108, 72, 152, 92);
  ctx.bezierCurveTo(176, 102, 184, 124, 174, 134);
  ctx.bezierCurveTo(132, 142, 74, 140, 46, 128);
  ctx.closePath();
  ctx.fill();

  // Raised layered swan wing plume
  ctx.fillStyle = '#f5e7ce';
  ctx.beginPath();
  ctx.moveTo(64, 114);
  ctx.bezierCurveTo(78, 76, 128, 66, 150, 96);
  ctx.bezierCurveTo(120, 116, 86, 120, 64, 114);
  ctx.closePath();
  ctx.fill();

  // Graceful S-curved swan neck & head facing right
  ctx.strokeStyle = '#f7ebd4';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(164, 118);
  ctx.bezierCurveTo(186, 104, 174, 52, 198, 46);
  ctx.stroke();

  // Head
  ctx.fillStyle = '#fff5e0';
  ctx.beginPath();
  ctx.ellipse(204, 47, 13, 9, 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Warm orange beak
  ctx.fillStyle = '#e88b35';
  ctx.beginPath();
  ctx.moveTo(214, 46);
  ctx.lineTo(232, 52);
  ctx.lineTo(213, 53);
  ctx.closePath();
  ctx.fill();

  // Subtle dark eye
  ctx.fillStyle = '#1a1410';
  ctx.beginPath();
  ctx.arc(209, 45, 2.2, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a noble twilight woodland stag (cerf) silhouette wading calmly across the river ford.
 */
function createWoodlandStagTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Atmospheric backlit dusk coat (dark warm umber with golden sunset rim)
  const coat = ctx.createLinearGradient(40, 40, 210, 220);
  coat.addColorStop(0, '#c89a64'); // golden sunset rim on back & antlers
  coat.addColorStop(0.28, '#5a3d28');
  coat.addColorStop(1, '#221814');

  ctx.fillStyle = coat;
  ctx.strokeStyle = coat;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Torso
  ctx.beginPath();
  ctx.moveTo(64, 146);
  ctx.bezierCurveTo(88, 122, 144, 124, 168, 134);
  ctx.bezierCurveTo(182, 142, 178, 164, 154, 170);
  ctx.bezierCurveTo(118, 178, 82, 174, 64, 160);
  ctx.closePath();
  ctx.fill();

  // Neck & alert head facing right
  ctx.beginPath();
  ctx.moveTo(150, 138);
  ctx.bezierCurveTo(166, 118, 176, 94, 186, 86);
  ctx.lineTo(208, 92);
  ctx.lineTo(204, 102);
  ctx.lineTo(188, 104);
  ctx.bezierCurveTo(182, 124, 176, 142, 166, 158);
  ctx.closePath();
  ctx.fill();

  // Graceful branching crown antlers
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(184, 86);
  ctx.bezierCurveTo(176, 62, 160, 46, 146, 38);
  ctx.moveTo(172, 62);
  ctx.lineTo(180, 42);
  ctx.moveTo(162, 50);
  ctx.lineTo(166, 32);
  ctx.moveTo(188, 84);
  ctx.bezierCurveTo(192, 62, 204, 48, 214, 38);
  ctx.moveTo(196, 64);
  ctx.lineTo(212, 56);
  ctx.stroke();

  // Slender wading legs entering the misty water
  ctx.lineWidth = 7.5;
  ctx.beginPath();
  ctx.moveTo(76, 162);
  ctx.lineTo(68, 224);
  ctx.moveTo(92, 166);
  ctx.lineTo(100, 224);
  ctx.moveTo(152, 164);
  ctx.lineTo(146, 224);
  ctx.moveTo(166, 162);
  ctx.lineTo(178, 224);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Converts an image UV coordinate (0..1, 0=bottom) to viewport screen coordinates
 * matching the exact cover-aspect + zoom + parallax transform inside the GLSL stage shader.
 */
function imageUvToScreen(
  imgU: number,
  imgV: number,
  stop: StageStopVisual,
  width: number,
  height: number,
  pointerX: number,
  pointerY: number
): { x: number; y: number } {
  const imageAspect = 16 / 9;
  const viewAspect = width / Math.max(1, height);

  let scaleX = 1;
  let scaleY = 1;
  if (viewAspect > imageAspect) {
    scaleY = imageAspect / viewAspect;
  } else {
    scaleX = viewAspect / imageAspect;
  }

  const uCentered = (imgU - 0.5 - stop.panOffset[0]) * stop.baseZoom;
  const vCentered = (imgV - 0.5 - stop.panOffset[1]) * stop.baseZoom;

  const screenU = uCentered / scaleX + 0.5 - pointerX * 0.014;
  const screenV = vCentered / scaleY + 0.5 - pointerY * 0.011;

  return {
    x: screenU * width,
    y: (1 - screenV) * height,
  };
}

export function createCinematicStage(
  initialFinish: FinishConfig,
  maxAnisotropy: number
): CinematicStageRig {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const aniso = Math.min(8, Math.max(1, maxAnisotropy));

  const loader = new THREE.TextureLoader();
  const textures: THREE.Texture[] = IMAGE_URLS.map((url) => {
    const tex = loader.load(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = aniso;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    disposables.push(tex);
    return tex;
  });

  // =========================================================================
  // 1. PHOTOREALISTIC LIVING 2.5D STAGE SHADER (Wind-Swaying Trees + River Ripples + Fire)
  // =========================================================================
  const stageUniforms = {
    uTexA: { value: textures[0] },
    uTexB: { value: textures[0] },
    uMix: { value: 0 },
    uTime: { value: 0 },
    uViewAspect: { value: 16 / 9 },
    uZoomA: { value: STAGE_STOPS[0].baseZoom },
    uZoomB: { value: STAGE_STOPS[0].baseZoom },
    uPanA: { value: new THREE.Vector2(...STAGE_STOPS[0].panOffset) },
    uPanB: { value: new THREE.Vector2(...STAGE_STOPS[0].panOffset) },
    uParallax: { value: new THREE.Vector2(0, 0) },
    uWaterRectA: { value: new THREE.Vector4(...STAGE_STOPS[0].waterRect) },
    uWaterRectB: { value: new THREE.Vector4(...STAGE_STOPS[0].waterRect) },
    uWaterStrA: { value: STAGE_STOPS[0].waterStrength },
    uWaterStrB: { value: STAGE_STOPS[0].waterStrength },
    uWindRectA: { value: new THREE.Vector4(...STAGE_STOPS[0].windRect) },
    uWindRectB: { value: new THREE.Vector4(...STAGE_STOPS[0].windRect) },
    uWindStrA: { value: STAGE_STOPS[0].windStrength },
    uWindStrB: { value: STAGE_STOPS[0].windStrength },
    uGlowSpotA: { value: new THREE.Vector2(...STAGE_STOPS[0].glowSpot) },
    uGlowSpotB: { value: new THREE.Vector2(...STAGE_STOPS[0].glowSpot) },
    uGlowRadA: { value: STAGE_STOPS[0].glowRadius },
    uGlowRadB: { value: STAGE_STOPS[0].glowRadius },
    uGlowColA: { value: new THREE.Color(STAGE_STOPS[0].glowColor) },
    uGlowColB: { value: new THREE.Color(STAGE_STOPS[0].glowColor) },
    uFxModeA: { value: STAGE_STOPS[0].fxMode },
    uFxModeB: { value: STAGE_STOPS[0].fxMode },
    uPointerUv: { value: new THREE.Vector2(0.5, 0.5) },
    uRippleOrigin: { value: new THREE.Vector2(0.5, 0.5) },
    uRippleTime: { value: 12.0 },
    uPulse: { value: 0.0 },
    uMagic: { value: 0.3 },
    uGradeTint: { value: new THREE.Color(0xffffff) },
    uShadowTint: { value: new THREE.Color(0x0c0a12) },
    uHighlightTint: { value: new THREE.Color(0xffe4b8) },
    uGradeStrength: { value: 0.0 },
    uMistColor: { value: new THREE.Color(initialFinish.fogHex) },
  };

  const stageGeo = new THREE.PlaneGeometry(2, 2);
  const stageMat = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: stageUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.999, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uTexA;
      uniform sampler2D uTexB;
      uniform float uMix;
      uniform float uTime;
      uniform float uViewAspect;
      uniform float uZoomA;
      uniform float uZoomB;
      uniform vec2 uPanA;
      uniform vec2 uPanB;
      uniform vec2 uParallax;
      uniform vec4 uWaterRectA;
      uniform vec4 uWaterRectB;
      uniform float uWaterStrA;
      uniform float uWaterStrB;
      uniform vec4 uWindRectA;
      uniform vec4 uWindRectB;
      uniform float uWindStrA;
      uniform float uWindStrB;
      uniform vec2 uGlowSpotA;
      uniform vec2 uGlowSpotB;
      uniform float uGlowRadA;
      uniform float uGlowRadB;
      uniform vec3 uGlowColA;
      uniform vec3 uGlowColB;
      uniform float uFxModeA;
      uniform float uFxModeB;
      uniform vec2 uPointerUv;
      uniform vec2 uRippleOrigin;
      uniform float uRippleTime;
      uniform float uPulse;
      uniform float uMagic;
      uniform vec3 uGradeTint;
      uniform vec3 uShadowTint;
      uniform vec3 uHighlightTint;
      uniform float uGradeStrength;
      uniform vec3 uMistColor;

      varying vec2 vUv;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.45);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      vec2 computeCoverUv(vec2 screenUv, float zoom, vec2 pan) {
        float imgAspect = 16.0 / 9.0;
        vec2 scale = vec2(1.0);
        if (uViewAspect > imgAspect) {
          scale.y = imgAspect / uViewAspect;
        } else {
          scale.x = uViewAspect / imgAspect;
        }

        vec2 uv = (screenUv - 0.5) * scale / zoom + 0.5 + pan;
        float foreGround = smoothstep(0.75, 0.05, uv.y);
        float sideColumns = smoothstep(0.28, 0.5, abs(uv.x - 0.5)) * 0.45;
        float depthWeight = 0.25 + clamp(foreGround * 0.85 + sideColumns, 0.0, 1.0);
        uv += uParallax * depthWeight;
        return clamp(uv, vec2(0.002), vec2(0.998));
      }

      vec3 sampleLivingScene(
        sampler2D tex,
        vec2 uv,
        vec4 waterRect,
        float waterStr,
        vec4 windRect,
        float windStr,
        vec2 glowSpot,
        float glowRad,
        vec3 glowCol,
        float fxMode
      ) {
        vec2 sampleUv = uv;

        // 1. ORGANIC WIND-SWAYING TREES, BRANCHES & FOLIAGE
        // Detects organic tree canopy & fern pixels (darker/rich greens & golden foliage, avoiding bright sky)
        float wnx = smoothstep(windRect.x, windRect.x + 0.08, uv.x)
                  * (1.0 - smoothstep(windRect.z - 0.08, windRect.z, uv.x));
        float wny = smoothstep(windRect.y, windRect.y + 0.1, uv.y)
                  * (1.0 - smoothstep(windRect.w - 0.02, windRect.w + 0.01, uv.y));
        float windMask = wnx * wny * windStr;

        if (windMask > 0.01) {
          vec3 probe = texture2D(tex, uv).rgb;
          float lum = dot(probe, vec3(0.299, 0.587, 0.114));
          // Foliage mask: pine silhouettes, oak leaves & ferns are lower luminance than sunset sky/moon
          float foliageLikeness = smoothstep(0.68, 0.24, lum);
          float gust = 0.62 + 0.38 * sin(uTime * 0.72 + uv.x * 2.5);
          float swayPrimary = sin(uTime * 1.65 + uv.x * 8.5 + uv.y * 5.2);
          float swayFlutter = sin(uTime * 4.2 + uv.x * 26.0 - uv.y * 18.0) * 0.35;
          float swayAmp = (0.0042 + uMagic * 0.0022) * windMask * foliageLikeness * gust;
          sampleUv.x += (swayPrimary + swayFlutter) * swayAmp;
          sampleUv.y += cos(uTime * 2.1 + uv.x * 11.0) * swayAmp * 0.42;
        }

        // 2. REAL-TIME FLOWING RIVER RIPPLES & WATER REFLECTIONS
        float wx = smoothstep(waterRect.x, waterRect.x + 0.08, uv.x)
                 * (1.0 - smoothstep(waterRect.z - 0.08, waterRect.z, uv.x));
        float wy = smoothstep(waterRect.y, waterRect.y + 0.07, uv.y)
                 * (1.0 - smoothstep(waterRect.w - 0.09, waterRect.w, uv.y));
        float waterMask = wx * wy * waterStr;

        if (waterMask > 0.005) {
          float w1 = sin(uv.y * 130.0 - uTime * 3.2 + uv.x * 24.0);
          float w2 = cos(uv.y * 215.0 - uTime * 4.6 - uv.x * 38.0);
          float wn = noise(vec2(uv.x * 16.0, uv.y * 26.0 - uTime * 1.25)) - 0.5;
          sampleUv.x += (w1 * 0.0017 + w2 * 0.001 + wn * 0.0026) * waterMask;
          sampleUv.y += (w2 * 0.0006 + wn * 0.0009) * waterMask;
        }

        // 3. LOCALIZED HEAT SHIMMER ABOVE FLAMES OR ARCANE PORTAL SWIRL
        float gDist = length((uv - glowSpot) * vec2(1.45, 1.0));
        float gMask = smoothstep(glowRad, 0.0, gDist);

        if (fxMode < 0.5 && gMask > 0.01) {
          float heatY = smoothstep(glowSpot.y - 0.04, glowSpot.y + 0.2, uv.y);
          float hWave = sin(uv.y * 95.0 - uTime * 7.8 + uv.x * 40.0);
          sampleUv.x += hWave * 0.0016 * gMask * heatY * (0.7 + uMagic * 0.8);
        } else if (fxMode > 0.5 && fxMode < 1.5 && gMask > 0.01) {
          vec2 rel = uv - glowSpot;
          float ang = gMask * sin(uTime * 1.4 - gDist * 14.0) * 0.05 * (0.7 + uMagic * 0.9);
          float ca = cos(ang);
          float sa = sin(ang);
          sampleUv = glowSpot + mat2(ca, -sa, sa, ca) * rel;
        }

        // 4. INTERACTIVE CLICK WATER/ARCANE SHOCKWAVE REFRACTION
        float rDist = length((vUv - uRippleOrigin) * vec2(uViewAspect, 1.0));
        float rRad = uRippleTime * 0.58;
        float rRing = exp(-pow((rDist - rRad) * 18.0, 2.0)) * exp(-uRippleTime * 1.55);
        vec2 rDir = normalize(vUv - uRippleOrigin + vec2(0.0001));
        sampleUv += rDir * rRing * 0.009;

        vec3 col = texture2D(tex, clamp(sampleUv, vec2(0.002), vec2(0.998))).rgb;

        // 5. SPARKLING WATER GLINTS ON RIPPLED RIVER
        if (waterMask > 0.01) {
          float glint = pow(max(0.0, noise(vec2(uv.x * 38.0 + uTime * 0.35, uv.y * 54.0 - uTime * 1.6))), 5.5);
          col += glowCol * glint * waterMask * (0.34 + uMagic * 0.32);
        }

        // 6. REALISTIC LIVING FIRELIGHT FLICKER / ARCANE BREATHING
        float flicker = 0.85
                      + sin(uTime * 6.8) * 0.08
                      + sin(uTime * 13.4 + 1.2) * 0.05
                      + cos(uTime * 3.1) * 0.05;
        float pulseBoost = (0.15 + uMagic * 0.24 + uPulse * 0.38) * flicker;
        col += glowCol * gMask * gMask * pulseBoost;

        return col;
      }

      void main() {
        float breathe = sin(uTime * 0.42) * 0.006;
        float easeMix = smoothstep(0.0, 1.0, uMix);
        float zoomA = uZoomA + breathe + easeMix * 0.13;
        float zoomB = uZoomB + breathe - (1.0 - easeMix) * 0.09;

        vec2 uvA = computeCoverUv(vUv, zoomA, uPanA);
        vec2 uvB = computeCoverUv(vUv, zoomB, uPanB);

        vec3 colA = sampleLivingScene(
          uTexA, uvA, uWaterRectA, uWaterStrA, uWindRectA, uWindStrA,
          uGlowSpotA, uGlowRadA, uGlowColA, uFxModeA
        );

        vec3 col = colA;
        if (easeMix > 0.002) {
          vec3 colB = sampleLivingScene(
            uTexB, uvB, uWaterRectB, uWaterStrB, uWindRectB, uWindStrB,
            uGlowSpotB, uGlowRadB, uGlowColB, uFxModeB
          );
          col = mix(colA, colB, easeMix);

          float mistPeak = sin(easeMix * 3.14159265);
          float mistNoise = noise(vUv * 4.5 + vec2(uTime * 0.18, -uTime * 0.08));
          col = mix(col, uMistColor * 1.35 + vec3(0.08, 0.06, 0.04), mistPeak * (0.2 + mistNoise * 0.18));
        }

        // Interactive cursor torch/moonlight shimmer
        float ptrDist = length((vUv - uPointerUv) * vec2(uViewAspect, 1.0));
        float ptrHalo = exp(-ptrDist * ptrDist * 9.5);
        vec3 activeGlow = mix(uGlowColA, uGlowColB, easeMix);
        col += activeGlow * ptrHalo * (0.09 + uMagic * 0.08);

        // Golden arcane ripple highlight ring on click
        float rDist = length((vUv - uRippleOrigin) * vec2(uViewAspect, 1.0));
        float rRad = uRippleTime * 0.58;
        float rRing = exp(-pow((rDist - rRad) * 22.0, 2.0)) * exp(-uRippleTime * 1.45);
        col += mix(activeGlow, vec3(1.0, 0.92, 0.72), 0.5) * rRing * 0.65;

        // Real-time filmic atmosphere grading
        if (uGradeStrength > 0.005) {
          float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
          vec3 graded = mix(uShadowTint * 1.6, uHighlightTint, smoothstep(0.04, 0.92, lum)) * (0.45 + col * 1.15);
          graded = mix(col * uGradeTint, graded, 0.52);
          col = mix(col, graded, uGradeStrength);
        }

        float vig = smoothstep(1.22, 0.25, length((vUv - 0.5) * vec2(1.1, 1.0)));
        col *= mix(0.84, 1.03, vig);
        float botFade = smoothstep(0.0, 0.16, vUv.y);
        col *= mix(0.62, 1.0, botFade);
        float topFade = smoothstep(1.0, 0.84, vUv.y);
        col *= mix(0.72, 1.0, topFade);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const stageMesh = new THREE.Mesh(stageGeo, stageMat);
  stageMesh.frustumCulled = false;
  stageMesh.renderOrder = -10;
  group.add(stageMesh);
  disposables.push(stageGeo, stageMat);

  // =========================================================================
  // 2. LIVING WILDLIFE CROSSING THE RIVER & SOARING ACROSS THE SKY
  // =========================================================================
  const wildlifeGroup = new THREE.Group();
  wildlifeGroup.renderOrder = 1;
  group.add(wildlifeGroup);

  const swanTex = createRiverSwanTexture();
  const stagTex = createWoodlandStagTexture();
  disposables.push(swanTex, stagTex);

  // 2A. Pair of Graceful Swans gliding across the river with water reflections & V-wake ripples
  const swanGeo = new THREE.PlaneGeometry(0.56, 0.35);
  const swanMat = new THREE.MeshBasicMaterial({
    map: swanTex,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const swanReflMat = new THREE.MeshBasicMaterial({
    map: swanTex,
    color: 0x99a6b5,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // Shimmering animated V-shaped water wake shader behind swimming animals
  const wakeGeo = new THREE.PlaneGeometry(1.45, 0.24);
  const wakeUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0.65 },
  };
  const wakeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: wakeUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        // Tapered V-wake opening to the left behind rightward-swimming swan
        float dx = 1.0 - vUv.x;
        float spread = abs(vUv.y - 0.5) * 2.0;
        float vEdge = exp(-pow((spread - dx * 0.72) * 8.5, 2.0));
        float ripple = 0.55 + 0.45 * sin(dx * 36.0 - uTime * 7.0);
        float fade = smoothstep(0.0, 0.12, dx) * smoothstep(1.0, 0.15, dx);
        float alpha = vEdge * ripple * fade * uOpacity;
        gl_FragColor = vec4(vec3(0.95, 0.87, 0.74), alpha);
      }
    `,
  });

  const swanPairGroup = new THREE.Group();
  const swanMain = new THREE.Mesh(swanGeo, swanMat);
  const swanMainRefl = new THREE.Mesh(swanGeo, swanReflMat);
  swanMainRefl.scale.y = -0.68;
  swanMainRefl.position.y = -0.22;
  const swanWake = new THREE.Mesh(wakeGeo, wakeMat);
  swanWake.position.set(-0.62, -0.14, -0.02);

  // Smaller companion swan following slightly behind
  const swanMate = new THREE.Mesh(swanGeo, swanMat);
  swanMate.scale.setScalar(0.76);
  swanMate.position.set(-0.68, -0.06, -0.08);
  const swanMateRefl = new THREE.Mesh(swanGeo, swanReflMat);
  swanMateRefl.scale.set(0.76, -0.52, 1);
  swanMateRefl.position.set(-0.68, -0.24, -0.08);

  swanPairGroup.add(swanWake, swanMainRefl, swanMain, swanMateRefl, swanMate);
  swanPairGroup.position.set(-2.2, -0.58, -2.5);
  wildlifeGroup.add(swanPairGroup);
  disposables.push(swanGeo, swanMat, swanReflMat, wakeGeo, wakeMat);

  // 2B. Noble Woodland Stag (Cerf) wading gracefully across the misty river shallows
  const stagGeo = new THREE.PlaneGeometry(0.95, 0.95);
  const stagMat = new THREE.MeshBasicMaterial({
    map: stagTex,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const stagReflMat = new THREE.MeshBasicMaterial({
    map: stagTex,
    color: 0x627080,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const stagGroup = new THREE.Group();
  const stagMesh = new THREE.Mesh(stagGeo, stagMat);
  const stagRefl = new THREE.Mesh(stagGeo, stagReflMat);
  stagRefl.scale.y = -0.55;
  stagRefl.position.y = -0.64;
  const stagSplash = new THREE.Mesh(wakeGeo, wakeMat);
  stagSplash.scale.set(0.75, 0.85, 1);
  stagSplash.position.set(-0.18, -0.34, -0.02);

  stagGroup.add(stagSplash, stagRefl, stagMesh);
  stagGroup.position.set(-1.5, -0.45, -3.4);
  wildlifeGroup.add(stagGroup);
  disposables.push(stagGeo, stagMat, stagReflMat);

  // 2C. Flock of 8 Animated Flapping Twilight Birds gliding across the valley sky
  const birdCount = 8;
  const birdGeo = new THREE.BufferGeometry();
  // Winged V-silhouette bird mesh (left wing, body, right wing)
  const birdVerts = new Float32Array([
    -0.24, 0.04, 0.0,   // left wingtip (aWing = -1)
    -0.06, 0.0, 0.03,
    0.0, 0.01, -0.05,   // beak/body center
    0.0, 0.01, -0.05,
    0.06, 0.0, 0.03,
    0.24, 0.04, 0.0,    // right wingtip (aWing = +1)
  ]);
  const birdWingAttr = new Float32Array([-1, -0.2, 0, 0, 0.2, 1]);
  birdGeo.setAttribute('position', new THREE.BufferAttribute(birdVerts, 3));
  birdGeo.setAttribute('aWing', new THREE.BufferAttribute(birdWingAttr, 1));

  const birdUniforms = {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(0x1e1820) },
  };
  const birdMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: birdUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute float aWing;
      void main() {
        vec3 p = position;
        float flap = sin(uTime * 7.8 + instanceMatrix[3][0] * 1.9 + instanceMatrix[3][1] * 2.5);
        p.y += abs(aWing) * flap * 0.11;
        vec4 worldPos = modelMatrix * instanceMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 0.78);
      }
    `,
  });

  const birdFlock = new THREE.InstancedMesh(birdGeo, birdMat, birdCount);
  const birdSeeds = Array.from({ length: birdCount }, (_, i) => ({
    offsetX: -i * 0.42 + (i % 2 === 0 ? 0.12 : -0.1),
    offsetY: (i % 3 - 1) * 0.26,
    offsetZ: -4.2 - (i % 4) * 0.35,
    scale: 0.72 + (i % 3) * 0.22,
    phase: i * 1.15,
  }));
  const birdDummy = new THREE.Object3D();
  wildlifeGroup.add(birdFlock);
  disposables.push(birdGeo, birdMat);

  // =========================================================================
  // 3. REAL PAINTED 3D AUTUMN OAK LEAVES (Airborne Breeze + Ground Rustle!)
  // =========================================================================
  const realLeafTex = createRealOakLeafTexture();
  disposables.push(realLeafTex);

  // Slightly curved realistic leaf geometry so leaves catch light organically as they tumble
  const leafGeo = new THREE.PlaneGeometry(0.18, 0.18, 2, 2);
  const lPos = leafGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < lPos.count; i++) {
    const lx = lPos.getX(i);
    const ly = lPos.getY(i);
    lPos.setZ(i, (lx * lx + ly * ly) * 1.9);
  }
  leafGeo.computeVertexNormals();

  const leafMat = new THREE.MeshBasicMaterial({
    map: realLeafTex,
    alphaTest: 0.32,
    transparent: true,
    opacity: 0.94,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const rand = seededRandom(20263);
  const leafCount = 96; // 56 airborne swirling in wind + 40 rustling & flipping along the ground
  const leafMesh = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
  leafMesh.renderOrder = 3;

  const leafData = Array.from({ length: leafCount }, (_, i) => {
    const isGroundLeaf = i >= 56;
    return {
      isGroundLeaf,
      baseX: (rand() - 0.5) * 10.5,
      baseY: isGroundLeaf ? -2.25 + rand() * 0.75 : -1.2 + rand() * 5.0,
      baseZ: isGroundLeaf ? -2.4 + rand() * 1.1 : -4.4 + rand() * 2.8,
      speed: 0.18 + rand() * 0.32,
      phase: rand() * Math.PI * 2,
      scale: isGroundLeaf ? 0.72 + rand() * 0.65 : 0.58 + rand() * 0.78,
      spinRate: (rand() - 0.5) * 3.2,
    };
  });

  const leafColor = new THREE.Color();
  for (let i = 0; i < leafCount; i++) {
    // Authentic autumn palette: sunlit gold, warm amber, russet copper, mossy olive
    const palette = [0xf5cf6b, 0xe09638, 0xc45c26, 0x9aa842, 0xd8a848];
    leafColor.setHex(palette[i % palette.length]);
    leafMesh.setColorAt(i, leafColor);
  }
  if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;
  group.add(leafMesh);
  disposables.push(leafGeo, leafMat);

  // =========================================================================
  // 4. LIVING ANIMATED PARCHMENT PAGES ("Feuilles de papier" fluttering in wind)
  // =========================================================================
  const parchmentTex = createParchmentPageTexture();
  const pageGeo = new THREE.PlaneGeometry(0.32, 0.42, 6, 8);
  const pageUniforms = {
    uTime: { value: 0 },
    uMap: { value: parchmentTex },
    uOpacity: { value: 0.85 },
  };
  const pageMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: pageUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        // Organic curling & wind-flutter ripple across the paper sheet
        float flutter = sin(uTime * 3.4 + uv.x * 5.2 + uv.y * 4.4) * 0.048
                      + cos(uTime * 5.1 - uv.y * 6.5) * 0.022;
        p.z += flutter;
        p.x += sin(uTime * 2.1 + uv.y * 3.5) * 0.018;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.08) discard;
        // Subtle living golden ink shimmer sweeping softly across the parchment
        float shimmer = exp(-pow((vUv.y - fract(uTime * 0.16)) * 5.0, 2.0));
        vec3 col = tex.rgb + vec3(0.45, 0.34, 0.12) * shimmer * 0.35;
        gl_FragColor = vec4(col, tex.a * uOpacity);
      }
    `,
  });

  const pageCount = 5;
  const pages: {
    mesh: THREE.Mesh;
    phase: number;
    speed: number;
    baseY: number;
    baseZ: number;
    scale: number;
  }[] = [];

  for (let i = 0; i < pageCount; i++) {
    const m = new THREE.Mesh(pageGeo, pageMat);
    m.renderOrder = 3;
    const sc = 0.62 + (i % 3) * 0.16;
    m.scale.setScalar(sc);
    group.add(m);
    pages.push({
      mesh: m,
      phase: i * 1.45,
      speed: 0.055 + (i % 3) * 0.018,
      baseY: -1.45 + (i % 3) * 0.72,
      baseZ: -2.6 - (i % 3) * 0.65,
      scale: sc,
    });
  }
  disposables.push(parchmentTex, pageGeo, pageMat);

  // =========================================================================
  // 5. VOLUMETRIC DRIFTING TWILIGHT MIST & DIAGONAL GOD-RAYS
  // =========================================================================
  const mistGeo = new THREE.PlaneGeometry(18, 4.5);
  const mistUniforms = {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(initialFinish.skyHorizonHex).lerp(new THREE.Color(0xc8d4e0), 0.42) },
    uOpacity: { value: 0.2 },
  };
  const mistMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: mistUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.02;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = vec2(vUv.x * 3.8 - uTime * 0.065, vUv.y * 2.2);
        float wisp = fbm(p) * 0.65 + fbm(p * 1.8 + vec2(uTime * 0.035, 0.4)) * 0.35;
        float vMask = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
        float hMask = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
        float alpha = smoothstep(0.28, 0.82, wisp) * vMask * hMask * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  });
  const mistPlane = new THREE.Mesh(mistGeo, mistMat);
  mistPlane.position.set(0, -1.85, -3.2);
  mistPlane.renderOrder = 2;
  group.add(mistPlane);
  disposables.push(mistGeo, mistMat);

  const raysGeo = new THREE.PlaneGeometry(14, 9);
  const raysUniforms = {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(initialFinish.accentHex) },
    uIntensity: { value: 0.13 },
  };
  const raysMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: raysUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        float diag = vUv.x * 1.15 - vUv.y * 0.58;
        float beams = pow(0.5 + 0.5 * sin(diag * 19.0 + uTime * 0.32), 3.0) * 0.65
                    + pow(0.5 + 0.5 * sin(diag * 31.0 - uTime * 0.22 + 1.4), 4.0) * 0.35;
        float vFade = smoothstep(0.05, 0.45, vUv.y) * smoothstep(1.0, 0.55, vUv.y);
        float hFade = smoothstep(0.05, 0.3, vUv.x) * smoothstep(0.98, 0.68, vUv.x);
        float alpha = beams * vFade * hFade * uIntensity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  });
  const raysPlane = new THREE.Mesh(raysGeo, raysMat);
  raysPlane.position.set(0.4, 0.8, -4.4);
  raysPlane.renderOrder = 3;
  group.add(raysPlane);
  disposables.push(raysGeo, raysMat);

  // =========================================================================
  // 6. 3D DEPTH-LAYERED EMBERS, ARCANE STARDUST & FIREFLIES
  // =========================================================================
  const pCount = 190;
  const pPos = new Float32Array(pCount * 3);
  const pSeed = new Float32Array(pCount * 3);
  const pSize = new Float32Array(pCount);

  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (rand() - 0.5) * 14.5;
    pPos[i * 3 + 1] = (rand() - 0.5) * 7.8;
    pPos[i * 3 + 2] = -5.2 + rand() * 3.8;
    pSeed[i * 3] = rand();
    pSeed[i * 3 + 1] = 0.45 + rand() * 1.05;
    pSeed[i * 3 + 2] = rand() * Math.PI * 2;
    pSize[i] = 0.65 + rand() * 1.4;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeed, 3));
  pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1));

  const pUniforms = {
    uTime: { value: 0 },
    uFxMode: { value: 0.0 },
    uColorA: { value: new THREE.Color(STAGE_STOPS[0].particleColorA) },
    uColorB: { value: new THREE.Color(STAGE_STOPS[0].particleColorB) },
    uPointer3D: { value: new THREE.Vector2(0, 0) },
    uMagic: { value: 0.3 },
    uPulse: { value: 0.0 },
  };

  const pMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: pUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uFxMode;
      uniform vec2 uPointer3D;
      uniform float uMagic;
      uniform float uPulse;
      attribute vec3 aSeed;
      attribute float aSize;
      varying float vAlpha;
      varying float vMix;

      void main() {
        vec3 p = position;
        float t = uTime * aSeed.y;
        float phase = aSeed.x;

        if (uFxMode < 0.5) {
          float life = fract(phase + uTime * 0.12 * aSeed.y * (0.85 + uMagic * 0.5));
          p.y = -3.8 + life * 7.8;
          p.x += sin(t * 1.3 + aSeed.z + life * 5.0) * (0.35 + life * 0.65);
          vAlpha = sin(life * 3.14159265) * 0.92;
        } else if (uFxMode < 1.5) {
          float ang = aSeed.z + uTime * 0.28 * aSeed.y;
          p.x += cos(ang) * 0.65;
          p.y += sin(ang * 1.2) * 0.55;
          vAlpha = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(t * 2.2 + aSeed.z), 2.0);
        } else {
          p.x += sin(t * 0.72 + aSeed.z) * 0.85;
          p.y += cos(t * 0.95 + aSeed.z) * 0.48 - 0.35;
          vAlpha = 0.3 + 0.7 * pow(0.5 + 0.5 * sin(t * 2.6 + aSeed.z), 2.0);
        }

        vec2 toPtr = uPointer3D - p.xy;
        float dist = length(toPtr);
        float influence = exp(-dist * dist * 0.22);
        p.xy += vec2(-toPtr.y, toPtr.x) * influence * 0.28;
        p.z += influence * 0.35;

        vMix = fract(aSeed.z * 0.73);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((28.0 * aSize * (0.9 + uMagic * 0.55 + uPulse * 0.45)) / max(1.0, -mv.z), 2.0, 16.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying float vAlpha;
      varying float vMix;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float glow = exp(-d * d * 17.5);
        vec3 col = mix(uColorA, uColorB, vMix);
        gl_FragColor = vec4(col * 1.55, glow * vAlpha * 0.9);
      }
    `,
  });

  const particles = new THREE.Points(pGeo, pMat);
  particles.renderOrder = 4;
  group.add(particles);
  disposables.push(pGeo, pMat);

  // Target color-grading states
  const targetGradeTint = new THREE.Color(0xffffff);
  const targetShadowTint = new THREE.Color(0x0c0a12);
  const targetHighlightTint = new THREE.Color(0xffe4b8);
  let targetGradeStrength = 0.0;
  const targetMistColor = new THREE.Color(initialFinish.fogHex);
  const targetRaysColor = new THREE.Color(initialFinish.accentHex);

  const _tempColA = new THREE.Color();
  const _tempColB = new THREE.Color();
  const leafDummy = new THREE.Object3D();

  function setAtmosphereTargets(finish: FinishConfig): void {
    targetMistColor.setHex(finish.fogHex);
    targetRaysColor.setHex(finish.accentHex);
    if (finish.id === 'moonrise') {
      targetGradeTint.setHex(0x88b4e6);
      targetShadowTint.setHex(0x071326);
      targetHighlightTint.setHex(0xbbe5ff);
      targetGradeStrength = 0.72;
    } else if (finish.id === 'avernus-dawn') {
      targetGradeTint.setHex(0xf29f6d);
      targetShadowTint.setHex(0x1f0909);
      targetHighlightTint.setHex(0xffb570);
      targetGradeStrength = 0.62;
    } else {
      targetGradeTint.setHex(0xffffff);
      targetShadowTint.setHex(0x0e0c14);
      targetHighlightTint.setHex(0xffe4b8);
      targetGradeStrength = 0.0;
    }
  }

  setAtmosphereTargets(initialFinish);

  let pulseEnergy = 0;

  return {
    group,

    update({
      elapsed,
      delta,
      scrollProgress,
      pointerX,
      pointerY,
      dragX,
      dragY,
      zoomBias,
      magicIntensity,
      viewportAspect,
      reducedMotion,
    }) {
      const t = reducedMotion ? elapsed * 0.16 : elapsed;
      const maxIdx = STAGE_STOPS.length - 1;
      const scaled = THREE.MathUtils.clamp(scrollProgress, 0, 1) * maxIdx;
      const idxA = Math.min(maxIdx, Math.floor(scaled));
      const idxB = Math.min(maxIdx, idxA + 1);
      const frac = scaled - idxA;

      const stopA = STAGE_STOPS[idxA];
      const stopB = STAGE_STOPS[idxB];
      const dominantStop = frac < 0.5 ? stopA : stopB;

      stageUniforms.uTexA.value = textures[stopA.texIndex];
      stageUniforms.uTexB.value = textures[stopB.texIndex];
      stageUniforms.uMix.value = frac;
      stageUniforms.uTime.value = t;
      stageUniforms.uViewAspect.value = viewportAspect;

      stageUniforms.uZoomA.value = Math.max(1.03, stopA.baseZoom + zoomBias);
      stageUniforms.uZoomB.value = Math.max(1.03, stopB.baseZoom + zoomBias);
      stageUniforms.uPanA.value.set(stopA.panOffset[0], stopA.panOffset[1]);
      stageUniforms.uPanB.value.set(stopB.panOffset[0], stopB.panOffset[1]);

      stageUniforms.uWaterRectA.value.set(...stopA.waterRect);
      stageUniforms.uWaterRectB.value.set(...stopB.waterRect);
      stageUniforms.uWaterStrA.value = stopA.waterStrength;
      stageUniforms.uWaterStrB.value = stopB.waterStrength;

      stageUniforms.uWindRectA.value.set(...stopA.windRect);
      stageUniforms.uWindRectB.value.set(...stopB.windRect);
      stageUniforms.uWindStrA.value = stopA.windStrength;
      stageUniforms.uWindStrB.value = stopB.windStrength;

      stageUniforms.uGlowSpotA.value.set(...stopA.glowSpot);
      stageUniforms.uGlowSpotB.value.set(...stopB.glowSpot);
      stageUniforms.uGlowRadA.value = stopA.glowRadius;
      stageUniforms.uGlowRadB.value = stopB.glowRadius;
      stageUniforms.uGlowColA.value.setHex(stopA.glowColor);
      stageUniforms.uGlowColB.value.setHex(stopB.glowColor);

      stageUniforms.uFxModeA.value = stopA.fxMode;
      stageUniforms.uFxModeB.value = stopB.fxMode;

      const targetPx = THREE.MathUtils.clamp(pointerX * 0.015 + dragX * 0.032, -0.04, 0.04);
      const targetPy = THREE.MathUtils.clamp(pointerY * 0.011 + dragY * 0.024, -0.03, 0.03);
      stageUniforms.uParallax.value.x = THREE.MathUtils.damp(
        stageUniforms.uParallax.value.x,
        reducedMotion ? 0 : targetPx,
        5.5,
        delta
      );
      stageUniforms.uParallax.value.y = THREE.MathUtils.damp(
        stageUniforms.uParallax.value.y,
        reducedMotion ? 0 : targetPy,
        5.5,
        delta
      );

      stageUniforms.uPointerUv.value.set(pointerX * 0.5 + 0.5, pointerY * 0.5 + 0.5);
      stageUniforms.uRippleTime.value = Math.min(20, stageUniforms.uRippleTime.value + delta);

      pulseEnergy = THREE.MathUtils.damp(pulseEnergy, 0, 3.2, delta);
      stageUniforms.uPulse.value = pulseEnergy;
      stageUniforms.uMagic.value = magicIntensity;

      const gradeLambda = 3.8;
      stageUniforms.uGradeTint.value.lerp(targetGradeTint, 1 - Math.exp(-gradeLambda * delta));
      stageUniforms.uShadowTint.value.lerp(targetShadowTint, 1 - Math.exp(-gradeLambda * delta));
      stageUniforms.uHighlightTint.value.lerp(
        targetHighlightTint,
        1 - Math.exp(-gradeLambda * delta)
      );
      stageUniforms.uGradeStrength.value = THREE.MathUtils.damp(
        stageUniforms.uGradeStrength.value,
        targetGradeStrength,
        gradeLambda,
        delta
      );
      stageUniforms.uMistColor.value.lerp(targetMistColor, 1 - Math.exp(-gradeLambda * delta));

      // --- ANIMATE RIVER WILDLIFE (SWANS + WADING STAG + TWILIGHT BIRDS) ---
      const transitionFade = 1 - Math.sin(frac * Math.PI) * 0.92;
      const showRiverAnimals = dominantStop.hasRiverWildlife;
      swanPairGroup.visible = showRiverAnimals;
      stagGroup.visible = showRiverAnimals;

      if (showRiverAnimals) {
        const spanMin = dominantStop.riverCrossXMin;
        const spanMax = dominantStop.riverCrossXMax;
        const riverY = dominantStop.riverCrossY;

        // Swans gliding smoothly back and forth across the river channel
        const swanCycle = (t * 0.055) % 2;
        const swanForward = swanCycle < 1;
        const swanT = swanForward ? swanCycle : 2 - swanCycle;
        const swanX = THREE.MathUtils.lerp(spanMin, spanMax, swanT);
        const edgeAlpha = Math.sin(Math.min(1, Math.max(0, swanT)) * Math.PI);

        swanPairGroup.position.set(
          swanX,
          riverY + Math.sin(t * 2.1) * 0.025,
          -2.4
        );
        swanPairGroup.scale.x = swanForward ? 1 : -1;
        swanMat.opacity = Math.min(0.92, edgeAlpha * 1.6) * transitionFade;
        swanReflMat.opacity = Math.min(0.32, edgeAlpha * 0.55) * transitionFade;
        wakeUniforms.uTime.value = t;
        wakeUniforms.uOpacity.value = Math.min(0.68, edgeAlpha * 1.1) * transitionFade;

        // Noble woodland stag calmly wading across the misty distant ford
        const stagCycle = ((t * 0.038 + 0.45) % 2);
        const stagForward = stagCycle < 1;
        const stagT = stagForward ? stagCycle : 2 - stagCycle;
        const stagX = THREE.MathUtils.lerp(spanMin + 0.3, spanMax - 0.3, stagT);
        const stagEdge = Math.sin(Math.min(1, Math.max(0, stagT)) * Math.PI);
        const strideBob = Math.abs(Math.sin(t * 3.1)) * 0.035;

        stagGroup.position.set(stagX, riverY + 0.24 + strideBob, -3.5);
        stagGroup.scale.set(stagForward ? 0.82 : -0.82, 0.82, 1);
        stagMat.opacity = Math.min(0.76, stagEdge * 1.45) * transitionFade;
        stagReflMat.opacity = Math.min(0.22, stagEdge * 0.4) * transitionFade;
      }

      // Flock of animated flapping birds soaring steadily across the dusk sky
      birdUniforms.uTime.value = t;
      const flockCycle = (t * 0.065) % 1;
      const flockX = -6.8 + flockCycle * 13.6;
      const flockBaseY = 1.65 + Math.sin(flockCycle * Math.PI * 2) * 0.32;
      for (let i = 0; i < birdCount; i++) {
        const bs = birdSeeds[i];
        birdDummy.position.set(
          flockX + bs.offsetX + Math.sin(t * 1.4 + bs.phase) * 0.12,
          flockBaseY + bs.offsetY + Math.cos(t * 1.6 + bs.phase) * 0.09,
          bs.offsetZ
        );
        birdDummy.rotation.set(0.18, 0.25, Math.sin(t * 1.2 + bs.phase) * 0.1);
        birdDummy.scale.setScalar(bs.scale);
        birdDummy.updateMatrix();
        birdFlock.setMatrixAt(i, birdDummy.matrix);
      }
      birdFlock.instanceMatrix.needsUpdate = true;

      // --- ANIMATE REAL 3D PAINTED AUTUMN LEAVES (AIRBORNE WIND + GROUND RUSTLE) ---
      const windGust = 0.72 + 0.55 * Math.sin(t * 0.85) + 0.32 * Math.sin(t * 2.1);
      for (let i = 0; i < leafCount; i++) {
        const ld = leafData[i];
        if (ld.isGroundLeaf) {
          // Real fallen autumn leaves rustling, skittering & flipping across the lower ground!
          const skitter = ((ld.baseX + t * ld.speed * 0.65 * (0.7 + magicIntensity * 0.4) + 5.5) % 11.0) - 5.5;
          const hop = Math.max(0, Math.sin(t * 2.6 + ld.phase) * windGust - 0.35) * 0.24;
          leafDummy.position.set(
            skitter,
            ld.baseY + hop,
            ld.baseZ + Math.sin(t * 0.8 + ld.phase) * 0.12
          );
          leafDummy.rotation.set(
            1.15 + hop * 2.8,
            ld.phase + t * 0.45 * windGust,
            Math.sin(t * 2.2 + ld.phase) * 0.65
          );
        } else {
          // Real oak leaves tumbling through 3D wind currents across the forest valley
          const fallT = (ld.phase / (Math.PI * 2) + t * ld.speed * 0.22) % 1;
          const xDrift =
            ((ld.baseX + t * (0.42 + magicIntensity * 0.35) * ld.speed * 2.2 + 5.5) % 11.0) -
            5.5 +
            Math.sin(t * 1.5 + ld.phase + fallT * 5.0) * 0.45;
          const yDrop = 3.2 - fallT * 6.0;
          leafDummy.position.set(xDrift, yDrop, ld.baseZ);
          leafDummy.rotation.set(
            t * ld.spinRate + ld.phase,
            t * ld.spinRate * 0.8,
            Math.sin(t * 2.0 + ld.phase) * 1.2
          );
        }
        leafDummy.scale.setScalar(ld.scale);
        leafDummy.updateMatrix();
        leafMesh.setMatrixAt(i, leafDummy.matrix);
      }
      leafMesh.instanceMatrix.needsUpdate = true;

      // --- ANIMATE LIVING ENCHANTED PARCHMENT PAGES ("Feuilles de papier") ---
      pageUniforms.uTime.value = t;
      pageUniforms.uOpacity.value = 0.72 * transitionFade;
      for (let i = 0; i < pages.length; i++) {
        const pg = pages[i];
        const cycle = (t * pg.speed + pg.phase * 0.2) % 1;
        const px = -5.6 + cycle * 11.2;
        const py = pg.baseY + Math.sin(t * 1.1 + pg.phase) * 0.48 + Math.cos(cycle * Math.PI * 2) * 0.28;
        pg.mesh.position.set(px, py, pg.baseZ);
        pg.mesh.rotation.set(
          Math.sin(t * 0.9 + pg.phase) * 0.32,
          Math.cos(t * 0.7 + pg.phase) * 0.45,
          Math.sin(t * 1.3 + pg.phase) * 0.26 - 0.18
        );
      }

      // --- UPDATE VOLUMETRIC MIST, GOD-RAYS & EMBERS/FIREFLIES ---
      mistUniforms.uTime.value = t;
      mistUniforms.uColor.value
        .copy(stageUniforms.uMistColor.value)
        .lerp(new THREE.Color(0xd5dee8), 0.32);
      mistUniforms.uOpacity.value = 0.15 + magicIntensity * 0.14;

      raysUniforms.uTime.value = t;
      raysUniforms.uColor.value.lerp(targetRaysColor, 1 - Math.exp(-gradeLambda * delta));
      const groveBoost = dominantStop.id === 'education' ? 0.1 : 0.0;
      raysUniforms.uIntensity.value = 0.08 + groveBoost + magicIntensity * 0.15 + pulseEnergy * 0.14;

      pUniforms.uTime.value = t;
      pUniforms.uFxMode.value = dominantStop.fxMode;
      _tempColA.setHex(stopA.particleColorA).lerp(_tempColB.setHex(stopB.particleColorA), frac);
      pUniforms.uColorA.value.copy(_tempColA);
      _tempColA.setHex(stopA.particleColorB).lerp(_tempColB.setHex(stopB.particleColorB), frac);
      pUniforms.uColorB.value.copy(_tempColA);
      pUniforms.uPointer3D.value.set(pointerX * 4.2, pointerY * 2.4);
      pUniforms.uMagic.value = magicIntensity;
      pUniforms.uPulse.value = pulseEnergy;
    },

    applyFinish(finish) {
      setAtmosphereTargets(finish);
      pulseEnergy = Math.max(pulseEnergy, 0.7);
    },

    triggerRipple(uvX, uvY) {
      stageUniforms.uRippleOrigin.value.set(uvX, uvY);
      stageUniforms.uRippleTime.value = 0;
      pulseEnergy = Math.max(pulseEnergy, 0.85);
    },

    triggerPulse() {
      pulseEnergy = 1.0;
    },

    isPointNearHotspot(ndcX, ndcY, scrollProgress, viewportAspect) {
      const idx = Math.round(
        THREE.MathUtils.clamp(scrollProgress, 0, 1) * (STAGE_STOPS.length - 1)
      );
      const stop = STAGE_STOPS[idx];
      const w = 1000 * viewportAspect;
      const h = 1000;
      const hs = imageUvToScreen(
        stop.hotspotUv[0],
        stop.hotspotUv[1],
        stop,
        w,
        h,
        0,
        0
      );
      const px = (ndcX * 0.5 + 0.5) * w;
      const py = (-ndcY * 0.5 + 0.5) * h;
      const dist = Math.hypot(px - hs.x, py - hs.y);
      return dist < 135 ? stop.nodeId : null;
    },

    projectLabels(scrollProgress, width, height, pointerX, pointerY, activeId, hoveredId) {
      const maxIdx = STAGE_STOPS.length - 1;
      const scaled = THREE.MathUtils.clamp(scrollProgress, 0, 1) * maxIdx;
      const nearestIdx = Math.round(scaled);
      const distFromSnap = Math.abs(scaled - nearestIdx);
      const stop = STAGE_STOPS[nearestIdx];

      return PORTFOLIO_NODES.map((cfg) => {
        const isCurrentSceneTarget = cfg.id === stop.nodeId;
        const pos = isCurrentSceneTarget
          ? imageUvToScreen(
              stop.hotspotUv[0],
              stop.hotspotUv[1],
              stop,
              width,
              height,
              pointerX,
              pointerY
            )
          : { x: -500, y: -500 };

        const visible = isCurrentSceneTarget && distFromSnap < 0.24;

        return {
          id: cfg.id,
          index: cfg.index,
          label: cfg.shortLabel,
          landmarkName: cfg.landmarkName,
          x: pos.x,
          y: pos.y,
          visible,
          isActive: cfg.id === activeId,
          isHovered: cfg.id === hoveredId,
        };
      });
    },

    dispose() {
      for (const item of disposables) {
        item.dispose();
      }
    },
  };
}

export function getPresetScrollProgress(presetId: 'camp' | 'valley' | 'citadel'): number {
  if (presetId === 'camp') return JOURNEY_STOPS[0].progress;
  if (presetId === 'valley') return JOURNEY_STOPS[4].progress;
  return JOURNEY_STOPS[7].progress;
}
