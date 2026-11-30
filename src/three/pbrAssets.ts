import * as THREE from 'three';

import stoneMasonryUrl from '../assets/images/stone_masonry_albedo_1796053302371.jpg';
import ancientBarkUrl from '../assets/images/ancient_bark_albedo_1796053304205.jpg';
import forgedMetalUrl from '../assets/images/forged_metal_albedo_1796053304961.jpg';
import mossyMeadowUrl from '../assets/images/mossy_meadow_albedo_1796060768644.jpg';
import pineFoliageUrl from '../assets/images/pine_foliage_albedo_1796060770242.jpg';
import oakFoliageUrl from '../assets/images/oak_foliage_albedo_1796060770189.jpg';
import oakBranchSprigUrl from '../assets/images/oak_branch_sprig_1796062549924.jpg';
import pineBranchSprigUrl from '../assets/images/pine_branch_sprig_1796062552306.jpg';

export interface PbrMaterialSet {
  albedo: THREE.Texture;
  normal: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
}

export interface IsolatedFoliageSet {
  albedo: THREE.CanvasTexture;
  normal: THREE.CanvasTexture;
}

export interface FantasyPbrLibrary {
  stone: PbrMaterialSet;
  ground: PbrMaterialSet;
  bark: PbrMaterialSet;
  metal: PbrMaterialSet;
  pineFoliage: PbrMaterialSet;
  oakFoliage: PbrMaterialSet;
  oakSprig: IsolatedFoliageSet;
  pineSprig: IsolatedFoliageSet;
  pineCluster: THREE.CanvasTexture;
  oakCluster: THREE.CanvasTexture;
  singleOakLeaf: THREE.CanvasTexture;
  woodlandFern: THREE.CanvasTexture;
  parchmentPage: THREE.CanvasTexture;
  roseWindow: THREE.CanvasTexture;
  runeCircle: THREE.CanvasTexture;
  dispose: () => void;
}

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Generates a Sobel tangent-space Normal Map and a micro-crevice Roughness Map
 * directly from a loaded photorealistic albedo image so Three.js PBR materials
 * catch real 3D directional lighting, firelight highlights, and IBL reflections.
 */
function buildDerivedMapsFromImage(
  img: CanvasImageSource,
  normalCanvas: HTMLCanvasElement,
  roughCanvas: HTMLCanvasElement,
  strength: number,
  minRough: number,
  maxRough: number
): void {
  const size = 512;
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = size;
  srcCanvas.height = size;
  const sCtx = srcCanvas.getContext('2d')!;
  sCtx.drawImage(img, 0, 0, size, size);
  const srcData = sCtx.getImageData(0, 0, size, size).data;

  // Luminance height field
  const h = new Float32Array(size * size);
  for (let i = 0; i < size * size; i++) {
    const r = srcData[i * 4] / 255;
    const g = srcData[i * 4 + 1] / 255;
    const b = srcData[i * 4 + 2] / 255;
    h[i] = r * 0.299 + g * 0.587 + b * 0.114;
  }

  normalCanvas.width = size;
  normalCanvas.height = size;
  const nCtx = normalCanvas.getContext('2d')!;
  const nImg = nCtx.createImageData(size, size);
  const nOut = nImg.data;

  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;
  const rImg = rCtx.createImageData(size, size);
  const rOut = rImg.data;

  const sample = (x: number, y: number) => {
    const wx = (x + size) % size;
    const wy = (y + size) % size;
    return h[wy * size + wx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const c = sample(x, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      // 3x3 Sobel derivatives
      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;
      const invLen = 1.0 / Math.hypot(dx, dy, dz);

      nOut[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      nOut[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      nOut[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      nOut[idx + 3] = 255;

      // Darker crevices are rougher; raised peaks catch crisp light
      const roughVal = Math.round(
        THREE.MathUtils.clamp(maxRough - c * (maxRough - minRough), 0, 1) * 255
      );
      rOut[idx] = roughVal;
      rOut[idx + 1] = roughVal;
      rOut[idx + 2] = roughVal;
      rOut[idx + 3] = 255;
    }
  }

  nCtx.putImageData(nImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
}

function createPlaceholderCanvas(fill: string): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 4;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, 4, 4);
  return c;
}

function loadPbrSet(
  loader: THREE.TextureLoader,
  url: string,
  repeatX: number,
  repeatY: number,
  aniso: number,
  normalStrength: number,
  minRough: number,
  maxRough: number,
  disposables: { dispose: () => void }[]
): PbrMaterialSet {
  const normalCanvas = createPlaceholderCanvas('rgb(128,128,255)');
  const roughCanvas = createPlaceholderCanvas('rgb(190,190,190)');

  const normal = new THREE.CanvasTexture(normalCanvas);
  normal.wrapS = THREE.RepeatWrapping;
  normal.wrapT = THREE.RepeatWrapping;
  normal.repeat.set(repeatX, repeatY);
  normal.anisotropy = aniso;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.wrapS = THREE.RepeatWrapping;
  roughness.wrapT = THREE.RepeatWrapping;
  roughness.repeat.set(repeatX, repeatY);
  roughness.anisotropy = aniso;

  const albedo = loader.load(url, (loadedTex) => {
    const img = loadedTex.image as HTMLImageElement | undefined;
    if (img && img.width > 0) {
      buildDerivedMapsFromImage(
        img,
        normalCanvas,
        roughCanvas,
        normalStrength,
        minRough,
        maxRough
      );
      normal.needsUpdate = true;
      roughness.needsUpdate = true;
    }
  });
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.wrapS = THREE.RepeatWrapping;
  albedo.wrapT = THREE.RepeatWrapping;
  albedo.repeat.set(repeatX, repeatY);
  albedo.anisotropy = aniso;

  disposables.push(albedo, normal, roughness);
  return { albedo, normal, roughness };
}

/**
 * Converts a studio white-background botanical branch photograph into a razor-sharp
 * transparent RGBA cutout texture + Sobel normal map, with white-matte un-premultiplication
 * and multi-pass RGB color dilation into transparent pixels so mipmaps NEVER get white halos.
 */
function loadAlphaKeyedFoliageSet(
  url: string,
  aniso: number,
  fallbackRgb: [number, number, number],
  normalStrength: number,
  disposables: { dispose: () => void }[]
): IsolatedFoliageSet {
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = 4;
  albedoCanvas.height = 4;
  const normalCanvas = createPlaceholderCanvas('rgb(128,128,255)');

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.anisotropy = aniso;

  const normal = new THREE.CanvasTexture(normalCanvas);
  normal.anisotropy = aniso;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const size = 512;
    albedoCanvas.width = size;
    albedoCanvas.height = size;
    const ctx = albedoCanvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0, size, size);
    const imgData = ctx.getImageData(0, 0, size, size);
    const data = imgData.data;

    const total = size * size;
    const lum = new Float32Array(total);
    const alphaArr = new Uint8Array(total);

    // Step 1: White-background chroma & luminance alpha extraction + edge defringing
    for (let i = 0; i < total; i++) {
      const idx = i * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC > 0 ? (maxC - minC) / maxC : 0;

      // Distance from pure white background (255,255,255), boosted by saturation so bright green tips stay solid
      const whiteness = minC / 255;
      let a = 1.0;
      if (whiteness > 0.78 && sat < 0.24) {
        const t = THREE.MathUtils.clamp((whiteness - 0.78) / 0.16, 0, 1);
        const satGuard = THREE.MathUtils.clamp((0.24 - sat) / 0.14, 0, 1);
        a = 1.0 - t * satGuard;
      }

      if (a <= 0.04) {
        alphaArr[i] = 0;
        data[idx] = fallbackRgb[0];
        data[idx + 1] = fallbackRgb[1];
        data[idx + 2] = fallbackRgb[2];
        data[idx + 3] = 0;
        lum[i] = 0.35;
      } else {
        // Un-premultiply edge pixels against white (255) so edges stay rich leaf-green with zero white fringe
        if (a < 0.99) {
          const invA = 1 / Math.max(0.2, a);
          data[idx] = Math.round(THREE.MathUtils.clamp((r - (1 - a) * 255) * invA, 0, 255));
          data[idx + 1] = Math.round(THREE.MathUtils.clamp((g - (1 - a) * 255) * invA, 0, 255));
          data[idx + 2] = Math.round(THREE.MathUtils.clamp((b - (1 - a) * 255) * invA, 0, 255));
        }
        const aByte = Math.round(THREE.MathUtils.clamp(a, 0, 1) * 255);
        alphaArr[i] = aByte;
        data[idx + 3] = aByte;
        lum[i] = (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255;
      }
    }

    // Step 2: 3-pass morphological RGB color dilation into alpha==0 pixels (eliminates mipmap halos!)
    const filled = new Uint8Array(total);
    for (let i = 0; i < total; i++) {
      if (alphaArr[i] > 28) filled[i] = 1;
    }
    for (let pass = 0; pass < 3; pass++) {
      const nextFilled = new Uint8Array(filled);
      for (let y = 1; y < size - 1; y++) {
        for (let x = 1; x < size - 1; x++) {
          const i = y * size + x;
          if (filled[i]) continue;
          let sumR = 0;
          let sumG = 0;
          let sumB = 0;
          let cnt = 0;
          const neighbors = [i - 1, i + 1, i - size, i + size];
          for (let k = 0; k < 4; k++) {
            const ni = neighbors[k];
            if (filled[ni]) {
              const nIdx = ni * 4;
              sumR += data[nIdx];
              sumG += data[nIdx + 1];
              sumB += data[nIdx + 2];
              cnt++;
            }
          }
          if (cnt > 0) {
            const idx = i * 4;
            data[idx] = Math.round(sumR / cnt);
            data[idx + 1] = Math.round(sumG / cnt);
            data[idx + 2] = Math.round(sumB / cnt);
            nextFilled[i] = 1;
          }
        }
      }
      filled.set(nextFilled);
    }

    ctx.putImageData(imgData, 0, 0);

    // Step 3: Build crisp 512px Sobel Normal Map for realistic leaf vein shading
    normalCanvas.width = size;
    normalCanvas.height = size;
    const nCtx = normalCanvas.getContext('2d')!;
    const nImg = nCtx.createImageData(size, size);
    const nOut = nImg.data;
    const sampleH = (x: number, y: number) =>
      lum[THREE.MathUtils.clamp(y, 0, size - 1) * size + THREE.MathUtils.clamp(x, 0, size - 1)];

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = y * size + x;
        const idx = i * 4;
        if (alphaArr[i] < 16) {
          nOut[idx] = 128;
          nOut[idx + 1] = 128;
          nOut[idx + 2] = 255;
          nOut[idx + 3] = 255;
          continue;
        }
        const tl = sampleH(x - 1, y - 1);
        const t = sampleH(x, y - 1);
        const tr = sampleH(x + 1, y - 1);
        const l = sampleH(x - 1, y);
        const r = sampleH(x + 1, y);
        const bl = sampleH(x - 1, y + 1);
        const b = sampleH(x, y + 1);
        const br = sampleH(x + 1, y + 1);

        const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * normalStrength;
        const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * normalStrength;
        const dz = 1.0;
        const inv = 1.0 / Math.hypot(dx, dy, dz);
        nOut[idx] = Math.round((-dx * inv * 0.5 + 0.5) * 255);
        nOut[idx + 1] = Math.round((-dy * inv * 0.5 + 0.5) * 255);
        nOut[idx + 2] = Math.round((dz * inv * 0.5 + 0.5) * 255);
        nOut[idx + 3] = 255;
      }
    }
    nCtx.putImageData(nImg, 0, 0);

    albedo.needsUpdate = true;
    normal.needsUpdate = true;
  };
  img.src = url;

  disposables.push(albedo, normal);
  return { albedo, normal };
}

/**
 * Generates a lush botanical spruce/pine needle frond cluster texture for
 * smooth, organic wind-swaying 3D conifers (zero ugly low-poly cones!).
 */
function createPineClusterTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = seededRandom(44109);
  ctx.clearRect(0, 0, size, size);

  const cx = size / 2;
  const cy = size / 2;

  // Radial organic pine bough twigs with dense layered needles
  for (let b = 0; b < 11; b++) {
    const baseAngle = (b / 11) * Math.PI * 2 + (rand() - 0.5) * 0.28;
    const len = 72 + rand() * 44;
    const x1 = cx + Math.cos(baseAngle) * len;
    const y1 = cy + Math.sin(baseAngle) * len;

    ctx.strokeStyle = '#2d241b';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x1, y1);
    ctx.stroke();

    const needles = 34;
    for (let n = 0; n < needles; n++) {
      const t = 0.12 + (n / needles) * 0.88;
      const nx = cx + (x1 - cx) * t;
      const ny = cy + (y1 - cy) * t;
      for (const side of [-1, 1]) {
        const na = baseAngle + side * (0.55 + rand() * 0.55);
        const nLen = (15 + rand() * 19) * (1.12 - t * 0.42);
        const g = Math.floor(42 + t * 34 + rand() * 20);
        const r = Math.floor(20 + t * 18 + rand() * 10);
        const bl = Math.floor(26 + t * 14 + rand() * 10);
        ctx.strokeStyle = `rgb(${r}, ${g}, ${bl})`;
        ctx.lineWidth = 2.0 + rand() * 1.1;
        ctx.beginPath();
        ctx.moveTo(nx, ny);
        ctx.lineTo(nx + Math.cos(na) * nLen, ny + Math.sin(na) * nLen);
        ctx.stroke();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a rich painted cluster of golden-emerald-autumn oak leaves for the
 * Emerald Grove Sacred Oak and autumn valley trees.
 */
function createOakClusterTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = seededRandom(88721);
  ctx.clearRect(0, 0, size, size);

  const palette = ['#d6a03b', '#b56e28', '#8d431b', '#5d7c30', '#486827', '#e0b84f'];

  for (let i = 0; i < 42; i++) {
    const r = Math.pow(rand(), 0.65) * 86;
    const ang = rand() * Math.PI * 2;
    const lx = size / 2 + Math.cos(ang) * r;
    const ly = size / 2 + Math.sin(ang) * r;
    const rot = rand() * Math.PI * 2;
    const sc = 0.58 + rand() * 0.65;

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(rot);
    ctx.scale(sc, sc);

    ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.bezierCurveTo(-12, 14, -18, 4, -10, -4);
    ctx.bezierCurveTo(-20, -10, -14, -22, 0, -26);
    ctx.bezierCurveTo(14, -22, 20, -10, 10, -4);
    ctx.bezierCurveTo(18, 4, 12, 14, 0, 22);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(28, 16, 8, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 228, 156, 0.35)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.lineTo(0, -20);
    ctx.stroke();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an individual botanical oak leaf texture for tumbling & ground-rustling leaves.
 */
function createSingleOakLeafTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  ctx.save();
  ctx.translate(size / 2, size / 2);
  const grad = ctx.createLinearGradient(0, -54, 0, 54);
  grad.addColorStop(0, '#e8bc52');
  grad.addColorStop(0.5, '#c47428');
  grad.addColorStop(1, '#753112');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 54);
  ctx.bezierCurveTo(-9, 46, -16, 38, -12, 31);
  ctx.bezierCurveTo(-28, 28, -36, 17, -22, 9);
  ctx.bezierCurveTo(-41, 4, -44, -11, -24, -16);
  ctx.bezierCurveTo(-37, -26, -31, -41, -13, -38);
  ctx.bezierCurveTo(-12, -51, 0, -58, 0, -58);
  ctx.bezierCurveTo(0, -58, 12, -51, 13, -38);
  ctx.bezierCurveTo(31, -41, 37, -26, 24, -16);
  ctx.bezierCurveTo(44, -11, 41, 4, 22, 9);
  ctx.bezierCurveTo(36, 17, 28, 28, 12, 31);
  ctx.bezierCurveTo(16, 38, 9, 46, 0, 54);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(34, 15, 6, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 232, 168, 0.45)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(0, 60);
  ctx.lineTo(0, -50);
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an aged medieval parchment page with compass rose & ink calligraphy.
 */
function createParchmentPageTexture(): THREE.CanvasTexture {
  const w = 192;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const rand = seededRandom(51932);
  ctx.clearRect(0, 0, w, h);

  const pad = 12;
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#d8c298');
  bg.addColorStop(0.55, '#b89a6c');
  bg.addColorStop(1, '#8c6e46');
  ctx.fillStyle = bg;
  ctx.fillRect(pad, pad, w - pad * 2, h - pad * 2);

  ctx.strokeStyle = 'rgba(62, 38, 16, 0.85)';
  ctx.lineWidth = 3;
  ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

  ctx.strokeStyle = 'rgba(155, 110, 38, 0.78)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(pad + 10, pad + 10, w - (pad + 10) * 2, h - (pad + 10) * 2);

  // Illuminated compass rose
  const cx = w / 2;
  const cy = 62;
  ctx.strokeStyle = 'rgba(110, 62, 18, 0.82)';
  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 19, cy + Math.sin(a) * 19);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(46, 28, 14, 0.72)';
  ctx.lineWidth = 1.8;
  for (let row = 0; row < 10; row++) {
    const y = 98 + row * 12;
    let x = pad + 20;
    const maxX = w - pad - 22 - (row === 9 ? 40 : rand() * 14);
    while (x < maxX) {
      const len = 10 + rand() * 24;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(Math.min(maxX, x + len), y + (rand() - 0.5) * 2);
      ctx.stroke();
      x += len + 6;
    }
  }

  // Crimson wax seal
  ctx.fillStyle = '#7c1a1a';
  ctx.beginPath();
  ctx.arc(w - 40, h - 38, 10, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an intricate glowing Gothic stained-glass rose window texture for the High Citadel.
 */
function createRoseWindowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);
  const bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, 118);
  bg.addColorStop(0, '#fff2c4');
  bg.addColorStop(0.45, '#f2a841');
  bg.addColorStop(0.82, '#a84718');
  bg.addColorStop(1, '#26140c');

  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, 118, 0, Math.PI * 2);
  ctx.fill();

  // Gothic stone mullions & tracery spokes
  ctx.strokeStyle = '#1b1614';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, cy, 116, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 74, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 32, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 32, cy + Math.sin(a) * 32);
    ctx.lineTo(cx + Math.cos(a) * 116, cy + Math.sin(a) * 116);
    ctx.stroke();

    const px = cx + Math.cos(a + Math.PI / 12) * 94;
    const py = cy + Math.sin(a + Math.PI / 12) * 94;
    ctx.beginPath();
    ctx.arc(px, py, 14, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an engraved glowing arcane rune circle for portals, shrines & hover rings.
 */
function createRuneCircleTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;
  ctx.clearRect(0, 0, size, size);

  ctx.strokeStyle = '#ffffff';
  ctx.shadowColor = '#ffffff';
  ctx.shadowBlur = 8;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(cx, cy, 110, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, 86, 0, Math.PI * 2);
  ctx.stroke();

  // Geometric runic glyphs around ring
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * 98, cy + Math.sin(a) * 98);
    ctx.rotate(a + Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.lineTo(0, 7);
    if (i % 3 === 0) {
      ctx.moveTo(-4, -3);
      ctx.lineTo(4, 2);
    } else if (i % 3 === 1) {
      ctx.moveTo(0, -6);
      ctx.lineTo(5, 0);
      ctx.lineTo(0, 5);
    } else {
      ctx.moveTo(-4, 4);
      ctx.lineTo(0, -5);
      ctx.lineTo(4, 4);
    }
    ctx.stroke();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a detailed botanical woodland fern frond texture for curved 3D fern clusters.
 */
function createWoodlandFernTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const cx = size / 2;

  // Central rachis stem tapering from bottom to tip
  const stemGrad = ctx.createLinearGradient(cx, size - 8, cx, 14);
  stemGrad.addColorStop(0, '#3e4a22');
  stemGrad.addColorStop(0.6, '#58722d');
  stemGrad.addColorStop(1, '#7a983e');
  ctx.strokeStyle = stemGrad;
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, size - 6);
  ctx.quadraticCurveTo(cx + 3, size * 0.48, cx, 14);
  ctx.stroke();

  // 16 paired serrated pinnae (leaflets) tapering smoothly toward the apex
  const pairs = 16;
  for (let i = 0; i < pairs; i++) {
    const t = i / (pairs - 1);
    const y = THREE.MathUtils.lerp(size - 26, 24, t);
    const env = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.96);
    const len = 14 + env * 86;
    const width = 5.5 + env * 8.5;

    for (const side of [-1, 1]) {
      const ang = -0.32 - t * 0.34;
      ctx.save();
      ctx.translate(cx, y);
      ctx.scale(side, 1);
      ctx.rotate(ang);

      const leafGrad = ctx.createLinearGradient(0, 0, len, 0);
      leafGrad.addColorStop(0, '#365222');
      leafGrad.addColorStop(0.55, '#4e762d');
      leafGrad.addColorStop(1, '#7ca242');

      ctx.fillStyle = leafGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(len * 0.25, -width, len * 0.72, -width * 0.72, len, 0);
      ctx.bezierCurveTo(len * 0.72, width * 0.62, len * 0.25, width * 0.85, 0, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(24, 38, 14, 0.42)';
      ctx.lineWidth = 1.0;
      ctx.stroke();

      ctx.strokeStyle = 'rgba(168, 206, 98, 0.32)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(2, 0);
      ctx.lineTo(len * 0.84, 0);
      ctx.stroke();

      ctx.restore();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createFantasyPbrLibrary(maxAnisotropy: number): FantasyPbrLibrary {
  const aniso = Math.min(8, Math.max(1, maxAnisotropy));
  const loader = new THREE.TextureLoader();
  const disposables: { dispose: () => void }[] = [];

  const stone = loadPbrSet(loader, stoneMasonryUrl, 2, 2, aniso, 2.4, 0.52, 0.9, disposables);
  const ground = loadPbrSet(loader, mossyMeadowUrl, 28, 30, aniso, 2.3, 0.72, 0.96, disposables);
  const bark = loadPbrSet(loader, ancientBarkUrl, 2, 4, aniso, 2.6, 0.72, 0.96, disposables);
  const metal = loadPbrSet(loader, forgedMetalUrl, 2, 2, aniso, 1.9, 0.16, 0.5, disposables);
  const pineFoliage = loadPbrSet(loader, pineFoliageUrl, 3, 3, aniso, 2.4, 0.62, 0.92, disposables);
  const oakFoliage = loadPbrSet(loader, oakFoliageUrl, 2.2, 2.2, aniso, 2.3, 0.56, 0.88, disposables);
  const oakSprig = loadAlphaKeyedFoliageSet(oakBranchSprigUrl, aniso, [52, 86, 28], 1.8, disposables);
  const pineSprig = loadAlphaKeyedFoliageSet(pineBranchSprigUrl, aniso, [34, 68, 28], 2.0, disposables);

  const pineCluster = createPineClusterTexture();
  const oakCluster = createOakClusterTexture();
  const singleOakLeaf = createSingleOakLeafTexture();
  const woodlandFern = createWoodlandFernTexture();
  const parchmentPage = createParchmentPageTexture();
  const roseWindow = createRoseWindowTexture();
  const runeCircle = createRuneCircleTexture();

  for (const t of [
    pineCluster,
    oakCluster,
    singleOakLeaf,
    woodlandFern,
    parchmentPage,
    roseWindow,
    runeCircle,
  ]) {
    t.anisotropy = aniso;
    disposables.push(t);
  }

  return {
    stone,
    ground,
    bark,
    metal,
    pineFoliage,
    oakFoliage,
    oakSprig,
    pineSprig,
    pineCluster,
    oakCluster,
    singleOakLeaf,
    woodlandFern,
    parchmentPage,
    roseWindow,
    runeCircle,
    dispose() {
      for (const d of disposables) d.dispose();
    },
  };
}
