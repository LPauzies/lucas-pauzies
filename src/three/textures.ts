import * as THREE from 'three';

export interface ProceduralTextureSet {
  plinthDialMap: THREE.CanvasTexture;
  brushedRoughnessMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  dispose: () => void;
}

export function createProceduralTextures(
  maxAnisotropy: number
): ProceduralTextureSet {
  const plinthDialMap = createPlinthDialTexture(maxAnisotropy);
  const brushedRoughnessMap = createBrushedMetalRoughnessTexture(maxAnisotropy);
  const contactShadowMap = createContactShadowTexture();

  return {
    plinthDialMap,
    brushedRoughnessMap,
    contactShadowMap,
    dispose: () => {
      plinthDialMap.dispose();
      brushedRoughnessMap.dispose();
      contactShadowMap.dispose();
    },
  };
}

function createPlinthDialTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Subtle concentric architectural rings
  const rings = [140, 235, 330, 425, 480];
  rings.forEach((radius, idx) => {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle =
      idx === 2 ? 'rgba(245, 158, 11, 0.34)' : 'rgba(184, 196, 214, 0.16)';
    ctx.lineWidth = idx === 2 ? 2.2 : 1.25;
    ctx.stroke();
  });

  // Precision radial graduations (72 ticks)
  for (let i = 0; i < 72; i++) {
    const angle = (i / 72) * Math.PI * 2;
    const major = i % 6 === 0;
    const innerR = major ? 395 : 412;
    const outerR = 425;

    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
    ctx.lineTo(cx + Math.cos(angle) * outerR, cy + Math.sin(angle) * outerR);
    ctx.strokeStyle = major
      ? 'rgba(245, 158, 11, 0.55)'
      : 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = major ? 2.4 : 1.2;
    ctx.stroke();
  }

  // 7 subtle radial axes matching the 7 orbital domains
  for (let i = 0; i < 7; i++) {
    const angle = (i / 7) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * 145, cy + Math.sin(angle) * 145);
    ctx.lineTo(cx + Math.cos(angle) * 475, cy + Math.sin(angle) * 475);
    ctx.strokeStyle = 'rgba(184, 196, 214, 0.14)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Inner engraved crosshairs
  ctx.beginPath();
  ctx.arc(cx, cy, 85, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.42)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createBrushedMetalRoughnessTexture(
  maxAnisotropy: number
): THREE.CanvasTexture {
  const width = 512;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#444444';
  ctx.fillRect(0, 0, width, height);

  // Horizontal brushed hairline streaks (linear data map)
  for (let y = 0; y < height; y++) {
    const shade = 52 + Math.floor(Math.sin(y * 0.45) * 12 + (y % 7) * 4);
    ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
    ctx.fillRect(0, y, width, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.04,
    size / 2,
    size / 2,
    size * 0.5
  );
  gradient.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
  gradient.addColorStop(0.45, 'rgba(0, 0, 0, 0.42)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0.0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
