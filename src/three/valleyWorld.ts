import * as THREE from 'three';
import type { FinishConfig } from '../data/portfolio';
import type { FantasyPbrLibrary } from './pbrAssets';
import {
  buildBroadleafTreeArchetype,
  buildLeafyShrubArchetype,
  buildMeadowGrassTuftGeometry,
  buildSpruceTreeArchetype,
} from './realisticTrees';
import type { WorldCollider } from './worldCollision';

export interface ValleyWorldRig {
  group: THREE.Group;
  riverMesh: THREE.Mesh;
  terrainMesh: THREE.Mesh;
  colliders: WorldCollider[];
  triggerWaterRipple: (worldPos: THREE.Vector3) => void;
  applyFinish: (finish: FinishConfig) => void;
  update: (params: {
    elapsed: number;
    delta: number;
    cameraPos: THREE.Vector3;
    magicIntensity: number;
    reducedMotion: boolean;
  }) => void;
  dispose: () => void;
}

/** Smooth meandering river center X coordinate as a function of world Z */
export function riverCenterX(z: number): number {
  return Math.sin(z * 0.032) * 4.8 + Math.cos(z * 0.015) * 2.1;
}

/** Half-width of the river surface at world Z */
export function riverHalfWidth(z: number): number {
  return 5.2 + Math.sin(z * 0.055 + 1.2) * 1.1;
}

/**
 * Deterministic smooth landmark clearings so every hero monument sits on a
 * natural level terrace overlooking the river.
 */
export const LANDMARK_CLEARINGS: { x: number; z: number; radius: number; targetY: number }[] = [
  { x: -7.8, z: -6, radius: 6.8, targetY: 0.72 }, // 01 River Camp
  { x: 11.4, z: -28, radius: 6.5, targetY: 1.05 }, // 02 Rune Portal
  { x: -10.8, z: -52, radius: 8.4, targetY: 1.15 }, // 03 Adamantine Forge
  { x: 12.2, z: -76, radius: 10.2, targetY: 1.2 }, // 04 Emerald Grove (Yggdrasil World Tree Sanctuary)
  { x: -10.4, z: -102, radius: 6.8, targetY: 1.55 }, // 05 Astral Prism Sanctuary
  { x: 0.0, z: -128, radius: 5.0, targetY: -1.8 }, // 06 Lantern Bridge (spans over river)
  { x: 10.6, z: -156, radius: 12.8, targetY: 3.15 }, // 07 High Citadel Overlook
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function hash2D(ix: number, iz: number): number {
  const s = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise2D(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2D(ix, iz);
  const b = hash2D(ix + 1, iz);
  const c = hash2D(ix, iz + 1);
  const d = hash2D(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

/** Multi-octave ridged multifractal alpine noise for sharp rocky mountain arêtes & glacial valleys */
function ridgedAlpineFbm(x: number, z: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.54;
  let freq = 1.0;
  let weight = 1.0;
  let px = x;
  let pz = z;
  for (let o = 0; o < octaves; o++) {
    const n = valueNoise2D(px * freq, pz * freq);
    let ridge = 1.0 - Math.abs(n * 2.0 - 1.0);
    ridge = ridge * ridge * weight;
    weight = THREE.MathUtils.clamp(ridge * 1.65, 0.25, 1.0);
    sum += ridge * amp;
    // Domain rotation between octaves eliminates grid-aligned stripes
    const rx = px * 0.80 - pz * 0.60 + 13.7;
    const rz = px * 0.60 + pz * 0.80 - 9.2;
    px = rx;
    pz = rz;
    freq *= 2.08;
    amp *= 0.48;
  }
  return sum;
}

/** Exact deterministic terrain elevation at any (x, z) world coordinate */
export function groundHeightAt(x: number, z: number): number {
  const rx = riverCenterX(z);
  const rw = riverHalfWidth(z);
  const distFromRiver = Math.abs(x - rx);

  // Smooth river canyon profile
  const bankFactor = smoothstep(rw * 0.72, rw * 1.78, distFromRiver);
  const valleyWall = smoothstep(20, 72, distFromRiver);
  const farPeaks = smoothstep(42, 114, distFromRiver);

  // Layered smooth organic hill harmonics across the habitable meadow banks
  const rollingHills =
    Math.sin(x * 0.065 + z * 0.042) * 1.25 +
    Math.cos(x * 0.041 - z * 0.058) * 1.1 +
    Math.sin(x * 0.13 + z * 0.11) * 0.42;

  // Sculpted ridged alpine valley walls & spurs (sharp natural ridges instead of sine blobs!)
  let ridgeHeight = 0;
  if (valleyWall > 0.0001) {
    const alpineA = ridgedAlpineFbm(x * 0.022 + 3.1, z * 0.022 - 1.7, 4);
    const alpineB = ridgedAlpineFbm(x * 0.046 - 5.4, z * 0.046 + 2.8, 3);
    ridgeHeight =
      valleyWall * (6.2 + alpineA * 14.5 + alpineB * 3.8) +
      farPeaks * (11.5 + Math.pow(alpineA, 1.35) * 32.0);
  }

  // Sculpted rocky alpine foothills closing the far northern horizon beyond the Belvédère Citadel
  let horizonBackdrop = 0;
  const northMask = smoothstep(-168, -220, z);
  if (northMask > 0.0001) {
    const northRidge = ridgedAlpineFbm(x * 0.026 + 7.2, z * 0.026 + 4.1, 4);
    horizonBackdrop = northMask * (12.0 + Math.pow(northRidge, 1.25) * 28.0);
  }

  const bankElevation = Math.max(2.18, 2.72 + rollingHills * 0.48);
  let y = -1.95 + bankFactor * bankElevation + ridgeHeight + horizonBackdrop;

  // Gently blend natural flat terraces around each landmark clearing
  for (let i = 0; i < LANDMARK_CLEARINGS.length; i++) {
    const c = LANDMARK_CLEARINGS[i];
    if (i === 5) continue; // Lantern Bridge spans over the sunken river itself
    const d = Math.hypot(x - c.x, z - c.z);
    if (d < c.radius * 1.85) {
      const blend = 1 - smoothstep(c.radius * 0.65, c.radius * 1.85, d);
      y = THREE.MathUtils.lerp(y, c.targetY, blend);
    }
  }

  return y;
}

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function createValleyWorld(
  pbr: FantasyPbrLibrary,
  initialFinish: FinishConfig
): ValleyWorldRig {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const colliders: WorldCollider[] = [];
  const rand = seededRandom(202607);

  // =========================================================================
  // 1. TWILIGHT SKY DOME + CRESCENT MOON + DRIFTING CLOUDS + TWINKLING STARS
  // =========================================================================
  const skyGeo = new THREE.SphereGeometry(330, 48, 32);
  const skyUniforms = {
    uTime: { value: 0 },
    uTopColor: { value: new THREE.Color(initialFinish.skyZenithHex) },
    uHorizonColor: { value: new THREE.Color(initialFinish.skyHorizonHex) },
    uAccentColor: { value: new THREE.Color(initialFinish.accentHex) },
    uFogColor: { value: new THREE.Color(initialFinish.fogHex) },
  };
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: skyUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uTopColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uAccentColor;
      uniform vec3 uFogColor;
      varying vec3 vDir;

      float hash(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.45);
        return fract(p.x * p.y);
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
          p = p * 2.04 + vec2(1.9, 5.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);

        // Rich multi-band atmospheric sunset/twilight gradient
        vec3 col = mix(uFogColor, uHorizonColor, smoothstep(0.0, 0.14, h));
        col = mix(col, uTopColor, smoothstep(0.08, 0.62, h));

        // Warm sunset glow hugging the northern valley horizon
        vec3 sunDir = normalize(vec3(-0.18, 0.14, -0.97));
        float sunAmt = max(0.0, dot(d, sunDir));
        col += uAccentColor * pow(sunAmt, 5.0) * 0.52 * smoothstep(0.55, 0.0, h);
        col += vec3(1.0, 0.72, 0.42) * pow(sunAmt, 24.0) * 0.48;

        // Soft volumetric drifting twilight cloud banks
        if (d.y > 0.02) {
          vec2 cloudUv = d.xz / (d.y + 0.18) * 1.15;
          float c1 = fbm(cloudUv + vec2(uTime * 0.012, -uTime * 0.008));
          float c2 = fbm(cloudUv * 2.1 - vec2(uTime * 0.018, uTime * 0.006));
          float cloudMask = smoothstep(0.46, 0.84, c1 * 0.68 + c2 * 0.32)
                          * smoothstep(0.02, 0.16, d.y)
                          * smoothstep(0.75, 0.25, d.y);
          vec3 cloudDark = mix(uTopColor * 0.85, uFogColor, 0.35);
          vec3 cloudLit = mix(uHorizonColor * 1.25, uAccentColor * 1.15, 0.45);
          vec3 cloudCol = mix(cloudDark, cloudLit, smoothstep(0.25, 0.85, sunAmt) * 0.72 + c2 * 0.28);
          col = mix(col, cloudCol, cloudMask * 0.72);
        }

        // Crisp luminous crescent moon overlooking the valley
        vec3 moonDir = normalize(vec3(0.24, 0.38, -0.89));
        float moonDist = length(d - moonDir);
        float moonHalo = exp(-moonDist * 14.0) * 0.26;
        float moonDisc = smoothstep(0.036, 0.032, moonDist);
        float moonCut = smoothstep(0.033, 0.029, length(d - normalize(moonDir + vec3(0.016, 0.007, 0.0))));
        float crescent = clamp(moonDisc - moonCut * 0.94, 0.0, 1.0);
        col += vec3(0.85, 0.92, 1.0) * moonHalo + vec3(1.0, 0.97, 0.88) * crescent * 1.35;

        // Crisp twinkling starfield in upper indigo zenith
        if (d.y > 0.18) {
          vec2 starGrid = floor(vec2(atan(d.x, d.z) * 52.0, d.y * 92.0));
          float sSeed = hash(starGrid);
          if (sSeed > 0.986) {
            vec2 f = fract(vec2(atan(d.x, d.z) * 52.0, d.y * 92.0)) - 0.5;
            float star = exp(-dot(f, f) * 48.0);
            float twinkle = 0.55 + 0.45 * sin(uTime * (2.2 + sSeed * 5.0) + sSeed * 60.0);
            col += vec3(0.92, 0.96, 1.0) * star * twinkle * smoothstep(0.18, 0.52, d.y) * 0.9;
          }
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  skyDome.frustumCulled = false;
  group.add(skyDome);
  disposables.push(skyGeo, skyMat);

  // =========================================================================
  // 2. SMOOTH SCULPTED 3D RIVER VALLEY TERRAIN (Photorealistic Forest Floor PBR)
  // =========================================================================
  const WATER_LEVEL = -0.26;
  const terrainW = 240;
  const terrainD = 260;
  const terrainSegX = 160;
  const terrainSegZ = 176;
  const terrainZOffset = -90;
  const terrainGeo = new THREE.PlaneGeometry(terrainW, terrainD, terrainSegX, terrainSegZ);
  terrainGeo.rotateX(-Math.PI / 2);
  terrainGeo.translate(0, 0, terrainZOffset);

  const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
  const terrainHeights = new Float32Array(posAttr.count);
  const colors = new Float32Array(posAttr.count * 3);
  const cTmp = new THREE.Color();
  const cBed = new THREE.Color(0x4b5c5c);
  const cBank = new THREE.Color(0x9ca688);
  const cForest = new THREE.Color(0xe2ead4);
  const cCliff = new THREE.Color(0x9ea5b0);

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = groundHeightAt(x, z);
    posAttr.setY(i, y);
    terrainHeights[i] = y;

    const distRiver = Math.abs(x - riverCenterX(z));
    const rw = riverHalfWidth(z);
    if (y < -0.55) {
      cTmp.copy(cBed);
    } else if (distRiver < rw * 1.45) {
      cTmp.copy(cBank).lerp(cForest, smoothstep(rw * 0.9, rw * 1.45, distRiver));
    } else if (y > 6.5) {
      cTmp.copy(cForest).lerp(cCliff, smoothstep(6.5, 16.0, y));
    } else {
      cTmp.copy(cForest);
    }
    colors[i * 3] = cTmp.r;
    colors[i * 3 + 1] = cTmp.g;
    colors[i * 3 + 2] = cTmp.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();

  // Exact barycentric height lookup on the rendered terrain mesh triangles so water
  // depth matches the visible riverbank geometry with zero seam or offset.
  const gridX1 = terrainSegX + 1;
  const sampleTerrainMeshHeight = (wx: number, wz: number): number => {
    const gx = ((wx + terrainW * 0.5) / terrainW) * terrainSegX;
    const gz = ((wz - (terrainZOffset - terrainD * 0.5)) / terrainD) * terrainSegZ;
    const ix = Math.max(0, Math.min(terrainSegX - 1, Math.floor(gx)));
    const iz = Math.max(0, Math.min(terrainSegZ - 1, Math.floor(gz)));
    const fx = THREE.MathUtils.clamp(gx - ix, 0, 1);
    const fz = THREE.MathUtils.clamp(gz - iz, 0, 1);
    const hA = terrainHeights[iz * gridX1 + ix];
    const hD = terrainHeights[iz * gridX1 + (ix + 1)];
    const hB = terrainHeights[(iz + 1) * gridX1 + ix];
    const hC = terrainHeights[(iz + 1) * gridX1 + (ix + 1)];
    if (fx + fz <= 1) {
      return hA + fx * (hD - hA) + fz * (hB - hA);
    }
    return hC + (1 - fx) * (hB - hC) + (1 - fz) * (hD - hC);
  };

  // O(1) surface normal lookup on the already-computed terrain height grid (eliminates ~16,000 noise calls!)
  const terrainNormalAt = (x: number, z: number, out: THREE.Vector3): THREE.Vector3 => {
    const eps = 0.4;
    const hL = sampleTerrainMeshHeight(x - eps, z);
    const hR = sampleTerrainMeshHeight(x + eps, z);
    const hD = sampleTerrainMeshHeight(x, z - eps);
    const hU = sampleTerrainMeshHeight(x, z + eps);
    return out.set(hL - hR, 2.0 * eps, hD - hU).normalize();
  };

  const terrainSeasonUniforms = {
    uSnowAmount: { value: initialFinish.snowAmount },
    uStoneMap: { value: pbr.cliffRock.albedo },
  };

  const terrainMat = new THREE.MeshStandardMaterial({
    map: pbr.ground.albedo,
    normalMap: pbr.ground.normal,
    normalScale: new THREE.Vector2(1.45, 1.45),
    roughnessMap: pbr.ground.roughness,
    roughness: 0.9,
    metalness: 0.02,
    vertexColors: true,
    color: initialFinish.groundTintHex,
  });

  // Photorealistic triplanar cliff + meadow + alpine snow terrain shader:
  // ZERO stretched planar UVs on steep mountain walls! Projects crisp granite stone
  // texture & geological strata via world-space triplanar blending on cliffs & peaks,
  // dampens stretched planar grass normals on rock faces, and wraps alpine snowfields!
  terrainMat.onBeforeCompile = (shader) => {
    shader.uniforms.uSnowAmount = terrainSeasonUniforms.uSnowAmount;
    shader.uniforms.uStoneMap = terrainSeasonUniforms.uStoneMap;
    shader.vertexShader =
      'varying vec3 vTerrainWorldPos;\nvarying vec3 vTerrainWorldNorm;\n' +
      shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      /* glsl */ `
      #include <worldpos_vertex>
      vTerrainWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
      vTerrainWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
      `
    );
    shader.fragmentShader =
      'uniform float uSnowAmount;\nuniform sampler2D uStoneMap;\nvarying vec3 vTerrainWorldPos;\nvarying vec3 vTerrainWorldNorm;\n' +
      /* glsl */ `
      vec3 sampleTriplanarRock(sampler2D tex, vec3 wp, vec3 wn, float scale) {
        vec3 bw = pow(abs(wn), vec3(4.0));
        bw /= max(bw.x + bw.y + bw.z, 0.0001);
        vec3 tx = texture2D(tex, wp.zy * scale).rgb;
        vec3 ty = texture2D(tex, wp.xz * scale).rgb;
        vec3 tz = texture2D(tex, wp.xy * scale).rgb;
        return tx * bw.x + ty * bw.y + tz * bw.z;
      }
      ` +
      shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      /* glsl */ `
      #include <color_fragment>
      vec3 wn = normalize(vTerrainWorldNorm);
      float slope = 1.0 - clamp(wn.y, 0.0, 1.0);

      // Multi-scale macro organic forest floor variation to eliminate repetitive tiling
      float macroA = sin(vTerrainWorldPos.x * 0.085 + vTerrainWorldPos.z * 0.072)
                   * cos(vTerrainWorldPos.x * 0.048 - vTerrainWorldPos.z * 0.095);
      float macroB = sin(vTerrainWorldPos.x * 0.24 - vTerrainWorldPos.z * 0.19) * 0.5 + 0.5;
      diffuseColor.rgb *= (0.88 + macroA * 0.14 + macroB * 0.08);

      // True world-space triplanar alpine granite rock + geological strata on steep walls & high crags (ZERO UV stretch!)
      float rockMask = clamp(
        smoothstep(0.14, 0.36, slope) + smoothstep(13.5, 27.0, vTerrainWorldPos.y) * smoothstep(0.05, 0.22, slope),
        0.0,
        1.0
      );
      if (rockMask > 0.005) {
        vec3 rockDetail = sampleTriplanarRock(uStoneMap, vTerrainWorldPos, wn, 0.075);
        vec3 rockMacro  = sampleTriplanarRock(uStoneMap, vTerrainWorldPos + vec3(19.3, 4.7, 11.1), wn, 0.022);
        float strataWarp = sin(vTerrainWorldPos.x * 0.055 + vTerrainWorldPos.z * 0.048) * 2.8;
        float strata = 0.86 + 0.14 * sin((vTerrainWorldPos.y + strataWarp) * 0.75)
                             + 0.08 * cos((vTerrainWorldPos.y * 1.6 - strataWarp * 0.5));
        // Natural alpine granite rock albedo directly from photorealistic scan + subtle strata relief
        vec3 alpineRock = mix(rockMacro, rockDetail, 0.65) * 1.18 * strata;
        // Subtle mossy lichen staining along lower cliff talus ledges
        float ledgeMoss = smoothstep(0.55, 0.82, wn.y) * (1.0 - smoothstep(12.0, 24.0, vTerrainWorldPos.y));
        alpineRock = mix(alpineRock, vec3(0.22, 0.29, 0.18), ledgeMoss * 0.36);
        diffuseColor.rgb = mix(diffuseColor.rgb, alpineRock, rockMask * 0.96);
      }

      // Damp dark riverbed gravel & wet shoreline band hugging the exact waterline (y = -0.26)
      float wetBank = 1.0 - smoothstep(-0.34, 0.16, vTerrainWorldPos.y);
      float bedPebble = 0.86 + 0.24 * sin(vTerrainWorldPos.x * 3.8 + vTerrainWorldPos.z * 3.1)
                                    * cos(vTerrainWorldPos.z * 4.4 - vTerrainWorldPos.x * 2.7);
      vec3 wetGravelCol = vec3(0.15, 0.18, 0.17) * bedPebble;
      diffuseColor.rgb = mix(diffuseColor.rgb, wetGravelCol, wetBank * 0.68);

      // Permanent high-altitude alpine snowfields on upper ridges + seasonal winter valley snow blanket
      float snowNoise = sin(vTerrainWorldPos.x * 0.14 + vTerrainWorldPos.z * 0.11) * 0.12
                      + cos(vTerrainWorldPos.x * 0.29 - vTerrainWorldPos.z * 0.24) * 0.06;
      float highAltSnow = smoothstep(18.5, 31.0, vTerrainWorldPos.y + snowNoise * 16.0)
                        * smoothstep(0.44, 0.76, wn.y + snowNoise);
      float winterSnow = uSnowAmount
                       * smoothstep(0.60, 0.86, wn.y + snowNoise)
                       * smoothstep(-0.08, 0.34, vTerrainWorldPos.y);
      float totalSnow = clamp(max(winterSnow, highAltSnow * 0.92), 0.0, 0.96);
      vec3 snowCol = mix(vec3(0.75, 0.83, 0.93), vec3(0.96, 0.98, 1.0), clamp(wn.y, 0.0, 1.0));
      diffuseColor.rgb = mix(diffuseColor.rgb, snowCol, totalSnow);
      `
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <normal_fragment_maps>',
      /* glsl */ `
      #ifdef USE_NORMALMAP_OBJECTSPACE
        normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
        #ifdef FLIP_SIDED
          normal = - normal;
        #endif
        #ifdef DOUBLE_SIDED
          normal = normal * faceDirection;
        #endif
        normal = normalize( normalMatrix * normal );
      #elif defined( USE_NORMALMAP_TANGENTSPACE )
        vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
        // Fade out top-down planar grass normal map on steep rocky mountain cliffs so it never stretches!
        float cliffNormFade = 1.0 - smoothstep(0.14, 0.38, 1.0 - clamp(normalize(vTerrainWorldNorm).y, 0.0, 1.0));
        mapN.xy *= normalScale * mix(0.18, 1.0, cliffNormFade);
        normal = normalize( tbn * mapN );
      #endif
      `
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <roughnessmap_fragment>',
      /* glsl */ `
      #include <roughnessmap_fragment>
      // Glossy damp sheen on wet riverbanks just above & below the water edge
      float wetSheen = (1.0 - smoothstep(-0.30, 0.14, vTerrainWorldPos.y))
                     * smoothstep(-0.65, -0.26, vTerrainWorldPos.y);
      roughnessFactor = mix(roughnessFactor, 0.28, wetSheen * 0.78);
      `
    );
  };

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  group.add(terrainMesh);
  disposables.push(terrainGeo, terrainMat);

  // =========================================================================
  // 2B. MONUMENTAL 360° DISTANT ALPINE MOUNTAIN MASSIF RANGE
  //     High-Resolution Ridged Glacial Peaks + True Triplanar Granite Strata +
  //     Sub-Alpine Timberline + Wind-Swept Snowcaps + Atmospheric Aerial Haze
  // =========================================================================
  const angSegs = 220;
  const radSegs = 26;
  const mtnPositions = new Float32Array((angSegs + 1) * (radSegs + 1) * 3);
  const mtnIndices: number[] = [];
  const centerZ = -92;

  for (let r = 0; r <= radSegs; r++) {
    const rf = r / radSegs; // 0 = inner foothill skirt -> 1 = far glacial horizon ridge
    // Elliptical alpine massif encircling the entire 200m valley seamlessly
    const radX = THREE.MathUtils.lerp(94, 215, rf);
    const radZ = THREE.MathUtils.lerp(116, 232, rf);

    // Dual-range mountain silhouette envelope: foreground rugged massif + towering high peaks behind!
    const innerRangeEnv = Math.sin(THREE.MathUtils.clamp(rf * 1.85, 0, 1) * Math.PI);
    const outerRangeEnv = Math.sin(THREE.MathUtils.clamp((rf - 0.22) / 0.78, 0, 1) * Math.PI);
    const skirtDrop = rf < 0.12 ? -10.0 * (1.0 - rf / 0.12) : 0.0;
    const outerDrop = rf > 0.90 ? -14.0 * ((rf - 0.90) / 0.10) : 0.0;

    for (let a = 0; a <= angSegs; a++) {
      const af = a / angSegs;
      const theta = af * Math.PI * 2;
      const wx = Math.cos(theta) * radX;
      const wz = centerZ + Math.sin(theta) * radZ;

      // Towering cathedral alpine massif especially framing the northern skyline behind the Citadel (-Z)
      const northFocus = 0.72 + 0.56 * Math.max(0, -Math.sin(theta));
      const sideDrama = 0.82 + 0.34 * Math.abs(Math.cos(theta));

      // Multi-octave ridged multifractal alpine peaks with sharp glacial arêtes & cirques
      const macroRidge = ridgedAlpineFbm(wx * 0.0145 + 11.4, wz * 0.0145 - 6.8, 5);
      const sharpPeak = Math.pow(Math.max(0, macroRidge), 1.42);
      const secondarySpur = ridgedAlpineFbm(wx * 0.032 - 3.9, wz * 0.032 + 9.1, 3);
      const valleyCarve = valueNoise2D(wx * 0.009 + 2.1, wz * 0.009 - 4.3);

      const peakHeight =
        (innerRangeEnv * (22.0 + sharpPeak * 44.0) +
          outerRangeEnv * (34.0 + sharpPeak * 76.0) +
          secondarySpur * 11.0 * (0.35 + 0.65 * outerRangeEnv)) *
          northFocus *
          sideDrama *
          (0.68 + valleyCarve * 0.52) +
        skirtDrop +
        outerDrop;

      const idx = (r * (angSegs + 1) + a) * 3;
      mtnPositions[idx] = wx;
      mtnPositions[idx + 1] = peakHeight;
      mtnPositions[idx + 2] = wz;
    }
  }

  for (let r = 0; r < radSegs; r++) {
    for (let a = 0; a < angSegs; a++) {
      const i0 = r * (angSegs + 1) + a;
      const i1 = i0 + 1;
      const i2 = i0 + (angSegs + 1);
      const i3 = i2 + 1;
      // Outward-and-upward facing winding toward the valley center
      mtnIndices.push(i0, i1, i2, i1, i3, i2);
    }
  }

  const distantMtnGeo = new THREE.BufferGeometry();
  distantMtnGeo.setAttribute('position', new THREE.BufferAttribute(mtnPositions, 3));
  distantMtnGeo.setIndex(mtnIndices);
  distantMtnGeo.computeVertexNormals();

  const alpineUniforms = {
    uStoneMap: { value: pbr.cliffRock.albedo },
    uHorizonColor: { value: new THREE.Color(initialFinish.skyHorizonHex) },
    uFogColor: { value: new THREE.Color(initialFinish.fogHex) },
    uSunColor: { value: new THREE.Color(initialFinish.sunLightHex) },
    uPineColor: { value: new THREE.Color(initialFinish.pineTintHex) },
    uSnowAmount: { value: initialFinish.snowAmount },
    uCameraPos: { value: new THREE.Vector3() },
  };

  const distantMtnMat = new THREE.ShaderMaterial({
    uniforms: alpineUniforms,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uStoneMap;
      uniform vec3 uHorizonColor;
      uniform vec3 uFogColor;
      uniform vec3 uSunColor;
      uniform vec3 uPineColor;
      uniform float uSnowAmount;
      uniform vec3 uCameraPos;

      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise2(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
          mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      vec3 triplanarStone(vec3 wp, vec3 wn, float sc) {
        vec3 bw = pow(abs(wn), vec3(4.0));
        bw /= max(bw.x + bw.y + bw.z, 0.0001);
        vec3 tx = texture2D(uStoneMap, wp.zy * sc).rgb;
        vec3 ty = texture2D(uStoneMap, wp.xz * sc).rgb;
        vec3 tz = texture2D(uStoneMap, wp.xy * sc).rgb;
        return tx * bw.x + ty * bw.y + tz * bw.z;
      }

      void main() {
        vec3 n = normalize(vWorldNormal);
        // Ensure upward-facing normal orientation regardless of winding
        if (!gl_FrontFacing) n = -n;

        float h = vWorldPos.y;
        float slope = 1.0 - clamp(n.y, 0.0, 1.0);

        // Crisp multi-scale triplanar alpine granite + tilted geological sedimentary strata (ZERO texture stretch!)
        vec3 stoneHi  = triplanarStone(vWorldPos, n, 0.042);
        vec3 stoneLo  = triplanarStone(vWorldPos + vec3(31.0, 7.0, 17.0), n, 0.013);
        float strataBend = (noise2(vWorldPos.xz * 0.018) - 0.5) * 14.0;
        float strataBand = 0.84 + 0.16 * sin((h + strataBend) * 0.38)
                         + 0.09 * cos((h * 1.05 - strataBend * 0.5));
        float cragNoise = noise2(vWorldPos.xz * 0.065);

        // 1. Photorealistic weathered alpine granite & slate massif face
        vec3 rockAlbedo = mix(stoneLo, stoneHi, 0.62) * vec3(1.18, 1.15, 1.18) * strataBand;

        // 2. Lower sub-alpine evergreen pine-forest timberline belt (blends smoothly with valley pines!)
        float timberline = (1.0 - smoothstep(14.0, 32.0, h + cragNoise * 12.0))
                         * (1.0 - smoothstep(0.32, 0.56, slope));
        vec3 pineBelt = vec3(0.11, 0.18, 0.13) * mix(vec3(1.0), uPineColor * 1.15, 0.65)
                      * (0.76 + 0.36 * noise2(vWorldPos.xz * 0.14));
        vec3 albedo = mix(rockAlbedo, pineBelt, timberline * 0.88);

        // 3. Glacial alpine snowcaps, snow-filled couloirs & windswept summit ridges
        float snowLine = mix(33.0, 14.0, uSnowAmount);
        float snowHeightMask = smoothstep(snowLine - 10.0, snowLine + 16.0, h + (cragNoise - 0.5) * 18.0);
        // Steep sheer vertical cliff faces shed snow so dark jagged granite pokes dramatically through!
        float snowSlopeMask = smoothstep(0.34, 0.72, n.y + (cragNoise - 0.5) * 0.26);
        float snowMask = clamp(snowHeightMask * snowSlopeMask * 1.15, 0.0, 0.96);
        // Subtle wind-carved snow texture variation
        vec3 snowTint = mix(vec3(0.76, 0.84, 0.95), vec3(0.98, 0.98, 1.0), 0.45 + 0.55 * stoneHi.r);
        albedo = mix(albedo, snowTint, snowMask);

        // 4. Cinematic Golden-Hour Directional Sun + Cool Alpine Sky Bounce + Warm Alpenglow
        vec3 sunDir = normalize(vec3(-0.48, 0.52, -0.71));
        float ndl = max(dot(n, sunDir), 0.0);
        // Soft wrapped diffuse + crisp rock facet specular highlight on snow
        float shadowWrap = smoothstep(-0.18, 0.82, dot(n, sunDir));
        vec3 skyShadowCol = mix(vec3(0.24, 0.30, 0.44), uFogColor * 0.82, 0.45);
        vec3 litSunCol = mix(uSunColor, vec3(1.0, 0.86, 0.68), 0.35) * 1.38;

        vec3 litCol = albedo * (skyShadowCol * (0.48 + 0.32 * clamp(n.y, 0.0, 1.0)) + litSunCol * shadowWrap * 0.95);
        // Warm golden alpenglow grazing the highest snow-capped peaks
        float alpenglow = smoothstep(38.0, 82.0, h) * snowMask * pow(ndl, 1.4);
        litCol += vec3(1.0, 0.74, 0.46) * alpenglow * 0.28;

        // 5. True Atmospheric Aerial Perspective & Soft Valley Mist Blending into Sky Horizon
        float dist = length(vWorldPos - uCameraPos);
        float distHaze = 1.0 - exp(-pow(max(0.0, dist - 75.0) * 0.0052, 1.35));
        // Soft valley cloud/mist bank hugging the lower mountain bases
        float lowMist = (1.0 - smoothstep(-2.0, 36.0, h)) * 0.42;
        float hazeAmt = clamp(max(distHaze * 0.86, lowMist), 0.0, 0.92);

        vec3 viewDir = normalize(vWorldPos - uCameraPos);
        float sunScatter = pow(max(dot(viewDir, normalize(vec3(-0.18, 0.22, -0.96))), 0.0), 4.0);
        vec3 aerialCol = mix(uFogColor, uHorizonColor, clamp(0.45 + smoothstep(10.0, 75.0, h) * 0.45, 0.0, 1.0));
        aerialCol += vec3(1.0, 0.82, 0.58) * sunScatter * 0.22;

        vec3 finalCol = mix(litCol, aerialCol, hazeAmt);
        gl_FragColor = vec4(finalCol, 1.0);
      }
    `,
  });

  const distantMountainsMesh = new THREE.Mesh(distantMtnGeo, distantMtnMat);
  distantMountainsMesh.frustumCulled = false;
  group.add(distantMountainsMesh);
  disposables.push(distantMtnGeo, distantMtnMat);

  // =========================================================================
  // 3. TRUE 3D FLOWING REFLECTIVE RIVER (Exact Terrain-Depth Shoreline Feathering)
  // =========================================================================
  const riverSegZ = 180;
  const riverSegX = 36;
  const riverZStart = 36;
  const riverZEnd = -196;
  const riverGeo = new THREE.BufferGeometry();
  const rVerts: number[] = [];
  const rFlowPos: number[] = [];
  const rDepths: number[] = [];
  const rIndices: number[] = [];

  for (let iz = 0; iz <= riverSegZ; iz++) {
    const vz = iz / riverSegZ;
    const z = THREE.MathUtils.lerp(riverZStart, riverZEnd, vz);
    const cx = riverCenterX(z);
    // Extend comfortably past both banks so hardware depth + true depth feathering define the shore
    const hw = riverHalfWidth(z) * 2.05;
    for (let ix = 0; ix <= riverSegX; ix++) {
      const vx = ix / riverSegX;
      const acrossM = (vx - 0.5) * 2 * hw;
      const x = cx + acrossM;
      const terrainY = sampleTerrainMeshHeight(x, z);
      const waterDepth = WATER_LEVEL - terrainY;
      rVerts.push(x, WATER_LEVEL, z);
      rFlowPos.push(acrossM, -z);
      rDepths.push(waterDepth);
    }
  }
  for (let iz = 0; iz < riverSegZ; iz++) {
    for (let ix = 0; ix < riverSegX; ix++) {
      const a = iz * (riverSegX + 1) + ix;
      const b = a + 1;
      const c = a + (riverSegX + 1);
      const d = c + 1;
      // Upward-facing (+Y) counter-clockwise winding order since Z decreases from +36 to -196
      rIndices.push(a, b, c, b, d, c);
    }
  }
  riverGeo.setAttribute('position', new THREE.Float32BufferAttribute(rVerts, 3));
  riverGeo.setAttribute('aFlowPos', new THREE.Float32BufferAttribute(rFlowPos, 2));
  riverGeo.setAttribute('aDepth', new THREE.Float32BufferAttribute(rDepths, 1));
  riverGeo.setIndex(rIndices);
  riverGeo.computeVertexNormals();

  const riverUniforms = {
    uTime: { value: 0 },
    uDeepColor: { value: new THREE.Color(initialFinish.waterDeepHex) },
    uShallowColor: { value: new THREE.Color(initialFinish.waterGlowHex) },
    uSkyReflect: { value: new THREE.Color(initialFinish.skyHorizonHex).lerp(new THREE.Color(0x98bdd6), 0.42) },
    uAccentColor: { value: new THREE.Color(initialFinish.accentHex) },
    uFogColor: { value: new THREE.Color(initialFinish.fogHex) },
    uFogDensity: { value: 0.0056 },
    uRipplePos: { value: new THREE.Vector3(0, WATER_LEVEL, -10) },
    uRippleTime: { value: 15.0 },
    uMagic: { value: 0.3 },
  };

  const riverMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: riverUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute vec2 aFlowPos;
      attribute float aDepth;
      varying vec2 vFlowPos;
      varying float vDepth;
      varying vec3 vWorldPos;

      void main() {
        vFlowPos = aFlowPos;
        vDepth = aDepth;
        vec3 p = position;
        // Dampen vertical wave height smoothly to 0 at the shoreline so water never clips or saws into banks
        float shoreCalm = smoothstep(0.0, 0.58, aDepth);
        float wave = (sin(aFlowPos.y * 0.85 + uTime * 2.2 + aFlowPos.x * 0.55) * 0.022
                    + cos(aFlowPos.y * 1.65 + uTime * 2.9 - aFlowPos.x * 0.95) * 0.011) * shoreCalm;
        p.y += wave;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSkyReflect;
      uniform vec3 uAccentColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uRipplePos;
      uniform float uRippleTime;
      uniform float uMagic;

      varying vec2 vFlowPos;
      varying float vDepth;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.45);
        return fract(p.x * p.y);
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
          p = p * 2.02 + vec2(1.3, 4.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        // Cleanly discard dry under-bank skirt; depth-feathering handles the shoreline seamlessly
        if (vDepth <= 0.002) discard;
        float depth = vDepth;

        // Isotropic meter-scale river current flowing downstream from northern mountains (+Z)
        vec2 flowUvA = vec2(vFlowPos.x * 0.62, vFlowPos.y * 0.36 + uTime * 0.72);
        vec2 flowUvB = vec2(vFlowPos.x * 1.28 + 2.4, vFlowPos.y * 0.78 + uTime * 1.18);

        float h0 = fbm(flowUvA) * 0.58 + fbm(flowUvB) * 0.42;
        float hx = fbm(flowUvA + vec2(0.06, 0.0)) * 0.58 + fbm(flowUvB + vec2(0.06, 0.0)) * 0.42;
        float hz = fbm(flowUvA + vec2(0.0, 0.06)) * 0.58 + fbm(flowUvB + vec2(0.0, 0.06)) * 0.42;

        // Calmer micro-ripples in very shallow water near the banks, livelier current mid-stream
        float rippleAmp = mix(1.4, 3.2, smoothstep(0.0, 0.65, depth));
        vec3 N = normalize(vec3((h0 - hx) * rippleAmp, 1.0, (h0 - hz) * rippleAmp));

        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = max(0.0, dot(N, V));
        float fresnel = pow(1.0 - ndv, 3.4);

        // True Beer-Lambert depth absorption: clear aqua shallows -> deep alpine sapphire-teal
        float deepFactor = smoothstep(0.10, 1.38, depth);
        float shallowFactor = 1.0 - smoothstep(0.04, 0.62, depth);
        vec3 waterCol = mix(uShallowColor, uDeepColor, deepFactor);

        // Sunlit emerald-aqua refracted caustics visible through crystal-clear shallow margins
        float caustic = smoothstep(0.56, 0.84, fbm(vec2(vFlowPos.x * 1.05, vFlowPos.y * 0.62 + uTime * 0.82)));
        waterCol += vec3(0.14, 0.34, 0.38) * caustic * (0.25 + shallowFactor * 0.48) * smoothstep(0.02, 0.16, depth);

        // Clean cool atmospheric sky mirror reflection (gentler in thin shoreline film)
        vec3 coolSky = mix(uSkyReflect, vec3(0.68, 0.82, 0.92), 0.38);
        float reflectStrength = clamp((0.12 + fresnel * 0.66) * mix(0.42, 1.0, smoothstep(0.0, 0.45, depth)), 0.0, 0.80);
        waterCol = mix(waterCol, coolSky, reflectStrength);

        // Crisp sparkling sunlight specular highlights dancing on wave crests
        vec3 sunDir = normalize(vec3(-0.24, 0.36, -0.90));
        vec3 H = normalize(sunDir + V);
        float specSharp = pow(max(0.0, dot(N, H)), 110.0);
        float specSoft = pow(max(0.0, dot(N, H)), 24.0);
        vec3 glintCol = mix(vec3(0.96, 0.98, 1.0), uAccentColor, 0.25);
        waterCol += glintCol * (specSharp * 1.95 + specSoft * 0.20) * smoothstep(0.02, 0.22, depth);

        // Natural delicate foaming ripples lapping organically along the true shoreline & bridge piers
        float foamNoise = fbm(vec2(vFlowPos.x * 1.35, vFlowPos.y * 0.85 + uTime * 0.95));
        float lapRipple = sin(depth * 22.0 - uTime * 2.4 + foamNoise * 5.0) * 0.5 + 0.5;
        float shoreBand = (1.0 - smoothstep(0.05, 0.36, depth)) * smoothstep(0.015, 0.075, depth);
        float kissLine = (1.0 - smoothstep(0.02, 0.13, depth)) * smoothstep(0.006, 0.038, depth);
        float bankFoam = shoreBand * smoothstep(0.46, 0.80, foamNoise * 0.68 + lapRipple * 0.42) * 0.44
                       + kissLine * smoothstep(0.36, 0.72, foamNoise) * 0.38;
        float bridgeWake = exp(-pow((vWorldPos.z + 128.0) * 0.28, 2.0))
                         * smoothstep(0.18, 0.55, depth)
                         * smoothstep(0.46, 0.78, foamNoise) * 0.48;
        float streamStreak = smoothstep(0.72, 0.90, foamNoise) * deepFactor * 0.16;
        float totalFoam = clamp(bankFoam + bridgeWake + streamStreak, 0.0, 0.68);
        waterCol = mix(waterCol, vec3(0.91, 0.95, 0.98), totalFoam);

        // Interactive 3D click golden shockwave ripple ring
        float rDist = length(vWorldPos.xz - uRipplePos.xz);
        float rRad = uRippleTime * 6.5;
        float rRing = exp(-pow((rDist - rRad) * 1.45, 2.0)) * exp(-uRippleTime * 1.35);
        waterCol += mix(uAccentColor, vec3(1.0, 0.96, 0.82), 0.55) * rRing * (1.05 + uMagic * 0.5);

        // Match exact scene FogExp2 distance blend
        float camDist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
        waterCol = mix(waterCol, uFogColor, clamp(fogFactor, 0.0, 1.0));

        // Seamless crystal shoreline feathering: fades smoothly to 0 at depth = 0, deepens mid-channel
        float shoreFeather = smoothstep(0.0, 0.24, depth);
        float bodyAlpha = mix(0.32, 0.90, smoothstep(0.0, 1.05, depth));
        float alpha = clamp((bodyAlpha + fresnel * 0.22 + totalFoam * 0.34) * shoreFeather, 0.0, 0.94);
        gl_FragColor = vec4(waterCol, alpha);
      }
    `,
  });

  const riverMesh = new THREE.Mesh(riverGeo, riverMat);
  riverMesh.renderOrder = 1;
  group.add(riverMesh);
  disposables.push(riverGeo, riverMat);

  // =========================================================================
  // 4. REALISTIC SPEEDTREE-GRADE 3D FOREST + LEAFY SHRUBS + 3D MEADOW GRASS
  //    True recursive 3D branching trunks/limbs + airy transparent botanical
  //    leaf/needle branch sprigs + 30,000+ swaying 3D wild grass blades!
  //    ZERO solid cones, ZERO solid sphere blobs!
  // =========================================================================
  const windUniforms = { uTime: { value: 0 }, uStrength: { value: 1.0 } };

  const applyWindToMaterial = (mat: THREE.MeshStandardMaterial, isTreeCanopy = false) => {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uWindTime = windUniforms.uTime;
      shader.uniforms.uWindStrength = windUniforms.uStrength;
      shader.vertexShader =
        'uniform float uWindTime;\nuniform float uWindStrength;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        /* glsl */ `
        #include <begin_vertex>
        vec4 wInst = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wInst = instanceMatrix * wInst;
        #endif
        float gust = sin(uWindTime * 1.45 + wInst.x * 0.24 + wInst.z * 0.20) * 0.19
                   + sin(uWindTime * 3.2 + wInst.x * 0.72 - wInst.z * 0.54) * 0.065;
        ${
          isTreeCanopy
            ? `
        float crownBend = clamp((transformed.y - 1.2) / 6.5, 0.05, 1.25);
        float leafTipFlutter = uv.y * sin(uWindTime * 4.8 + wInst.x * 2.1 + wInst.z * 1.9) * 0.055;
        transformed.x += (gust * crownBend + leafTipFlutter) * uWindStrength;
        transformed.z += (gust * 0.58 * crownBend + leafTipFlutter * 0.7) * uWindStrength;
        `
            : `
        float tipBend = uv.y * uv.y * uWindStrength;
        transformed.x += gust * 1.15 * tipBend;
        transformed.z += gust * 0.72 * tipBend;
        `
        }
        `
      );
    };
  };

  // Build 3 realistic recursive branching tree archetypes (2 distinct lush oaks + 1 Norway spruce)
  const oakArchA = buildBroadleafTreeArchetype(11401, {
    trunkHeight: 3.5,
    trunkRadius: 0.39,
    crownSpread: 3.75,
    primaryLimbs: 6,
    sprigScale: 1.22,
  });
  const oakArchB = buildBroadleafTreeArchetype(28917, {
    trunkHeight: 3.85,
    trunkRadius: 0.36,
    crownSpread: 3.5,
    primaryLimbs: 5,
    sprigScale: 1.16,
  });
  const spruceArch = buildSpruceTreeArchetype(49203);
  const shrubGeo = buildLeafyShrubArchetype(77421);

  const barkMat = new THREE.MeshStandardMaterial({
    map: pbr.bark.albedo,
    normalMap: pbr.bark.normal,
    normalScale: new THREE.Vector2(1.65, 1.65),
    roughnessMap: pbr.bark.roughness,
    roughness: 0.92,
    metalness: 0.02,
  });

  const oakLeafMat = new THREE.MeshStandardMaterial({
    map: pbr.oakSprig.albedo,
    normalMap: pbr.oakSprig.normal,
    normalScale: new THREE.Vector2(1.25, 1.25),
    alphaTest: 0.28,
    side: THREE.DoubleSide,
    roughness: 0.68,
    metalness: 0.02,
    vertexColors: true,
    color: initialFinish.oakTintHex,
  });
  applyWindToMaterial(oakLeafMat, true);

  const pineLeafMat = new THREE.MeshStandardMaterial({
    map: pbr.pineSprig.albedo,
    normalMap: pbr.pineSprig.normal,
    normalScale: new THREE.Vector2(1.3, 1.3),
    alphaTest: 0.28,
    side: THREE.DoubleSide,
    roughness: 0.74,
    metalness: 0.02,
    vertexColors: true,
    color: initialFinish.pineTintHex,
  });
  applyWindToMaterial(pineLeafMat, true);

  // Place realistic trees outside the river channel, landmark clearings, and bridge camera corridor
  const treeList: {
    x: number;
    y: number;
    z: number;
    scale: number;
    isOak: boolean;
    variant: number;
    rot: number;
  }[] = [];

  const distToSegment2D = (
    px: number,
    pz: number,
    ax: number,
    az: number,
    bx: number,
    bz: number
  ): number => {
    const abx = bx - ax;
    const abz = bz - az;
    const lenSq = abx * abx + abz * abz;
    const t = lenSq > 0.0001 ? THREE.MathUtils.clamp(((px - ax) * abx + (pz - az) * abz) / lenSq, 0, 1) : 0;
    return Math.hypot(px - (ax + abx * t), pz - (az + abz * t));
  };

  for (let i = 0; i < 310 && treeList.length < 138; i++) {
    const z = 24 - rand() * 202;
    const rx = riverCenterX(z);
    const rw = riverHalfWidth(z);
    const side = rand() > 0.5 ? 1 : -1;
    const offset = rw + 3.8 + Math.pow(rand(), 1.32) * 33;
    const x = rx + side * offset;

    let blocked = false;
    for (let cIdx = 0; cIdx < LANDMARK_CLEARINGS.length; cIdx++) {
      const c = LANDMARK_CLEARINGS[cIdx];
      const extraMargin = cIdx === 3 ? 3.8 : 2.6;
      if (Math.hypot(x - c.x, z - c.z) < c.radius + extraMargin) {
        blocked = true;
        break;
      }
    }
    // Keep the Adamantine Forge camera & open workshop sightline 100% clear of overhanging branches
    if (distToSegment2D(x, z, 0.2, -40.8, -10.8, -52.0) < 8.6) {
      blocked = true;
    }
    // Keep the Emerald Grove / Yggdrasil camera & full river-to-glade sightline 100% clear of tree foliage
    if (distToSegment2D(x, z, -2.8, -62.0, 12.2, -76.0) < 10.8) {
      blocked = true;
    }
    // Also keep the camera flight corridor approaching Formation from Forge clear of overhanging crowns
    if (distToSegment2D(x, z, 0.6, -40.5, -2.8, -62.0) < 7.8) {
      blocked = true;
    }
    // Keep the 35m Lantern Bridge approaches and cinematic camera sightline 100% clear of branches
    if (Math.abs(z + 128) < 9.5 && Math.abs(x - riverCenterX(-128)) < 23.5) {
      blocked = true;
    }
    if (z > -126 && z < -102 && Math.abs(x - (riverCenterX(-128) - 8.2)) < 7.5) {
      blocked = true;
    }
    if (blocked) continue;

    // Avoid overlapping tree trunks right on top of each other
    let tooCrowded = false;
    for (let j = 0; j < treeList.length; j++) {
      if (Math.hypot(x - treeList[j].x, z - treeList[j].z) < 4.2) {
        tooCrowded = true;
        break;
      }
    }
    if (tooCrowded) continue;

    const y = sampleTerrainMeshHeight(x, z);
    if (y < 0.08 || y > 18) continue;

    const isOak = rand() < 0.54;
    const trScale = 0.8 + rand() * 0.68;
    treeList.push({
      x,
      y,
      z,
      scale: trScale,
      isOak,
      variant: rand() < 0.5 ? 0 : 1,
      rot: rand() * Math.PI * 2,
    });
    // Register solid trunk collider so the player cannot walk through trees
    colliders.push({
      type: 'circle',
      x,
      z,
      radius: (isOak ? 0.58 : 0.48) * trScale,
    });
  }

  const oakAList = treeList.filter((t) => t.isOak && t.variant === 0);
  const oakBList = treeList.filter((t) => t.isOak && t.variant === 1);
  const pineList = treeList.filter((t) => !t.isOak);

  const dummy = new THREE.Object3D();
  const instCol = new THREE.Color();

  const oakTintPalette = [0xffffff, 0xf2f8e4, 0xf8e6c2, 0xe4f0d8, 0xf4dca8];
  const pineTintPalette = [0xf4faf2, 0xe4f2e6, 0xd8ecdc, 0xecf6e8];

  const buildTreePair = (
    list: typeof treeList,
    arch: { woodGeo: THREE.BufferGeometry; foliageGeo: THREE.BufferGeometry },
    foliageMat: THREE.MeshStandardMaterial,
    tintPalette: number[]
  ) => {
    const cnt = Math.max(1, list.length);
    const woodMesh = new THREE.InstancedMesh(arch.woodGeo, barkMat, cnt);
    const leafMesh = new THREE.InstancedMesh(arch.foliageGeo, foliageMat, cnt);
    woodMesh.castShadow = true;
    woodMesh.receiveShadow = true;
    leafMesh.castShadow = true;
    leafMesh.receiveShadow = true;

    list.forEach((tr, idx) => {
      dummy.position.set(tr.x, tr.y - 0.14, tr.z);
      dummy.rotation.set((rand() - 0.5) * 0.06, tr.rot, (rand() - 0.5) * 0.06);
      const wScale = tr.scale * (0.9 + rand() * 0.22);
      const hScale = tr.scale * (0.92 + rand() * 0.24);
      dummy.scale.set(wScale, hScale, wScale);
      dummy.updateMatrix();
      woodMesh.setMatrixAt(idx, dummy.matrix);
      leafMesh.setMatrixAt(idx, dummy.matrix);
      instCol.setHex(tintPalette[idx % tintPalette.length]);
      leafMesh.setColorAt(idx, instCol);
    });

    woodMesh.count = list.length;
    leafMesh.count = list.length;
    woodMesh.instanceMatrix.needsUpdate = true;
    leafMesh.instanceMatrix.needsUpdate = true;
    if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;
    group.add(woodMesh, leafMesh);
  };

  buildTreePair(oakAList, oakArchA, oakLeafMat, oakTintPalette);
  buildTreePair(oakBList, oakArchB, oakLeafMat, oakTintPalette);
  buildTreePair(pineList, spruceArch, pineLeafMat, pineTintPalette);

  // Realistic Multi-Stem Leafy Woodland Shrubs (branching transparent oak sprigs — ZERO balls!)
  const shrubTotal = 120;
  const shrubMesh = new THREE.InstancedMesh(shrubGeo, oakLeafMat, shrubTotal);
  shrubMesh.castShadow = true;
  shrubMesh.receiveShadow = true;

  const shrubPalette = [0xd6ecbc, 0xc8e4ae, 0xe2f0c4, 0xbcd8a4];
  let shrubIdx = 0;
  for (let attempt = 0; attempt < 300 && shrubIdx < shrubTotal; attempt++) {
    const z = 16 - rand() * 188;
    const rx = riverCenterX(z);
    const rw = riverHalfWidth(z);
    const side = rand() > 0.5 ? 1 : -1;
    const x = rx + side * (rw * 1.14 + Math.pow(rand(), 1.2) * 18.0);

    let tooClose = false;
    for (const c of LANDMARK_CLEARINGS) {
      if (Math.hypot(x - c.x, z - c.z) < c.radius * 0.72) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;
    if (Math.abs(z + 128) < 5.5 && Math.abs(x - riverCenterX(-128)) < 22.0) continue;

    const y = sampleTerrainMeshHeight(x, z);
    if (y < 0.05 || y > 11) continue;

    const sc = 0.65 + rand() * 0.68;
    dummy.position.set(x, y - 0.04, z);
    dummy.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
    dummy.scale.set(sc * (0.95 + rand() * 0.35), sc * (0.85 + rand() * 0.35), sc * (0.95 + rand() * 0.35));
    dummy.updateMatrix();
    shrubMesh.setMatrixAt(shrubIdx, dummy.matrix);
    instCol.setHex(shrubPalette[shrubIdx % shrubPalette.length]);
    shrubMesh.setColorAt(shrubIdx, instCol);
    shrubIdx++;
  }
  shrubMesh.count = shrubIdx;
  shrubMesh.instanceMatrix.needsUpdate = true;
  if (shrubMesh.instanceColor) shrubMesh.instanceColor.needsUpdate = true;
  group.add(shrubMesh);

  // =========================================================================
  // 4B. REAL 3D SWAYING WILD MEADOW GRASS (2,800 Tufts = ~30,800 Curved 3D Blades!)
  // =========================================================================
  const grassTuftGeo = buildMeadowGrassTuftGeometry(9421);
  const grassMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    roughness: 0.72,
    metalness: 0.02,
    color: initialFinish.grassTintHex,
  });
  applyWindToMaterial(grassMat, false);

  const grassTotal = 2800;
  const grassMesh = new THREE.InstancedMesh(grassTuftGeo, grassMat, grassTotal);
  grassMesh.receiveShadow = true;

  const grassPalette = [0xcce09c, 0xb8d486, 0xd8e8a4, 0xa8c87a, 0xe2e498];
  const grassUp = new THREE.Vector3(0, 1, 0);
  const grassNorm = new THREE.Vector3();
  const grassQuat = new THREE.Quaternion();
  const grassSpin = new THREE.Quaternion();
  const grassEuler = new THREE.Euler();

  let grassIdx = 0;
  for (let attempt = 0; attempt < 4600 && grassIdx < grassTotal; attempt++) {
    let x: number;
    let z: number;

    if (attempt < 1500) {
      // Extra lush meadow carpet around River Camp & all landmark clearings (keeping campfire core clear)
      const cIdx = attempt < 460 ? 0 : Math.floor(rand() * LANDMARK_CLEARINGS.length);
      const c = LANDMARK_CLEARINGS[cIdx];
      const ang = rand() * Math.PI * 2;
      const rad = 2.4 + Math.pow(rand(), 0.75) * (c.radius * 1.9);
      x = c.x + Math.cos(ang) * rad;
      z = c.z + Math.sin(ang) * rad;
    } else if (attempt < 2900) {
      // Thick wild riverside grass lining both banks of the winding stream
      z = 22 - rand() * 196;
      const rx = riverCenterX(z);
      const rw = riverHalfWidth(z);
      const side = rand() > 0.5 ? 1 : -1;
      x = rx + side * (rw * (1.02 + Math.pow(rand(), 1.25) * 1.15));
    } else {
      // Natural woodland grass tufts under trees & across mossy meadows
      z = 22 - rand() * 196;
      const rx = riverCenterX(z);
      const rw = riverHalfWidth(z);
      const side = rand() > 0.5 ? 1 : -1;
      x = rx + side * (rw * 1.3 + rand() * 20.0);
    }

    const y = sampleTerrainMeshHeight(x, z);
    if (y < -0.06 || y > 9.0) continue;

    // Keep immediate center of campfire/tent/forge/portal platforms clear of tall grass
    let inPlatformCore = false;
    for (let cIdx = 0; cIdx < LANDMARK_CLEARINGS.length; cIdx++) {
      if (cIdx === 5) continue;
      const c = LANDMARK_CLEARINGS[cIdx];
      const coreR = cIdx === 0 ? 4.4 : cIdx === 2 ? 4.8 : cIdx === 6 ? 6.2 : 3.2;
      if (Math.hypot(x - c.x, z - c.z) < coreR) {
        inPlatformCore = true;
        break;
      }
    }
    // Keep the entire pavilion tent rug floor & entry clearing free of poking grass blades
    if (Math.hypot(x - -9.5, z - -7.2) < 3.6) {
      inPlatformCore = true;
    }
    if (inPlatformCore) continue;

    terrainNormalAt(x, z, grassNorm);
    grassQuat.setFromUnitVectors(grassUp, grassNorm);
    grassEuler.set(0, rand() * Math.PI * 2, 0);
    grassSpin.setFromEuler(grassEuler);
    dummy.quaternion.copy(grassQuat).multiply(grassSpin);

    const sc = 0.72 + rand() * 0.92;
    dummy.position.set(x, y - 0.03, z);
    dummy.scale.set(sc * (0.9 + rand() * 0.35), sc * (0.75 + rand() * 0.65), sc * (0.9 + rand() * 0.35));
    dummy.updateMatrix();
    grassMesh.setMatrixAt(grassIdx, dummy.matrix);

    instCol.setHex(grassPalette[Math.floor(rand() * grassPalette.length)]);
    grassMesh.setColorAt(grassIdx, instCol);
    grassIdx++;
  }

  grassMesh.count = grassIdx;
  grassMesh.instanceMatrix.needsUpdate = true;
  if (grassMesh.instanceColor) grassMesh.instanceColor.needsUpdate = true;
  group.add(grassMesh);

  // 4C. Natural Swaying 3D Riverside Sedge & Reed Tufts hugging the wet waterline
  const reedTotal = 420;
  const reedMesh = new THREE.InstancedMesh(grassTuftGeo, grassMat, reedTotal);
  reedMesh.receiveShadow = true;
  const reedPalette = [0x88ab66, 0x6f9454, 0x9ab46a, 0x60824a, 0x7e9e5c];
  let reedIdx = 0;
  for (let attempt = 0; attempt < 1800 && reedIdx < reedTotal; attempt++) {
    const z = 18 - rand() * 192;
    const rx = riverCenterX(z);
    const rw = riverHalfWidth(z);
    const side = rand() > 0.5 ? 1 : -1;
    // Sample tightly across the organic shoreline zone
    const x = rx + side * (rw * (0.86 + rand() * 0.68));
    // Keep bridge piers and River Camp foreground view clear
    if (Math.abs(z + 128) < 6.5) continue;
    if (z > -10 && z < 3 && x < 2.2 && x > -11.5) continue;

    const y = sampleTerrainMeshHeight(x, z);
    // Grow specifically in the damp shoreline transition band around WATER_LEVEL (-0.26)
    if (y < WATER_LEVEL - 0.14 || y > WATER_LEVEL + 0.36) continue;

    // Clump naturally in small organic riverside clusters
    const clusterN = 2 + Math.floor(rand() * 3);
    for (let k = 0; k < clusterN && reedIdx < reedTotal; k++) {
      const cx = x + (rand() - 0.5) * 0.85;
      const cz = z + (rand() - 0.5) * 0.85;
      const cy = sampleTerrainMeshHeight(cx, cz);
      if (cy < WATER_LEVEL - 0.18 || cy > WATER_LEVEL + 0.40) continue;

      dummy.position.set(cx, cy - 0.04, cz);
      dummy.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
      const rScale = 1.15 + rand() * 0.95;
      dummy.scale.set(rScale * 0.72, rScale * (1.35 + rand() * 0.65), rScale * 0.72);
      dummy.updateMatrix();
      reedMesh.setMatrixAt(reedIdx, dummy.matrix);
      instCol.setHex(reedPalette[Math.floor(rand() * reedPalette.length)]);
      reedMesh.setColorAt(reedIdx, instCol);
      reedIdx++;
    }
  }
  reedMesh.count = reedIdx;
  reedMesh.instanceMatrix.needsUpdate = true;
  if (reedMesh.instanceColor) reedMesh.instanceColor.needsUpdate = true;
  group.add(reedMesh);

  disposables.push(
    oakArchA.woodGeo,
    oakArchA.foliageGeo,
    oakArchB.woodGeo,
    oakArchB.foliageGeo,
    spruceArch.woodGeo,
    spruceArch.foliageGeo,
    shrubGeo,
    barkMat,
    oakLeafMat,
    pineLeafMat,
    grassTuftGeo,
    grassMat
  );

  // =========================================================================
  // 5. SMOOTH SCULPTED MOSSY RIVERBANK BOULDERS (Photorealistic Stone PBR)
  // =========================================================================
  const boulderGeo = new THREE.IcosahedronGeometry(1.0, 2);
  const bPos = boulderGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < bPos.count; i++) {
    const bx = bPos.getX(i);
    const by = bPos.getY(i);
    const bz = bPos.getZ(i);
    const n =
      1.0 +
      Math.sin(bx * 3.1 + by * 2.4) * 0.14 +
      Math.cos(bz * 2.9 - bx * 2.1) * 0.12;
    bPos.setXYZ(i, bx * n * 1.15, by * n * 0.72, bz * n * 1.05);
  }
  boulderGeo.computeVertexNormals();

  const boulderMat = new THREE.MeshStandardMaterial({
    map: pbr.stone.albedo,
    normalMap: pbr.stone.normal,
    normalScale: new THREE.Vector2(1.4, 1.4),
    roughnessMap: pbr.stone.roughness,
    roughness: 0.88,
    metalness: 0.05,
  });

  const boulderCount = 86;
  const boulderMesh = new THREE.InstancedMesh(boulderGeo, boulderMat, boulderCount);
  boulderMesh.castShadow = true;
  boulderMesh.receiveShadow = true;

  let boulderIdx = 0;
  for (let i = 0; i < boulderCount * 2 && boulderIdx < boulderCount; i++) {
    const z = 18 - rand() * 190;
    const rx = riverCenterX(z);
    const rw = riverHalfWidth(z);
    const side = i % 2 === 0 ? -1 : 1;
    const x = rx + side * (rw * (0.94 + rand() * 0.42));

    // Keep River Camp foreground sightline & Lantern Bridge approaches/roadway 100% clear of giant boulders
    if (z > -10 && z < 4 && x < 2.5 && x > -12.5) continue;
    if (Math.abs(z + 128) < 7.2 && Math.abs(x - riverCenterX(-128)) < 23.0) continue;

    const y = sampleTerrainMeshHeight(x, z);
    const sc = 0.55 + rand() * 1.35;
    const sx = sc * (0.9 + rand() * 0.5);
    const sy = sc * (0.7 + rand() * 0.4);
    const sz = sc * (0.9 + rand() * 0.5);
    dummy.position.set(x, y - sc * 0.24, z);
    dummy.rotation.set(rand() * 0.5, rand() * Math.PI * 2, rand() * 0.5);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    boulderMesh.setMatrixAt(boulderIdx, dummy.matrix);
    // Register height-aware solid boulder collider (allows jumping over low rocks cleanly)
    if (sy > 0.42) {
      colliders.push({
        type: 'circle',
        x,
        z,
        radius: Math.max(sx, sz) * 0.88,
        maxY: y + sy * 0.65,
      });
    }
    boulderIdx++;
  }
  boulderMesh.count = boulderIdx;
  boulderMesh.instanceMatrix.needsUpdate = true;
  group.add(boulderMesh);
  disposables.push(boulderGeo, boulderMat);

  // =========================================================================
  // 5B. REAL 3D RIVER PEBBLES & MOSSY COBBLESTONES (Sculpted Stone InstancedMesh)
  // =========================================================================
  const pebbleGeo = new THREE.IcosahedronGeometry(1.0, 2);
  const pbPos = pebbleGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pbPos.count; i++) {
    const px = pbPos.getX(i);
    const py = pbPos.getY(i);
    const pz = pbPos.getZ(i);
    // Smooth water-worn asymmetric river pebble silhouette (never blocky or spherical)
    const warp =
      1.0 +
      Math.sin(px * 2.7 + pz * 1.9) * 0.13 +
      Math.cos(py * 3.2 - px * 2.2) * 0.09 +
      Math.sin(pz * 3.8 + py * 2.1) * 0.06;
    pbPos.setXYZ(i, px * warp * 1.18, py * warp * 0.56, pz * warp * 0.94);
  }
  pebbleGeo.computeVertexNormals();

  const pebbleMat = new THREE.MeshStandardMaterial({
    map: pbr.stone.albedo,
    normalMap: pbr.stone.normal,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughnessMap: pbr.stone.roughness,
    roughness: 0.76,
    metalness: 0.06,
  });

  const pebbleTotal = 900;
  const pebbleMesh = new THREE.InstancedMesh(pebbleGeo, pebbleMat, pebbleTotal);
  pebbleMesh.castShadow = true;
  pebbleMesh.receiveShadow = true;

  const pebblePalette = [0x828990, 0x9c9284, 0x76826e, 0x5c636b, 0xa8957c, 0x6e6a62];
  const terrainUp = new THREE.Vector3(0, 1, 0);
  const surfNorm = new THREE.Vector3();
  const alignQuat = new THREE.Quaternion();
  const extraQuat = new THREE.Quaternion();
  const extraEuler = new THREE.Euler();

  let pbIdx = 0;

  // (a) 440 smooth water-worn pebbles densely lining both riverbanks & shallows
  for (let i = 0; i < 440 && pbIdx < pebbleTotal; i++) {
    const z = 18 - rand() * 192;
    const rx = riverCenterX(z);
    const rw = riverHalfWidth(z);
    const side = i % 2 === 0 ? -1 : 1;
    // Bias tightly along the waterline and mossy gravel bank
    const bankDist = rw * (0.76 + Math.pow(rand(), 1.25) * 0.78);
    const x = rx + side * bankDist;
    const y = sampleTerrainMeshHeight(x, z);
    if (y < -0.68 || y > 5.5) continue;

    const sc = 0.075 + Math.pow(rand(), 1.8) * 0.30;
    const sx = sc * (0.85 + rand() * 0.65);
    const sy = sc * (0.65 + rand() * 0.55);
    const sz = sc * (0.82 + rand() * 0.62);

    terrainNormalAt(x, z, surfNorm);
    alignQuat.setFromUnitVectors(terrainUp, surfNorm);
    extraEuler.set((rand() - 0.5) * 0.45, rand() * Math.PI * 2, (rand() - 0.5) * 0.45);
    extraQuat.setFromEuler(extraEuler);
    alignQuat.multiply(extraQuat);

    dummy.position.set(x, y + sy * 0.14, z);
    dummy.quaternion.copy(alignQuat);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    pebbleMesh.setMatrixAt(pbIdx, dummy.matrix);

    // Slightly darker wet sheen near the waterline
    instCol.setHex(pebblePalette[Math.floor(rand() * pebblePalette.length)]);
    if (y < -0.1) instCol.multiplyScalar(0.76);
    pebbleMesh.setColorAt(pbIdx, instCol);
    pbIdx++;
  }

  // (b) 460 mossy pebbles & path stones around landmark terraces, campfire & woodland clearings
  for (let attempt = 0; attempt < 900 && pbIdx < pebbleTotal; attempt++) {
    let x: number;
    let z: number;
    if (attempt < 520) {
      // Cluster naturally around all 7 landmark terraces (especially dense near River Camp)
      const cIdx = attempt < 130 ? 0 : Math.floor(rand() * LANDMARK_CLEARINGS.length);
      const c = LANDMARK_CLEARINGS[cIdx];
      const ang = rand() * Math.PI * 2;
      const rad = 1.6 + Math.pow(rand(), 0.85) * (c.radius * 1.45);
      x = c.x + Math.cos(ang) * rad;
      z = c.z + Math.sin(ang) * rad;
    } else {
      z = 16 - rand() * 188;
      const rx = riverCenterX(z);
      const rw = riverHalfWidth(z);
      const side = rand() > 0.5 ? 1 : -1;
      x = rx + side * (rw * 1.1 + rand() * 16.0);
    }

    const y = sampleTerrainMeshHeight(x, z);
    if (y < -0.35 || y > 9.5) continue;

    const sc = 0.065 + Math.pow(rand(), 1.9) * 0.28;
    const sx = sc * (0.8 + rand() * 0.72);
    const sy = sc * (0.58 + rand() * 0.58);
    const sz = sc * (0.8 + rand() * 0.68);

    terrainNormalAt(x, z, surfNorm);
    alignQuat.setFromUnitVectors(terrainUp, surfNorm);
    extraEuler.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (rand() - 0.5) * 0.35);
    extraQuat.setFromEuler(extraEuler);
    alignQuat.multiply(extraQuat);

    dummy.position.set(x, y + sy * 0.14, z);
    dummy.quaternion.copy(alignQuat);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    pebbleMesh.setMatrixAt(pbIdx, dummy.matrix);

    instCol.setHex(pebblePalette[Math.floor(rand() * pebblePalette.length)]);
    pebbleMesh.setColorAt(pbIdx, instCol);
    pbIdx++;
  }

  pebbleMesh.count = pbIdx;
  pebbleMesh.instanceMatrix.needsUpdate = true;
  if (pebbleMesh.instanceColor) pebbleMesh.instanceColor.needsUpdate = true;
  group.add(pebbleMesh);
  disposables.push(pebbleGeo, pebbleMat);

  // =========================================================================
  // 5C. REAL 3D ARCHING WOODLAND FERNS (Wind-Swaying Botanical Rosettes)
  // =========================================================================
  const fernFrondGeo = new THREE.PlaneGeometry(0.68, 1.32, 4, 7);
  fernFrondGeo.translate(0, 0.66, 0); // Pivot cleanly at stem root (y = 0)
  const fnPos = fernFrondGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < fnPos.count; i++) {
    const fx = fnPos.getX(i);
    const fy = Math.max(0, fnPos.getY(i));
    const t = THREE.MathUtils.clamp(fy / 1.32, 0, 1);
    // Graceful outward parabolic arch + subtle V-trough cross-section for true 3D volume
    const archZ = Math.pow(t, 1.55) * 0.78;
    const droopY = fy - Math.pow(t, 2.35) * 0.34;
    const vFold = Math.abs(fx) * 0.22 * (1 - t * 0.4);
    fnPos.setXYZ(i, fx, droopY, archZ - vFold);
  }
  fernFrondGeo.computeVertexNormals();

  const fernMat = new THREE.MeshStandardMaterial({
    map: pbr.woodlandFern,
    alphaTest: 0.32,
    side: THREE.DoubleSide,
    roughness: 0.78,
    metalness: 0.02,
    color: initialFinish.grassTintHex,
  });
  applyWindToMaterial(fernMat);

  const fernClusters = 56;
  const frondsPerCluster = 5;
  const fernMesh = new THREE.InstancedMesh(fernFrondGeo, fernMat, fernClusters * frondsPerCluster);
  fernMesh.receiveShadow = true;

  const fernPalette = [0x6e8d44, 0x5c7c38, 0x7b9a4b, 0x4f6f32];
  let fernIdx = 0;

  for (let attempt = 0; attempt < 220 && fernIdx < fernClusters * frondsPerCluster; attempt++) {
    const z = 14 - rand() * 184;
    const rx = riverCenterX(z);
    const rw = riverHalfWidth(z);
    const side = rand() > 0.5 ? 1 : -1;
    const x = rx + side * (rw * 1.15 + rand() * 14.5);

    // Avoid crowding the exact center of landmark monuments
    let tooClose = false;
    for (const c of LANDMARK_CLEARINGS) {
      const d = Math.hypot(x - c.x, z - c.z);
      if (d < c.radius * 0.58) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;

    const y = sampleTerrainMeshHeight(x, z);
    if (y < 0.02 || y > 7.5) continue;

    const clusterScale = 0.62 + rand() * 0.58;
    const baseYaw = rand() * Math.PI * 2;
    terrainNormalAt(x, z, surfNorm);
    alignQuat.setFromUnitVectors(terrainUp, surfNorm);

    for (let f = 0; f < frondsPerCluster && fernIdx < fernClusters * frondsPerCluster; f++) {
      const yaw = baseYaw + (f / frondsPerCluster) * Math.PI * 2 + (rand() - 0.5) * 0.42;
      const pitchOut = 0.14 + rand() * 0.24;
      extraEuler.set(pitchOut, yaw, (rand() - 0.5) * 0.16, 'YXZ');
      extraQuat.setFromEuler(extraEuler);
      dummy.quaternion.copy(alignQuat).multiply(extraQuat);
      dummy.position.set(x, y - 0.04, z);
      const sc = clusterScale * (0.82 + rand() * 0.34);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      fernMesh.setMatrixAt(fernIdx, dummy.matrix);
      instCol.setHex(fernPalette[(fernIdx + f) % fernPalette.length]);
      fernMesh.setColorAt(fernIdx, instCol);
      fernIdx++;
    }
  }

  fernMesh.count = fernIdx;
  fernMesh.instanceMatrix.needsUpdate = true;
  if (fernMesh.instanceColor) fernMesh.instanceColor.needsUpdate = true;
  group.add(fernMesh);
  disposables.push(fernFrondGeo, fernMat);

  // =========================================================================
  // 6. VOLUMETRIC DRIFTING RIVER MIST RIBBONS
  // =========================================================================
  const mistGeo = new THREE.PlaneGeometry(16, 4.2);
  const mistUniforms = {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(initialFinish.fogHex).lerp(new THREE.Color(0xc8d8e8), 0.38) },
    uOpacity: { value: 0.24 },
  };
  const mistMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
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

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        float wisp = noise(vec2(vUv.x * 3.4 - uTime * 0.12, vUv.y * 2.1)) * 0.65
                   + noise(vec2(vUv.x * 6.8 + uTime * 0.08, vUv.y * 4.0)) * 0.35;
        float edge = smoothstep(0.0, 0.28, vUv.x) * smoothstep(1.0, 0.72, vUv.x)
                   * smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.25, vUv.y);
        float alpha = smoothstep(0.32, 0.82, wisp) * edge * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  });

  const mistPlanes: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i++) {
    const z = 8 - i * 11.2;
    const m = new THREE.Mesh(mistGeo, mistMat);
    m.position.set(riverCenterX(z), 0.75 + (i % 3) * 0.28, z);
    m.rotation.y = (rand() - 0.5) * 0.4;
    m.renderOrder = 2;
    group.add(m);
    mistPlanes.push(m);
  }
  disposables.push(mistGeo, mistMat);

  // =========================================================================
  // 7. REAL SCULPTED 3D FALLEN OAK LEAVES (Grounded 3D Bed + Airborne Tumbling)
  //    True curved 3D leaf geometry with arched midrib & dry curled edges —
  //    aligned to terrain normals, lifted in 3D relief, and rustling in gusts!
  // =========================================================================
  const sculptedLeafGeo = new THREE.PlaneGeometry(0.30, 0.40, 5, 6);
  const lfPos = sculptedLeafGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < lfPos.count; i++) {
    const lx = lfPos.getX(i); // [-0.15, 0.15]
    const ly = lfPos.getY(i); // [-0.20, 0.20]
    // Strong realistic 3D leaf curvature: arched spine, curled dry side margins, subtle twist
    const midribArch = Math.cos((ly / 0.20) * Math.PI * 0.5) * 0.055;
    const edgeCup = (lx / 0.15) * (lx / 0.15) * 0.068;
    const tipCurl = Math.max(0, ly / 0.20) ** 2 * 0.032;
    const twist = (lx / 0.15) * (ly / 0.20) * 0.022;
    lfPos.setZ(i, midribArch + edgeCup + tipCurl + twist);
  }
  sculptedLeafGeo.computeVertexNormals();

  // (a) 680 Grounded 3D Fallen Oak Leaves scattered organically across clearings, camp & banks
  const groundedLeafMat = new THREE.MeshStandardMaterial({
    map: pbr.singleOakLeaf,
    alphaTest: 0.34,
    side: THREE.DoubleSide,
    roughness: 0.66,
    metalness: 0.04,
    color: initialFinish.fallenLeafTintHex,
  });
  // Subtle GPU-driven wind rustle so fallen 3D leaves quiver & lift in passing breezes
  groundedLeafMat.onBeforeCompile = (shader) => {
    shader.uniforms.uWindTime = windUniforms.uTime;
    shader.uniforms.uWindStrength = windUniforms.uStrength;
    shader.vertexShader =
      'uniform float uWindTime;\nuniform float uWindStrength;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      /* glsl */ `
      #include <begin_vertex>
      vec4 lw = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        lw = instanceMatrix * lw;
      #endif
      float gustWave = sin(uWindTime * 1.9 + lw.x * 0.45 + lw.z * 0.35);
      float rustle = smoothstep(0.35, 1.0, gustWave) * uWindStrength;
      float edgeMask = smoothstep(0.0, 0.2, abs(uv.x - 0.5) + abs(uv.y - 0.5));
      transformed.z += sin(uWindTime * 7.5 + lw.x * 3.1 + lw.z * 2.7) * 0.028 * rustle * edgeMask;
      transformed.y += rustle * 0.014 * edgeMask;
      `
    );
  };

  const groundedLeafTotal = 680;
  const groundedLeafMesh = new THREE.InstancedMesh(
    sculptedLeafGeo,
    groundedLeafMat,
    groundedLeafTotal
  );
  groundedLeafMesh.castShadow = true;
  groundedLeafMesh.receiveShadow = true;

  const autumnLeafPalette = [0xe6b44a, 0xc97028, 0xa2441c, 0xc49234, 0x848f3a, 0xd88832];
  let gLeafIdx = 0;

  for (let attempt = 0; attempt < 1200 && gLeafIdx < groundedLeafTotal; attempt++) {
    let x: number;
    let z: number;

    if (attempt < 520) {
      // Natural leaf drifts around landmark clearings (extra rich around River Camp & Emerald Grove)
      const cIdx =
        attempt < 150 ? 0 : attempt < 260 ? 3 : Math.floor(rand() * LANDMARK_CLEARINGS.length);
      const c = LANDMARK_CLEARINGS[cIdx];
      const ang = rand() * Math.PI * 2;
      const rad = 1.2 + Math.pow(rand(), 0.78) * (c.radius * 1.55);
      x = c.x + Math.cos(ang) * rad;
      z = c.z + Math.sin(ang) * rad;
    } else if (attempt < 820 && treeList.length > 0) {
      // Fallen autumn drifts right beneath valley oaks & pines
      const tr = treeList[Math.floor(rand() * treeList.length)];
      const ang = rand() * Math.PI * 2;
      const rad = 0.8 + rand() * 4.8;
      x = tr.x + Math.cos(ang) * rad;
      z = tr.z + Math.sin(ang) * rad;
    } else {
      // Riverbank trails & mossy valley floor
      z = 16 - rand() * 188;
      const rx = riverCenterX(z);
      const rw = riverHalfWidth(z);
      const side = rand() > 0.5 ? 1 : -1;
      x = rx + side * (rw * 1.02 + rand() * 14.5);
    }

    const y = sampleTerrainMeshHeight(x, z);
    if (y < -0.22 || y > 9.5) continue;

    // Align leaf plane cleanly to local terrain slope, then lay flat (rotateX -PI/2) + natural 3D resting curl/tilt
    terrainNormalAt(x, z, surfNorm);
    alignQuat.setFromUnitVectors(terrainUp, surfNorm);
    extraEuler.set(
      -Math.PI / 2 + (rand() - 0.5) * 0.44,
      rand() * Math.PI * 2,
      (rand() - 0.5) * 0.44,
      'YXZ'
    );
    extraQuat.setFromEuler(extraEuler);
    dummy.quaternion.copy(alignQuat).multiply(extraQuat);

    // Lift cleanly off the moss so curled 3D edges sit in true sculptural relief
    const sc = 0.72 + rand() * 0.76;
    const lift = 0.042 + rand() * 0.055;
    dummy.position.set(x + surfNorm.x * lift, y + surfNorm.y * lift, z + surfNorm.z * lift);
    dummy.scale.set(sc, sc * (0.9 + rand() * 0.25), sc);
    dummy.updateMatrix();
    groundedLeafMesh.setMatrixAt(gLeafIdx, dummy.matrix);

    instCol.setHex(autumnLeafPalette[Math.floor(rand() * autumnLeafPalette.length)]);
    groundedLeafMesh.setColorAt(gLeafIdx, instCol);
    gLeafIdx++;
  }

  groundedLeafMesh.count = gLeafIdx;
  groundedLeafMesh.instanceMatrix.needsUpdate = true;
  if (groundedLeafMesh.instanceColor) groundedLeafMesh.instanceColor.needsUpdate = true;
  group.add(groundedLeafMesh);

  // (b) 150 Airborne Tumbling 3D Oak Leaves drifting across the valley currents
  const airborneLeafMat = new THREE.MeshStandardMaterial({
    map: pbr.singleOakLeaf,
    alphaTest: 0.34,
    side: THREE.DoubleSide,
    roughness: 0.72,
    metalness: 0.02,
    color: initialFinish.airborneTintHex,
  });

  const leafCount = 150;
  const leafMesh = new THREE.InstancedMesh(sculptedLeafGeo, airborneLeafMat, leafCount);
  leafMesh.frustumCulled = false;

  const leafData = Array.from({ length: leafCount }, (_, idx) => {
    const z = 14 - rand() * 182;
    instCol.setHex(autumnLeafPalette[idx % autumnLeafPalette.length]);
    leafMesh.setColorAt(idx, instCol);
    return {
      baseX: riverCenterX(z) + (rand() - 0.5) * 28,
      baseZ: z,
      heightOffset: 0.35 + rand() * 7.8,
      speed: 0.22 + rand() * 0.36,
      phase: rand() * Math.PI * 2,
      scale: 0.7 + rand() * 0.78,
      spin: (rand() - 0.5) * 3.1,
    };
  });
  if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;
  group.add(leafMesh);
  disposables.push(sculptedLeafGeo, groundedLeafMat, airborneLeafMat);

  // =========================================================================
  // 8. SUBTLE ENCHANTED 3D PARCHMENT PAGES DRIFTING IN THE VALLEY BREEZE
  // =========================================================================
  const pageGeo = new THREE.PlaneGeometry(0.42, 0.56, 4, 6);
  const pageUniforms = { uTime: { value: 0 }, uMap: { value: pbr.parchmentPage } };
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
        p.z += sin(uTime * 3.2 + uv.x * 5.0 + uv.y * 4.0) * 0.05;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      varying vec2 vUv;
      void main() {
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.1) discard;
        gl_FragColor = vec4(tex.rgb * 0.85, tex.a * 0.78);
      }
    `,
  });

  const pages = Array.from({ length: 8 }, (_, i) => {
    const m = new THREE.Mesh(pageGeo, pageMat);
    const z = -6 - i * 21;
    group.add(m);
    return {
      mesh: m,
      centerX: riverCenterX(z) + (i % 2 === 0 ? -5.5 : 5.5),
      centerZ: z,
      phase: i * 1.4,
    };
  });
  disposables.push(pageGeo, pageMat);

  // =========================================================================
  // 9. DISTANT 3D SOARING VALLEY BIRDS (High Swept-Wing 3D Silhouettes)
  // =========================================================================
  const birdGeo = new THREE.BufferGeometry();
  // Clean 4-triangle swept gull/hawk wing mesh (left inner/outer + right inner/outer)
  const bVerts = new Float32Array([
    0, 0, -0.22,  -0.55, 0.08, 0.04,   0, 0, 0.24,
    -0.55, 0.08, 0.04,  -1.15, -0.04, 0.22,  -0.45, 0.04, 0.16,
    0, 0, -0.22,   0, 0, 0.24,   0.55, 0.08, 0.04,
    0.55, 0.08, 0.04,   0.45, 0.04, 0.16,   1.15, -0.04, 0.22,
  ]);
  birdGeo.setAttribute('position', new THREE.BufferAttribute(bVerts, 3));
  birdGeo.computeVertexNormals();

  const birdUniforms = { uTime: { value: 0 }, uColor: { value: new THREE.Color(0x161b24) } };
  const birdMat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: birdUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute float aPhase;
      void main() {
        vec3 p = position;
        float wingTip = abs(p.x);
        p.y += sin(uTime * 5.2 + aPhase) * wingTip * 0.36;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
      }
    `,
  });

  const soaringBirds = Array.from({ length: 10 }, (_, i) => {
    const geo = birdGeo.clone();
    const phases = new Float32Array(12).fill(i * 1.15);
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    const mesh = new THREE.Mesh(geo, birdMat);
    const sc = 0.55 + (i % 3) * 0.18;
    mesh.scale.setScalar(sc);
    group.add(mesh);
    disposables.push(geo);
    return {
      mesh,
      orbitZ: -25 - i * 16,
      orbitRadius: 12 + (i % 4) * 5,
      altitude: 15 + (i % 3) * 4.5,
      speed: 0.22 + (i % 4) * 0.04,
      phase: i * 0.9,
    };
  });
  disposables.push(birdGeo, birdMat);

  // =========================================================================
  // 10. 3D VALLEY EMBERS, TWILIGHT FIREFLIES & ARCANE MOTES
  // =========================================================================
  const pCount = 260;
  const pPositions = new Float32Array(pCount * 3);
  const pSeeds = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const z = 14 - rand() * 190;
    const x = riverCenterX(z) + (rand() - 0.5) * 34;
    const y = Math.max(0.2, groundHeightAt(x, z)) + 0.4 + rand() * 8.5;
    pPositions[i * 3] = x;
    pPositions[i * 3 + 1] = y;
    pPositions[i * 3 + 2] = z;
    pSeeds[i * 3] = rand();
    pSeeds[i * 3 + 1] = 0.5 + rand() * 1.2;
    pSeeds[i * 3 + 2] = rand() * Math.PI * 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  pGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeeds, 3));

  const pUniforms = {
    uTime: { value: 0 },
    uColorA: { value: new THREE.Color(0xffb852) },
    uColorB: { value: new THREE.Color(0x6cd8ff) },
    uMagic: { value: 0.3 },
  };
  const pMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: pUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uMagic;
      attribute vec3 aSeed;
      varying float vAlpha;
      varying float vMix;
      void main() {
        vec3 p = position;
        float t = uTime * aSeed.y;
        p.x += sin(t * 0.8 + aSeed.z) * 1.1;
        p.y += sin(t * 1.1 + aSeed.z * 1.3) * 0.75 + mod(uTime * 0.35 * aSeed.y + aSeed.x * 6.0, 6.0) * 0.25;
        p.z += cos(t * 0.7 + aSeed.z) * 0.8;
        vAlpha = 0.3 + 0.7 * pow(0.5 + 0.5 * sin(t * 2.2 + aSeed.z), 2.0);
        vMix = step(0.62, aSeed.x);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((58.0 * (0.85 + uMagic * 0.55)) / max(1.0, -mv.z), 2.0, 12.0);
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
        float glow = exp(-d * d * 18.0);
        vec3 col = mix(uColorA, uColorB, vMix);
        gl_FragColor = vec4(col * 1.6, glow * vAlpha * 0.85);
      }
    `,
  });
  const valleyParticles = new THREE.Points(pGeo, pMat);
  valleyParticles.frustumCulled = false;
  group.add(valleyParticles);
  disposables.push(pGeo, pMat);

  // =========================================================================
  // 11. 3D DRIFTING WINTER SNOWFALL PARTICLES (Active in Winter Season!)
  // =========================================================================
  const snowCount = 650;
  const snowPositions = new Float32Array(snowCount * 3);
  const snowSeeds = new Float32Array(snowCount * 3);
  for (let i = 0; i < snowCount; i++) {
    const z = 22 - rand() * 204;
    const x = riverCenterX(z) + (rand() - 0.5) * 48;
    const y = 1.0 + rand() * 19.0;
    snowPositions[i * 3] = x;
    snowPositions[i * 3 + 1] = y;
    snowPositions[i * 3 + 2] = z;
    snowSeeds[i * 3] = rand();
    snowSeeds[i * 3 + 1] = 0.65 + rand() * 0.95;
    snowSeeds[i * 3 + 2] = rand() * Math.PI * 2;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
  snowGeo.setAttribute('aSeed', new THREE.BufferAttribute(snowSeeds, 3));

  const snowUniforms = {
    uTime: { value: 0 },
    uSnowOpacity: { value: initialFinish.snowAmount },
  };
  const snowMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: snowUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute vec3 aSeed;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        float fallSpeed = 1.15 * aSeed.y;
        p.y = mod(p.y - uTime * fallSpeed + aSeed.x * 20.0, 20.0) - 0.4;
        p.x += sin(uTime * 0.75 * aSeed.y + aSeed.z) * 1.45;
        p.z += cos(uTime * 0.58 * aSeed.y + aSeed.z * 1.3) * 1.1;
        vAlpha = smoothstep(0.0, 1.8, p.y + 0.4) * smoothstep(20.0, 17.5, p.y + 0.4);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((52.0 * (0.65 + aSeed.x * 0.65)) / max(1.0, -mv.z), 2.0, 9.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uSnowOpacity;
      varying float vAlpha;
      void main() {
        if (uSnowOpacity < 0.01) discard;
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float soft = smoothstep(0.5, 0.08, d);
        gl_FragColor = vec4(0.94, 0.97, 1.0, soft * vAlpha * uSnowOpacity * 0.92);
      }
    `,
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.frustumCulled = false;
  group.add(snowPoints);
  disposables.push(snowGeo, snowMat);

  // Target atmosphere & seasonal material colors for silky transitions
  const targetTop = new THREE.Color(initialFinish.skyZenithHex);
  const targetHorizon = new THREE.Color(initialFinish.skyHorizonHex);
  const targetAccent = new THREE.Color(initialFinish.accentHex);
  const targetFog = new THREE.Color(initialFinish.fogHex);
  const targetWaterDeep = new THREE.Color(initialFinish.waterDeepHex);
  const targetWaterShallow = new THREE.Color(initialFinish.waterGlowHex);
  const targetWaterSky = new THREE.Color(initialFinish.skyHorizonHex).lerp(
    new THREE.Color(0x98bdd6),
    0.42
  );
  const targetOakTint = new THREE.Color(initialFinish.oakTintHex);
  const targetPineTint = new THREE.Color(initialFinish.pineTintHex);
  const targetGrassTint = new THREE.Color(initialFinish.grassTintHex);
  const targetGroundTint = new THREE.Color(initialFinish.groundTintHex);
  const targetFallenLeafTint = new THREE.Color(initialFinish.fallenLeafTintHex);
  const targetAirborneTint = new THREE.Color(initialFinish.airborneTintHex);
  const targetStoneFrost = new THREE.Color(0xffffff).lerp(
    new THREE.Color(0xdceaf6),
    initialFinish.snowAmount * 0.38
  );
  const targetSunColor = new THREE.Color(initialFinish.sunLightHex);
  const mistTintTarget = new THREE.Color();
  let targetSnowAmount = initialFinish.snowAmount;

  return {
    group,
    riverMesh,
    terrainMesh,
    colliders,

    triggerWaterRipple(worldPos: THREE.Vector3) {
      riverUniforms.uRipplePos.value.copy(worldPos);
      riverUniforms.uRippleTime.value = 0;
    },

    applyFinish(finish: FinishConfig) {
      targetTop.setHex(finish.skyZenithHex);
      targetHorizon.setHex(finish.skyHorizonHex);
      targetAccent.setHex(finish.accentHex);
      targetFog.setHex(finish.fogHex);
      targetWaterDeep.setHex(finish.waterDeepHex);
      targetWaterShallow.setHex(finish.waterGlowHex);
      targetWaterSky.setHex(finish.skyHorizonHex).lerp(new THREE.Color(0x98bdd6), 0.42);
      targetOakTint.setHex(finish.oakTintHex);
      targetPineTint.setHex(finish.pineTintHex);
      targetGrassTint.setHex(finish.grassTintHex);
      targetGroundTint.setHex(finish.groundTintHex);
      targetFallenLeafTint.setHex(finish.fallenLeafTintHex);
      targetAirborneTint.setHex(finish.airborneTintHex);
      targetStoneFrost.setHex(0xffffff).lerp(new THREE.Color(0xdceaf6), finish.snowAmount * 0.38);
      targetSunColor.setHex(finish.sunLightHex);
      targetSnowAmount = finish.snowAmount;
    },

    update({ elapsed, delta, cameraPos, magicIntensity, reducedMotion }) {
      const t = reducedMotion ? elapsed * 0.18 : elapsed;
      const lerpAlpha = 1 - Math.exp(-3.2 * delta);

      skyUniforms.uTime.value = t;
      skyUniforms.uTopColor.value.lerp(targetTop, lerpAlpha);
      skyUniforms.uHorizonColor.value.lerp(targetHorizon, lerpAlpha);
      skyUniforms.uAccentColor.value.lerp(targetAccent, lerpAlpha);
      skyUniforms.uFogColor.value.lerp(targetFog, lerpAlpha);
      skyDome.position.set(cameraPos.x * 0.5, 0, cameraPos.z);

      riverUniforms.uTime.value = t;
      riverUniforms.uDeepColor.value.lerp(targetWaterDeep, lerpAlpha);
      riverUniforms.uShallowColor.value.lerp(targetWaterShallow, lerpAlpha);
      riverUniforms.uSkyReflect.value.lerp(targetWaterSky, lerpAlpha);
      riverUniforms.uAccentColor.value.lerp(targetAccent, lerpAlpha);
      riverUniforms.uFogColor.value.lerp(targetFog, lerpAlpha);
      riverUniforms.uRippleTime.value = Math.min(20, riverUniforms.uRippleTime.value + delta);
      riverUniforms.uMagic.value = magicIntensity;

      // Smoothly transition all seasonal foliage, meadow grass, terrain snow & stone frost
      oakLeafMat.color.lerp(targetOakTint, lerpAlpha);
      pineLeafMat.color.lerp(targetPineTint, lerpAlpha);
      grassMat.color.lerp(targetGrassTint, lerpAlpha);
      fernMat.color.lerp(targetGrassTint, lerpAlpha);
      terrainMat.color.lerp(targetGroundTint, lerpAlpha);
      groundedLeafMat.color.lerp(targetFallenLeafTint, lerpAlpha);
      airborneLeafMat.color.lerp(targetAirborneTint, lerpAlpha);
      boulderMat.color.lerp(targetStoneFrost, lerpAlpha);
      pebbleMat.color.lerp(targetStoneFrost, lerpAlpha);

      terrainSeasonUniforms.uSnowAmount.value = THREE.MathUtils.lerp(
        terrainSeasonUniforms.uSnowAmount.value,
        targetSnowAmount,
        lerpAlpha
      );
      alpineUniforms.uHorizonColor.value.copy(skyUniforms.uHorizonColor.value);
      alpineUniforms.uFogColor.value.copy(skyUniforms.uFogColor.value);
      alpineUniforms.uSunColor.value.lerp(targetSunColor, lerpAlpha);
      alpineUniforms.uPineColor.value.copy(pineLeafMat.color);
      alpineUniforms.uSnowAmount.value = terrainSeasonUniforms.uSnowAmount.value;
      alpineUniforms.uCameraPos.value.copy(cameraPos);
      snowUniforms.uTime.value = t;
      snowUniforms.uSnowOpacity.value = terrainSeasonUniforms.uSnowAmount.value;
      snowPoints.visible = snowUniforms.uSnowOpacity.value > 0.01;

      windUniforms.uTime.value = t;
      windUniforms.uStrength.value = 0.75 + magicIntensity * 0.65;

      mistUniforms.uTime.value = t;
      mistTintTarget.copy(skyUniforms.uFogColor.value).lerp(new THREE.Color(0xcbd8e6), 0.35);
      mistUniforms.uColor.value.copy(mistTintTarget);
      mistUniforms.uOpacity.value = 0.16 + magicIntensity * 0.12;

      // Animate 3D drifting seasonal leaves / spring blossoms
      for (let i = 0; i < leafCount; i++) {
        const ld = leafData[i];
        const fallFrac = (ld.phase / (Math.PI * 2) + t * ld.speed * 0.14) % 1;
        const lx = ld.baseX + Math.sin(t * 0.9 + ld.phase) * 2.2;
        const lz = ld.baseZ + Math.cos(t * 0.7 + ld.phase) * 1.4;
        const groundY = Math.max(-0.2, groundHeightAt(lx, lz));
        const ly = groundY + (1 - fallFrac) * ld.heightOffset + 0.12;
        dummy.position.set(lx, ly, lz);
        dummy.rotation.set(t * ld.spin + ld.phase, t * ld.spin * 0.8, Math.sin(t * 2 + ld.phase));
        dummy.scale.setScalar(ld.scale);
        dummy.updateMatrix();
        leafMesh.setMatrixAt(i, dummy.matrix);
      }
      leafMesh.instanceMatrix.needsUpdate = true;

      // Animate drifting 3D enchanted parchment pages
      pageUniforms.uTime.value = t;
      for (let i = 0; i < pages.length; i++) {
        const pg = pages[i];
        const px = pg.centerX + Math.sin(t * 0.42 + pg.phase) * 2.6;
        const pz = pg.centerZ + Math.cos(t * 0.36 + pg.phase) * 2.2;
        const py = Math.max(0.8, groundHeightAt(px, pz)) + 1.6 + Math.sin(t * 0.8 + pg.phase) * 0.65;
        pg.mesh.position.set(px, py, pz);
        pg.mesh.rotation.set(
          Math.sin(t * 0.8 + pg.phase) * 0.4,
          t * 0.35 + pg.phase,
          Math.cos(t * 0.9 + pg.phase) * 0.3
        );
      }

      // Animate distant 3D soaring birds
      birdUniforms.uTime.value = t;
      for (let i = 0; i < soaringBirds.length; i++) {
        const b = soaringBirds[i];
        const ang = t * b.speed + b.phase;
        const bx = riverCenterX(b.orbitZ) + Math.cos(ang) * b.orbitRadius;
        const bz = b.orbitZ + Math.sin(ang) * (b.orbitRadius * 0.6);
        const by = b.altitude + Math.sin(ang * 2.0) * 1.1;
        b.mesh.position.set(bx, by, bz);
        // Face tangent direction of flight smoothly
        b.mesh.rotation.y = -ang;
        b.mesh.rotation.z = Math.sin(ang) * 0.18;
      }

      pUniforms.uTime.value = t;
      pUniforms.uMagic.value = magicIntensity;
      pUniforms.uColorA.value.lerp(targetAccent, lerpAlpha);
    },

    dispose() {
      for (const d of disposables) d.dispose();
    },
  };
}
