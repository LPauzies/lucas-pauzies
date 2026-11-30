import * as THREE from 'three';

import stoneMasonryUrl from '../assets/images/stone_masonry_albedo_1796053302371.jpg';
import ancientBarkUrl from '../assets/images/ancient_bark_albedo_1796053304205.jpg';
import forgedMetalUrl from '../assets/images/forged_metal_albedo_1796053304961.jpg';
import mossyMeadowUrl from '../assets/images/mossy_meadow_albedo_1796060768644.jpg';
import pineFoliageUrl from '../assets/images/pine_foliage_albedo_1796060770242.jpg';
import oakFoliageUrl from '../assets/images/oak_foliage_albedo_1796060770189.jpg';
import oakBranchSprigUrl from '../assets/images/oak_branch_sprig_1796062549924.jpg';
import pineBranchSprigUrl from '../assets/images/pine_branch_sprig_1796062552306.jpg';
import alpineCliffRockUrl from '../assets/images/alpine_cliff_rock_1796082315062.jpg';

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
  cliffRock: PbrMaterialSet;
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
  tentCanvas: THREE.CanvasTexture;
  campRug: THREE.CanvasTexture;
  tacticalMap: THREE.CanvasTexture;
  cathedralDoor: PbrMaterialSet;
  d20Albedo: THREE.CanvasTexture;
  d20Emissive: THREE.CanvasTexture;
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
  const size = normalCanvas.width;
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = size;
  srcCanvas.height = size;
  const sCtx = srcCanvas.getContext('2d')!;
  sCtx.drawImage(img, 0, 0, size, size);
  const srcData = sCtx.getImageData(0, 0, size, size).data;

  const h = new Float32Array(size * size);
  for (let i = 0; i < size * size; i++) {
    const r = srcData[i * 4] / 255;
    const g = srcData[i * 4 + 1] / 255;
    const b = srcData[i * 4 + 2] / 255;
    h[i] = r * 0.299 + g * 0.587 + b * 0.114;
  }

  // IMPORTANT: Never reassign normalCanvas.width / roughCanvas.width after
  // THREE.CanvasTexture is created, because WebGL2 texStorage2D locks initial size!
  const nCtx = normalCanvas.getContext('2d')!;
  const nImg = nCtx.createImageData(size, size);
  const nOut = nImg.data;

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

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;
      const invLen = 1.0 / Math.hypot(dx, dy, dz);

      nOut[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      nOut[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      nOut[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      nOut[idx + 3] = 255;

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

function createPlaceholderCanvas(fill: string, size = 512): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, size, size);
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
  // Allocate at final 512x512 upfront so WebGL2 texStorage2D accepts live Sobel updates
  const normalCanvas = createPlaceholderCanvas('rgb(128,128,255)', 512);
  const roughCanvas = createPlaceholderCanvas('rgb(195,195,195)', 512);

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
 * Crucially allocates 512x512 upfront so WebGL2 texStorage2D never rejects the async upload!
 */
function loadAlphaKeyedFoliageSet(
  url: string,
  aniso: number,
  fallbackRgb: [number, number, number],
  normalStrength: number,
  disposables: { dispose: () => void }[]
): IsolatedFoliageSet {
  const size = 512;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const initCtx = albedoCanvas.getContext('2d')!;
  // Pre-paint a clean botanical sprig fallback on frame 0 so trees are never bald while loading
  initCtx.clearRect(0, 0, size, size);
  initCtx.strokeStyle = '#3b2c1e';
  initCtx.lineWidth = 8;
  initCtx.beginPath();
  initCtx.moveTo(size * 0.5, size * 0.96);
  initCtx.lineTo(size * 0.5, size * 0.18);
  initCtx.stroke();
  initCtx.fillStyle = `rgb(${fallbackRgb[0]}, ${fallbackRgb[1]}, ${fallbackRgb[2]})`;
  for (let i = 0; i < 14; i++) {
    const t = i / 13;
    const lx = size * (0.5 + Math.sin(i * 2.1) * (0.28 - t * 0.12));
    const ly = size * (0.82 - t * 0.68);
    initCtx.beginPath();
    initCtx.ellipse(lx, ly, 42, 24, (i % 2 === 0 ? -0.5 : 0.5), 0, Math.PI * 2);
    initCtx.fill();
  }

  const normalCanvas = createPlaceholderCanvas('rgb(128,128,255)', size);

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.anisotropy = aniso;

  const normal = new THREE.CanvasTexture(normalCanvas);
  normal.anisotropy = aniso;

  const img = new Image();
  img.onload = () => {
    const ctx = albedoCanvas.getContext('2d')!;
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(img, 0, 0, size, size);
    const imgData = ctx.getImageData(0, 0, size, size);
    const data = imgData.data;

    const total = size * size;
    const lum = new Float32Array(total);
    const alphaArr = new Uint8Array(total);

    // Step 1: Crisp white-background chroma & luminance alpha extraction + edge defringing
    for (let i = 0; i < total; i++) {
      const idx = i * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const chroma = maxC - minC;

      // Only discard near-white neutral studio background pixels (preserve bright sunlit green shoots!)
      let a = 1.0;
      if (minC > 214 && chroma < 38) {
        const wT = THREE.MathUtils.clamp((minC - 214) / 28, 0, 1);
        const cT = THREE.MathUtils.clamp((38 - chroma) / 22, 0, 1);
        a = 1.0 - wT * cT;
      }

      if (a <= 0.05) {
        alphaArr[i] = 0;
        data[idx] = fallbackRgb[0];
        data[idx + 1] = fallbackRgb[1];
        data[idx + 2] = fallbackRgb[2];
        data[idx + 3] = 0;
        lum[i] = 0.35;
      } else {
        if (a < 0.99) {
          const invA = 1 / Math.max(0.22, a);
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

    // Step 3: Build crisp 512px Sobel Normal Map WITHOUT resizing normalCanvas!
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

/**
 * Heavy woven medieval pavilion tent linen with deep burgundy & warm cream-gold
 * alternating sewn panels, linen warp/weft grain, weathering, and embroidered gold trim.
 */
function createTentCanvasTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = seededRandom(88421);

  // Alternating wide deep burgundy & warm antique cream-ochre sewn fabric panels
  const panelCount = 6;
  const panelW = size / panelCount;
  for (let p = 0; p < panelCount; p++) {
    const x0 = p * panelW;
    const isCrimson = p % 2 === 0;
    const grad = ctx.createLinearGradient(x0, 0, x0 + panelW, 0);
    if (isCrimson) {
      grad.addColorStop(0, '#4e151d');
      grad.addColorStop(0.18, '#6f1f29');
      grad.addColorStop(0.5, '#7c2530');
      grad.addColorStop(0.82, '#691c26');
      grad.addColorStop(1, '#471219');
    } else {
      grad.addColorStop(0, '#8d7453');
      grad.addColorStop(0.2, '#b99d76');
      grad.addColorStop(0.5, '#c8ad86');
      grad.addColorStop(0.8, '#b2956e');
      grad.addColorStop(1, '#846b4b');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(x0, 0, panelW + 1, size);

    // Stitched seam ridge + double-thread hem between panels
    ctx.strokeStyle = 'rgba(26, 12, 10, 0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x0, 0);
    ctx.lineTo(x0, size);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(218, 178, 104, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(x0 + 4, 0);
    ctx.lineTo(x0 + 4, size);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Fine horizontal & vertical heavy woven linen canvas grain
  ctx.fillStyle = 'rgba(20, 10, 8, 0.08)';
  for (let y = 0; y < size; y += 3) {
    ctx.fillRect(0, y, size, 1);
  }
  ctx.fillStyle = 'rgba(255, 240, 210, 0.045)';
  for (let x = 0; x < size; x += 4) {
    ctx.fillRect(x, 0, 1, size);
  }

  // Subtle natural weather mottling & bottom ground dampness
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle =
      rand() > 0.5 ? 'rgba(28, 16, 10, 0.05)' : 'rgba(235, 210, 170, 0.035)';
    ctx.beginPath();
    ctx.arc(rand() * size, rand() * size, 6 + rand() * 24, 0, Math.PI * 2);
    ctx.fill();
  }

  // Embroidered antique gold ornamental trim band along the lower hem
  const bandY = size * 0.87;
  ctx.fillStyle = '#2e1612';
  ctx.fillRect(0, bandY, size, 28);
  ctx.fillStyle = '#cfa252';
  ctx.fillRect(0, bandY + 3, size, 4);
  ctx.fillRect(0, bandY + 21, size, 4);
  ctx.fillStyle = '#e5bc6e';
  for (let x = 8; x < size; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, bandY + 8);
    ctx.lineTo(x + 8, bandY + 14);
    ctx.lineTo(x, bandY + 20);
    ctx.lineTo(x - 8, bandY + 14);
    ctx.closePath();
    ctx.fill();
  }

  // Dark weathered dampness right near the soil line
  const soilGrad = ctx.createLinearGradient(0, size * 0.92, 0, size);
  soilGrad.addColorStop(0, 'rgba(24, 18, 12, 0)');
  soilGrad.addColorStop(1, 'rgba(24, 18, 12, 0.42)');
  ctx.fillStyle = soilGrad;
  ctx.fillRect(0, size * 0.92, size, size * 0.08);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Ornate woven medieval/Oriental camp tapestry carpet (deep burgundy, royal indigo,
 * antique gold medallions, border motifs, and plush wool fiber texture).
 */
function createCampRugTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = seededRandom(55109);

  // Outer woven wool fringe border
  ctx.fillStyle = '#c8b48e';
  ctx.fillRect(0, 0, size, size);

  // Deep royal burgundy base field
  ctx.fillStyle = '#5e1a20';
  ctx.fillRect(16, 16, size - 32, size - 32);

  // Concentric woven Persian border frames
  ctx.strokeStyle = '#d4a652';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, size - 48, size - 48);

  ctx.fillStyle = '#1b2c3e';
  ctx.fillRect(34, 34, size - 68, size - 68);

  // Repeating geometric gold & terracotta border diamonds
  for (let i = 0; i < 12; i++) {
    const t = 52 + i * 37;
    for (const [bx, by] of [
      [t, 48],
      [t, size - 48],
      [48, t],
      [size - 48, t],
    ]) {
      ctx.fillStyle = i % 2 === 0 ? '#d8a84e' : '#b24b2c';
      ctx.beginPath();
      ctx.moveTo(bx, by - 9);
      ctx.lineTo(bx + 9, by);
      ctx.lineTo(bx, by + 9);
      ctx.lineTo(bx - 9, by);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Inner crimson sanctuary field
  ctx.strokeStyle = '#e0b768';
  ctx.lineWidth = 4;
  ctx.strokeRect(64, 64, size - 128, size - 128);
  ctx.fillStyle = '#6c1f24';
  ctx.fillRect(68, 68, size - 136, size - 136);

  // Corner floral spandrels
  ctx.fillStyle = '#1f364a';
  for (const [cx, cy] of [
    [68, 68],
    [size - 68, 68],
    [68, size - 68],
    [size - 68, size - 68],
  ]) {
    ctx.beginPath();
    ctx.arc(cx, cy, 46, 0, Math.PI * 2);
    ctx.fill();
  }

  // Central ornate star medallion
  const mid = size / 2;
  ctx.save();
  ctx.translate(mid, mid);
  for (let layer = 0; layer < 3; layer++) {
    const rOuter = 118 - layer * 28;
    const rInner = 82 - layer * 20;
    ctx.fillStyle = layer === 0 ? '#d8a64d' : layer === 1 ? '#1a2e42' : '#9c3424';
    ctx.beginPath();
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      const r = k % 2 === 0 ? rOuter : rInner;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#ebd08a';
  ctx.beginPath();
  ctx.arc(0, 0, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Tactile woven carpet thread noise across the whole rug
  for (let y = 0; y < size; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? 'rgba(0,0,0,0.09)' : 'rgba(255,240,210,0.05)';
    ctx.fillRect(0, y, size, 1);
  }
  for (let i = 0; i < 650; i++) {
    ctx.fillStyle =
      rand() > 0.5 ? 'rgba(18, 10, 8, 0.08)' : 'rgba(255, 232, 190, 0.06)';
    ctx.fillRect(rand() * size, rand() * size, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Illuminated medieval campaign & architecture parchment map resting on the camp desk.
 */
function createTacticalMapTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = seededRandom(40921);

  // Aged warm vellum parchment gradient
  const bg = ctx.createRadialGradient(256, 256, 40, 256, 256, 350);
  bg.addColorStop(0, '#e5cf9c');
  bg.addColorStop(0.7, '#d1b37a');
  bg.addColorStop(1, '#9e7d4b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Double ink cartographer border
  ctx.strokeStyle = '#4a321a';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, size - 40, size - 40);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(28, 28, size - 56, size - 56);

  // Hand-drawn winding blue-sepia river valley across the parchment
  ctx.strokeStyle = '#3d6370';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(90, 460);
  ctx.bezierCurveTo(180, 350, 320, 290, 260, 180);
  ctx.bezierCurveTo(220, 110, 340, 80, 410, 46);
  ctx.stroke();

  // Dashed crimson expedition trail & landmark rings
  ctx.strokeStyle = '#8b241c';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(110, 410);
  ctx.quadraticCurveTo(260, 280, 360, 110);
  ctx.stroke();
  ctx.setLineDash([]);

  for (const [mx, my] of [
    [135, 385],
    [225, 300],
    [290, 215],
    [355, 118],
  ]) {
    ctx.strokeStyle = '#7a1f18';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(mx, my, 12, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Ornate cartographer compass rose in lower-right corner
  ctx.save();
  ctx.translate(410, 405);
  ctx.strokeStyle = '#3b2412';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 38, 0, Math.PI * 2);
  ctx.stroke();
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    const len = k % 2 === 0 ? 44 : 24;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
    ctx.stroke();
  }
  ctx.restore();

  // Crimson wax seal stamp
  ctx.fillStyle = '#8f1b1b';
  ctx.beginPath();
  ctx.arc(100, 108, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c45238';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(100, 108, 15, 0, Math.PI * 2);
  ctx.stroke();

  // Subtle parchment aging speckles
  for (let i = 0; i < 260; i++) {
    ctx.fillStyle = 'rgba(72, 46, 20, 0.08)';
    ctx.fillRect(rand() * size, rand() * size, 2 + rand() * 3, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a photorealistic 512x512 aged dark oak Gothic cathedral door PBR set
 * (albedo + Sobel normal + roughness) with vertical planks, carved recessed pointed
 * panels, cross-rails, wood grain fibers, and forged iron rivet studs.
 */
function createCathedralDoorPbrSet(
  aniso: number,
  disposables: { dispose: () => void }[]
): PbrMaterialSet {
  const size = 512;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const ctx = albedoCanvas.getContext('2d')!;
  const rand = seededRandom(55913);

  // Rich weathered medieval oak plank base (5 vertical timber planks)
  const plankCount = 5;
  const plankW = size / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const x0 = p * plankW;
    const toneShift = (rand() - 0.5) * 14;
    const rBase = Math.round(62 + toneShift);
    const gBase = Math.round(39 + toneShift * 0.7);
    const bBase = Math.round(24 + toneShift * 0.45);
    const grad = ctx.createLinearGradient(x0, 0, x0 + plankW, 0);
    grad.addColorStop(0, `rgb(${rBase - 14}, ${gBase - 10}, ${bBase - 6})`);
    grad.addColorStop(0.15, `rgb(${rBase + 4}, ${gBase + 2}, ${bBase + 1})`);
    grad.addColorStop(0.55, `rgb(${rBase + 9}, ${gBase + 6}, ${bBase + 3})`);
    grad.addColorStop(0.88, `rgb(${rBase - 2}, ${gBase - 2}, ${bBase - 1})`);
    grad.addColorStop(1, `rgb(${rBase - 18}, ${gBase - 12}, ${bBase - 8})`);
    ctx.fillStyle = grad;
    ctx.fillRect(x0, 0, plankW + 1, size);

    // Fine vertical oak grain striations & knots
    for (let s = 0; s < 42; s++) {
      const gx = x0 + 3 + rand() * (plankW - 6);
      ctx.strokeStyle =
        rand() > 0.45 ? 'rgba(20, 10, 5, 0.24)' : 'rgba(130, 88, 52, 0.14)';
      ctx.lineWidth = 0.8 + rand() * 1.4;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.bezierCurveTo(
        gx + (rand() - 0.5) * 8,
        size * 0.33,
        gx + (rand() - 0.5) * 8,
        size * 0.66,
        gx + (rand() - 0.5) * 5,
        size
      );
      ctx.stroke();
    }

    // Deep bevel seam between planks
    ctx.fillStyle = 'rgba(12, 6, 3, 0.82)';
    ctx.fillRect(x0, 0, 3, size);
    ctx.fillStyle = 'rgba(138, 96, 58, 0.22)';
    ctx.fillRect(x0 + 3, 0, 2, size);
  }

  // Carved horizontal timber cross-rails (top, mid, bottom) with shadow bevels
  const rails = [
    { y: 18, h: 36 },
    { y: 248, h: 42 },
    { y: 454, h: 44 },
  ];
  for (const rail of rails) {
    ctx.fillStyle = 'rgba(14, 7, 3, 0.55)';
    ctx.fillRect(0, rail.y + rail.h, size, 8);
    const rg = ctx.createLinearGradient(0, rail.y, 0, rail.y + rail.h);
    rg.addColorStop(0, '#5a3922');
    rg.addColorStop(0.5, '#482b18');
    rg.addColorStop(1, '#2c180c');
    ctx.fillStyle = rg;
    ctx.fillRect(0, rail.y, size, rail.h);
    ctx.fillStyle = 'rgba(165, 118, 72, 0.26)';
    ctx.fillRect(0, rail.y, size, 3);
  }

  // Carved recessed Gothic pointed-arch decorative panels (upper & lower bays)
  const drawCarvedBay = (yTop: number, yBot: number, isPointed: boolean) => {
    const padX = 48;
    const panelW = size - padX * 2;
    ctx.save();
    ctx.beginPath();
    if (isPointed) {
      const springY = yTop + 56;
      ctx.moveTo(padX, yBot);
      ctx.lineTo(padX, springY);
      ctx.quadraticCurveTo(padX + 18, yTop + 12, size / 2, yTop);
      ctx.quadraticCurveTo(size - padX - 18, yTop + 12, size - padX, springY);
      ctx.lineTo(size - padX, yBot);
    } else {
      ctx.rect(padX, yTop, panelW, yBot - yTop);
    }
    ctx.closePath();

    // Recessed inner shadow fill
    ctx.fillStyle = 'rgba(16, 8, 4, 0.34)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(14, 7, 3, 0.85)';
    ctx.lineWidth = 7;
    ctx.stroke();

    // Inner chamfered wooden highlight molding
    ctx.strokeStyle = 'rgba(148, 102, 60, 0.42)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  };
  drawCarvedBay(72, 232, true);
  drawCarvedBay(306, 438, false);

  // Forged iron stud rivets along the rails & perimeter
  const studYs = [36, 269, 476];
  for (const sy of studYs) {
    for (let sx = 34; sx < size; sx += 56) {
      ctx.fillStyle = 'rgba(8, 4, 2, 0.72)';
      ctx.beginPath();
      ctx.arc(sx + 2, sy + 2, 8.5, 0, Math.PI * 2);
      ctx.fill();

      const sg = ctx.createRadialGradient(sx - 2, sy - 2, 1, sx, sy, 8);
      sg.addColorStop(0, '#6d737a');
      sg.addColorStop(0.55, '#2b2e33');
      sg.addColorStop(1, '#121316');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, 7.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Subtle weather darkening at the lower kickplate
  const dirtGrad = ctx.createLinearGradient(0, size * 0.78, 0, size);
  dirtGrad.addColorStop(0, 'rgba(12, 8, 5, 0)');
  dirtGrad.addColorStop(1, 'rgba(12, 8, 5, 0.42)');
  ctx.fillStyle = dirtGrad;
  ctx.fillRect(0, size * 0.78, size, size * 0.22);

  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = size;
  normalCanvas.height = size;
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  buildDerivedMapsFromImage(albedoCanvas, normalCanvas, roughCanvas, 2.8, 0.54, 0.92);

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.anisotropy = aniso;
  albedo.needsUpdate = true;

  const normal = new THREE.CanvasTexture(normalCanvas);
  normal.anisotropy = aniso;
  normal.needsUpdate = true;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.anisotropy = aniso;
  roughness.needsUpdate = true;

  disposables.push(albedo, normal, roughness);
  return { albedo, normal, roughness };
}

/**
 * Generates a 4x5 (1024x1280) high-resolution Dungeons & Dragons D20 die face atlas
 * (both metallic albedo + selective glowing gold emissive map) with engraved numerals
 * 1..20, authentic 6/9 orientation underlines, triangular gilded filigree trim, and a
 * subtle arcane crest accent on the iconic 20 face.
 */
function createD20AtlasTextures(
  aniso: number,
  disposables: { dispose: () => void }[]
): { albedo: THREE.CanvasTexture; emissive: THREE.CanvasTexture } {
  const cols = 4;
  const rows = 5;
  const cell = 256;
  const w = cols * cell; // 1024
  const h = rows * cell; // 1280

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = w;
  albedoCanvas.height = h;
  const aCtx = albedoCanvas.getContext('2d')!;

  const emissiveCanvas = document.createElement('canvas');
  emissiveCanvas.width = w;
  emissiveCanvas.height = h;
  const eCtx = emissiveCanvas.getContext('2d')!;

  const rand = seededRandom(202020);

  // Dark obsidian-bronze hammered metal base on albedo, pitch black on emissive
  aCtx.fillStyle = '#231d19';
  aCtx.fillRect(0, 0, w, h);
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, w, h);

  // Subtle hammered metallic grain speckles across albedo
  for (let i = 0; i < 1600; i++) {
    aCtx.fillStyle =
      rand() > 0.5 ? 'rgba(255, 224, 168, 0.045)' : 'rgba(8, 5, 4, 0.14)';
    aCtx.beginPath();
    aCtx.arc(rand() * w, rand() * h, 1.5 + rand() * 5.5, 0, Math.PI * 2);
    aCtx.fill();
  }

  // Exact equilateral triangle vertices inside each 256x256 cell matching UV mapping:
  // v0 = (0.50, 0.8821) -> canvas (128, 30.2)
  // v1 = (0.06, 0.12)   -> canvas (15.4, 225.3)
  // v2 = (0.94, 0.12)   -> canvas (240.6, 225.3)
  const apexX = cell * 0.5;
  const apexY = cell * (1 - 0.8821);
  const leftX = cell * 0.06;
  const rightX = cell * 0.94;
  const baseY = cell * (1 - 0.12);
  const centerX = cell * 0.5;
  const centerY = (apexY + baseY + baseY) / 3; // ~160.2

  for (let num = 1; num <= 20; num++) {
    const idx = num - 1;
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const ox = col * cell;
    const oy = row * cell;

    // 1. Subtle radial face shading inside each triangular facet
    aCtx.save();
    aCtx.translate(ox, oy);
    const facetGrad = aCtx.createRadialGradient(centerX, centerY, 8, centerX, centerY, 128);
    facetGrad.addColorStop(0, num === 20 ? '#3a2c1d' : '#2f2722');
    facetGrad.addColorStop(0.72, '#211b18');
    facetGrad.addColorStop(1, '#14100e');
    aCtx.fillStyle = facetGrad;
    aCtx.fillRect(0, 0, cell, cell);

    // 2. Inset engraved gold triangular filigree border (drawn on both albedo & emissive)
    const drawInsetTriangle = (
      ctx: CanvasRenderingContext2D,
      inset: number,
      strokeStyle: string,
      lineWidth: number
    ) => {
      const lx = THREE.MathUtils.lerp(leftX, centerX, inset);
      const rx = THREE.MathUtils.lerp(rightX, centerX, inset);
      const by = THREE.MathUtils.lerp(baseY, centerY, inset);
      const ay = THREE.MathUtils.lerp(apexY, centerY, inset);
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'miter';
      ctx.beginPath();
      ctx.moveTo(apexX, ay);
      ctx.lineTo(lx, by);
      ctx.lineTo(rx, by);
      ctx.closePath();
      ctx.stroke();
    };

    drawInsetTriangle(aCtx, 0.11, 'rgba(218, 174, 86, 0.72)', 3.0);
    drawInsetTriangle(aCtx, 0.17, 'rgba(182, 136, 56, 0.35)', 1.2);

    // 3. Engraved D&D serif numeral centered dead-on the triangle centroid
    const label = String(num);
    const fontSize = num >= 10 ? 74 : 84;
    aCtx.font = `700 ${fontSize}px Georgia, "Times New Roman", serif`;
    aCtx.textAlign = 'center';
    aCtx.textBaseline = 'middle';

    // Dark chiseled recess bevel shadow behind the gold inlay
    aCtx.fillStyle = 'rgba(8, 4, 2, 0.85)';
    aCtx.fillText(label, centerX + 2.5, centerY + 3.5);

    // Rich antique brushed gold fill
    const numGrad = aCtx.createLinearGradient(centerX, centerY - 40, centerX, centerY + 42);
    numGrad.addColorStop(0, '#fff2c4');
    numGrad.addColorStop(0.45, '#e8be64');
    numGrad.addColorStop(1, '#b8832c');
    aCtx.fillStyle = numGrad;
    aCtx.fillText(label, centerX, centerY);

    // Authentic D&D orientation bar under 6 and 9
    if (num === 6 || num === 9) {
      aCtx.fillStyle = '#ecc46a';
      aCtx.fillRect(centerX - 24, centerY + 43, 48, 5.5);
    }

    // Subtle heroic diamond pip above the Natural 20
    if (num === 20) {
      aCtx.fillStyle = '#ffe599';
      aCtx.beginPath();
      aCtx.moveTo(centerX, centerY - 62);
      aCtx.lineTo(centerX + 8, centerY - 52);
      aCtx.lineTo(centerX, centerY - 42);
      aCtx.lineTo(centerX - 8, centerY - 52);
      aCtx.closePath();
      aCtx.fill();
    }
    aCtx.restore();

    // 4. Mirror the engraved gold numerals & delicate border onto the emissive map
    eCtx.save();
    eCtx.translate(ox, oy);
    drawInsetTriangle(eCtx, 0.11, 'rgba(255, 196, 86, 0.42)', 2.4);
    eCtx.font = `700 ${fontSize}px Georgia, "Times New Roman", serif`;
    eCtx.textAlign = 'center';
    eCtx.textBaseline = 'middle';
    eCtx.shadowColor = '#ffaa28';
    eCtx.shadowBlur = 12;
    eCtx.fillStyle = num === 20 ? '#ffebaa' : '#ffd070';
    eCtx.fillText(label, centerX, centerY);
    if (num === 6 || num === 9) {
      eCtx.fillRect(centerX - 24, centerY + 43, 48, 5.5);
    }
    if (num === 20) {
      eCtx.beginPath();
      eCtx.moveTo(centerX, centerY - 62);
      eCtx.lineTo(centerX + 8, centerY - 52);
      eCtx.lineTo(centerX, centerY - 42);
      eCtx.lineTo(centerX - 8, centerY - 52);
      eCtx.closePath();
      eCtx.fill();
    }
    eCtx.restore();
  }

  const albedo = new THREE.CanvasTexture(albedoCanvas);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.anisotropy = aniso;
  albedo.needsUpdate = true;

  const emissive = new THREE.CanvasTexture(emissiveCanvas);
  emissive.colorSpace = THREE.SRGBColorSpace;
  emissive.anisotropy = aniso;
  emissive.needsUpdate = true;

  disposables.push(albedo, emissive);
  return { albedo, emissive };
}

export function createFantasyPbrLibrary(maxAnisotropy: number): FantasyPbrLibrary {
  const aniso = Math.min(8, Math.max(1, maxAnisotropy));
  const loader = new THREE.TextureLoader();
  const disposables: { dispose: () => void }[] = [];

  const stone = loadPbrSet(loader, stoneMasonryUrl, 2, 2, aniso, 2.4, 0.52, 0.9, disposables);
  const cliffRock = loadPbrSet(loader, alpineCliffRockUrl, 1, 1, aniso, 2.8, 0.68, 0.96, disposables);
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
  const tentCanvas = createTentCanvasTexture();
  const campRug = createCampRugTexture();
  const tacticalMap = createTacticalMapTexture();
  const cathedralDoor = createCathedralDoorPbrSet(aniso, disposables);
  const d20Atlas = createD20AtlasTextures(aniso, disposables);

  for (const t of [
    pineCluster,
    oakCluster,
    singleOakLeaf,
    woodlandFern,
    parchmentPage,
    roseWindow,
    runeCircle,
    tentCanvas,
    campRug,
    tacticalMap,
  ]) {
    t.anisotropy = aniso;
    disposables.push(t);
  }

  return {
    stone,
    cliffRock,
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
    tentCanvas,
    campRug,
    tacticalMap,
    cathedralDoor,
    d20Albedo: d20Atlas.albedo,
    d20Emissive: d20Atlas.emissive,
    dispose() {
      for (const d of disposables) d.dispose();
    },
  };
}
