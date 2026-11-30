import * as THREE from 'three';
import type { FinishConfig } from '../data/portfolio';
import type { FantasyPbrLibrary } from './pbrAssets';
import {
  buildBroadleafTreeArchetype,
  buildLeafyShrubArchetype,
  buildMeadowGrassTuftGeometry,
  buildSpruceTreeArchetype,
} from './realisticTrees';

export interface ValleyWorldRig {
  group: THREE.Group;
  riverMesh: THREE.Mesh;
  terrainMesh: THREE.Mesh;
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
  { x: -10.8, z: -52, radius: 7.0, targetY: 1.15 }, // 03 Adamantine Forge
  { x: 12.2, z: -76, radius: 7.2, targetY: 1.2 }, // 04 Emerald Grove
  { x: -10.4, z: -102, radius: 6.8, targetY: 1.55 }, // 05 Astral Prism Sanctuary
  { x: 0.0, z: -128, radius: 5.0, targetY: -1.8 }, // 06 Lantern Bridge (spans over river)
  { x: 10.6, z: -156, radius: 8.5, targetY: 3.15 }, // 07 High Citadel Overlook
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Exact deterministic terrain elevation at any (x, z) world coordinate */
export function groundHeightAt(x: number, z: number): number {
  const rx = riverCenterX(z);
  const rw = riverHalfWidth(z);
  const distFromRiver = Math.abs(x - rx);

  // Smooth river canyon profile
  const bankFactor = smoothstep(rw * 0.72, rw * 1.78, distFromRiver);
  const valleyWall = smoothstep(18, 68, distFromRiver);
  const farPeaks = smoothstep(38, 108, distFromRiver);

  // Layered smooth organic hill harmonics (zero jagged grid spikes)
  const rollingHills =
    Math.sin(x * 0.065 + z * 0.042) * 1.25 +
    Math.cos(x * 0.041 - z * 0.058) * 1.1 +
    Math.sin(x * 0.13 + z * 0.11) * 0.42;

  const ridgeHeight =
    valleyWall * (9.5 + Math.sin(z * 0.05 + x * 0.03) * 4.5 + Math.cos(z * 0.11) * 2.2) +
    farPeaks * (22.0 + Math.abs(Math.sin(z * 0.035 + x * 0.028)) * 16.0);

  // Dramatic mountain backdrop closing the far northern horizon beyond the Citadel
  const horizonBackdrop = smoothstep(-166, -218, z) * (18.0 + Math.sin(x * 0.08) * 7.5);

  let y = -1.95 + bankFactor * (2.65 + rollingHills * 0.55) + ridgeHeight + horizonBackdrop;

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

/** Smooth surface normal at (x, z) via finite difference for aligning 3D ground objects */
function terrainNormalAt(x: number, z: number, out: THREE.Vector3): THREE.Vector3 {
  const eps = 0.28;
  const hL = groundHeightAt(x - eps, z);
  const hR = groundHeightAt(x + eps, z);
  const hD = groundHeightAt(x, z - eps);
  const hU = groundHeightAt(x, z + eps);
  return out.set(hL - hR, 2.0 * eps, hD - hU).normalize();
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
  const rand = seededRandom(202607);

  // =========================================================================
  // 1. TWILIGHT SKY DOME + CRESCENT MOON + DRIFTING CLOUDS + TWINKLING STARS
  // =========================================================================
  const skyGeo = new THREE.SphereGeometry(265, 48, 32);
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
  const terrainW = 240;
  const terrainD = 260;
  const terrainGeo = new THREE.PlaneGeometry(terrainW, terrainD, 136, 148);
  terrainGeo.rotateX(-Math.PI / 2);
  terrainGeo.translate(0, 0, -90);

  const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(posAttr.count * 3);
  const cTmp = new THREE.Color();
  const cBed = new THREE.Color(0x3a4d54);
  const cBank = new THREE.Color(0x9ca688);
  const cForest = new THREE.Color(0xe2ead4);
  const cCliff = new THREE.Color(0x9ea5b0);

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = groundHeightAt(x, z);
    posAttr.setY(i, y);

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

  const terrainMat = new THREE.MeshStandardMaterial({
    map: pbr.ground.albedo,
    normalMap: pbr.ground.normal,
    normalScale: new THREE.Vector2(1.45, 1.45),
    roughnessMap: pbr.ground.roughness,
    roughness: 0.88,
    metalness: 0.03,
    vertexColors: true,
  });

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  group.add(terrainMesh);
  disposables.push(terrainGeo, terrainMat);

  // =========================================================================
  // 3. TRUE 3D FLOWING REFLECTIVE RIVER (Fresnel + Dual-Phase Waves + Click Ripples)
  // =========================================================================
  const riverSegZ = 180;
  const riverSegX = 24;
  const riverZStart = 36;
  const riverZEnd = -196;
  const riverGeo = new THREE.BufferGeometry();
  const rVerts: number[] = [];
  const rUvs: number[] = [];
  const rIndices: number[] = [];

  for (let iz = 0; iz <= riverSegZ; iz++) {
    const vz = iz / riverSegZ;
    const z = THREE.MathUtils.lerp(riverZStart, riverZEnd, vz);
    const cx = riverCenterX(z);
    const hw = riverHalfWidth(z) * 1.45;
    for (let ix = 0; ix <= riverSegX; ix++) {
      const vx = ix / riverSegX;
      const x = cx + (vx - 0.5) * 2 * hw;
      rVerts.push(x, -0.26, z);
      rUvs.push(vx, vz * 22);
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
  riverGeo.setAttribute('uv', new THREE.Float32BufferAttribute(rUvs, 2));
  riverGeo.setIndex(rIndices);
  riverGeo.computeVertexNormals();

  const riverUniforms = {
    uTime: { value: 0 },
    uDeepColor: { value: new THREE.Color(initialFinish.waterDeepHex).lerp(new THREE.Color(0x0f3b4c), 0.45) },
    uShallowColor: { value: new THREE.Color(0x2d7a7e).lerp(new THREE.Color(initialFinish.waterGlowHex), 0.35) },
    uSkyReflect: { value: new THREE.Color(initialFinish.skyHorizonHex) },
    uAccentColor: { value: new THREE.Color(initialFinish.accentHex) },
    uFogColor: { value: new THREE.Color(initialFinish.fogHex) },
    uFogDensity: { value: 0.0064 },
    uRipplePos: { value: new THREE.Vector3(0, -0.26, -10) },
    uRippleTime: { value: 15.0 },
    uMagic: { value: 0.3 },
  };

  const riverMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide,
    uniforms: riverUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        vec3 p = position;
        // Gentle real 3D flowing water surface undulation
        p.y += sin(p.z * 0.72 - uTime * 2.3 + p.x * 0.45) * 0.032
             + cos(p.z * 1.35 - uTime * 3.1 - p.x * 0.75) * 0.016;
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

      varying vec2 vUv;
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
        // Dual-phase smooth downstream current flow (flows clearly toward +Z viewer)
        vec2 flowUvA = vec2(vUv.x * 7.2, vUv.y * 2.3 - uTime * 0.95);
        vec2 flowUvB = vec2(vUv.x * 13.5 + 1.8, vUv.y * 4.1 - uTime * 1.48);

        float h0 = fbm(flowUvA) * 0.62 + fbm(flowUvB) * 0.38;
        float hx = fbm(flowUvA + vec2(0.08, 0.0)) * 0.62 + fbm(flowUvB + vec2(0.08, 0.0)) * 0.38;
        float hz = fbm(flowUvA + vec2(0.0, 0.08)) * 0.62 + fbm(flowUvB + vec2(0.0, 0.08)) * 0.38;
        vec3 N = normalize(vec3((h0 - hx) * 3.1, 1.0, (h0 - hz) * 3.1));

        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.8);

        // Luminous emerald-teal riverbanks transitioning into rich deep sapphire river channel
        float bankEdge = abs(vUv.x - 0.5) * 2.0;
        vec3 waterCol = mix(uDeepColor, uShallowColor, smoothstep(0.35, 0.88, bankEdge));

        // Subtle shimmering underwater caustic highlight ribbons
        float caustic = smoothstep(0.54, 0.82, fbm(vec2(vUv.x * 14.0, vUv.y * 4.2 - uTime * 1.15)));
        waterCol += vec3(0.16, 0.34, 0.38) * caustic * 0.45;

        // Crisp sky & golden-hour sunset Fresnel mirror reflections
        vec3 reflCol = mix(uSkyReflect * 1.05, uAccentColor * 1.22, 0.44 + 0.32 * sin(h0 * 4.2));
        waterCol = mix(waterCol, reflCol, clamp(0.24 + fresnel * 0.72, 0.0, 0.92));

        // Sparkling flowing sunlight & moonlight specular glints on wave crests
        vec3 sunDir = normalize(vec3(-0.22, 0.28, -0.94));
        vec3 H = normalize(sunDir + V);
        float spec = pow(max(0.0, dot(N, H)), 46.0);
        float broadSpec = pow(max(0.0, dot(N, H)), 14.0);
        waterCol += mix(uAccentColor, vec3(1.0, 0.96, 0.86), 0.62) * (spec * 1.55 + broadSpec * 0.25);

        // Soft animated river current foam ribbons along banks & mid-stream eddies
        float foamNoise = fbm(vec2(vUv.x * 16.0, vUv.y * 4.8 - uTime * 1.25));
        float bankFoam = smoothstep(0.64, 0.94, bankEdge) * smoothstep(0.42, 0.76, foamNoise);
        float streamStreak = smoothstep(0.68, 0.88, foamNoise) * (1.0 - bankEdge * 0.5) * 0.18;
        waterCol = mix(waterCol, vec3(0.84, 0.92, 0.95), clamp(bankFoam * 0.45 + streamStreak, 0.0, 0.55));

        // Interactive 3D click golden shockwave ripple ring
        float rDist = length(vWorldPos.xz - uRipplePos.xz);
        float rRad = uRippleTime * 6.5;
        float rRing = exp(-pow((rDist - rRad) * 1.45, 2.0)) * exp(-uRippleTime * 1.35);
        waterCol += mix(uAccentColor, vec3(1.0, 0.94, 0.75), 0.5) * rRing * (1.05 + uMagic * 0.5);

        // Match exact scene FogExp2 distance blend
        float camDist = length(cameraPosition - vWorldPos);
        float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
        waterCol = mix(waterCol, uFogColor, clamp(fogFactor, 0.0, 1.0));

        float alpha = 0.94 * (1.0 - smoothstep(0.90, 1.0, bankEdge));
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

  // Build 3 realistic recursive branching tree archetypes (2 distinct oaks + 1 Norway spruce)
  const oakArchA = buildBroadleafTreeArchetype(11401, {
    trunkHeight: 3.5,
    trunkRadius: 0.39,
    crownSpread: 3.65,
    primaryLimbs: 6,
    sprigScale: 1.05,
  });
  const oakArchB = buildBroadleafTreeArchetype(28917, {
    trunkHeight: 3.85,
    trunkRadius: 0.36,
    crownSpread: 3.4,
    primaryLimbs: 5,
    sprigScale: 1.0,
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
    alphaTest: 0.42,
    side: THREE.DoubleSide,
    roughness: 0.68,
    metalness: 0.02,
    vertexColors: true,
  });
  applyWindToMaterial(oakLeafMat, true);

  const pineLeafMat = new THREE.MeshStandardMaterial({
    map: pbr.pineSprig.albedo,
    normalMap: pbr.pineSprig.normal,
    normalScale: new THREE.Vector2(1.3, 1.3),
    alphaTest: 0.4,
    side: THREE.DoubleSide,
    roughness: 0.74,
    metalness: 0.02,
    vertexColors: true,
  });
  applyWindToMaterial(pineLeafMat, true);

  // Place realistic trees outside the river channel & landmark clearings
  const treeList: {
    x: number;
    y: number;
    z: number;
    scale: number;
    isOak: boolean;
    variant: number;
    rot: number;
  }[] = [];

  for (let i = 0; i < 290 && treeList.length < 138; i++) {
    const z = 24 - rand() * 202;
    const rx = riverCenterX(z);
    const rw = riverHalfWidth(z);
    const side = rand() > 0.5 ? 1 : -1;
    const offset = rw + 3.8 + Math.pow(rand(), 1.32) * 33;
    const x = rx + side * offset;

    let blocked = false;
    for (const c of LANDMARK_CLEARINGS) {
      if (Math.hypot(x - c.x, z - c.z) < c.radius + 2.6) {
        blocked = true;
        break;
      }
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

    const y = groundHeightAt(x, z);
    if (y < 0.08 || y > 18) continue;

    const isOak = rand() < 0.54;
    treeList.push({
      x,
      y,
      z,
      scale: 0.8 + rand() * 0.68,
      isOak,
      variant: rand() < 0.5 ? 0 : 1,
      rot: rand() * Math.PI * 2,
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

    const y = groundHeightAt(x, z);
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

    const y = groundHeightAt(x, z);
    if (y < -0.06 || y > 9.0) continue;

    // Keep immediate center of campfire/forge/portal platforms clear of tall grass
    let inPlatformCore = false;
    for (let cIdx = 0; cIdx < LANDMARK_CLEARINGS.length; cIdx++) {
      if (cIdx === 5) continue;
      const c = LANDMARK_CLEARINGS[cIdx];
      const coreR = cIdx === 0 ? 2.6 : cIdx === 2 ? 4.8 : cIdx === 6 ? 6.2 : 3.2;
      if (Math.hypot(x - c.x, z - c.z) < coreR) {
        inPlatformCore = true;
        break;
      }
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

  for (let i = 0; i < boulderCount; i++) {
    const z = 18 - rand() * 190;
    const rx = riverCenterX(z);
    const rw = riverHalfWidth(z);
    const side = i % 2 === 0 ? -1 : 1;
    const x = rx + side * (rw * (0.94 + rand() * 0.42));
    const y = groundHeightAt(x, z);
    const sc = 0.55 + rand() * 1.35;
    dummy.position.set(x, y - sc * 0.24, z);
    dummy.rotation.set(rand() * 0.5, rand() * Math.PI * 2, rand() * 0.5);
    dummy.scale.set(sc * (0.9 + rand() * 0.5), sc * (0.7 + rand() * 0.4), sc * (0.9 + rand() * 0.5));
    dummy.updateMatrix();
    boulderMesh.setMatrixAt(i, dummy.matrix);
  }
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
    const y = groundHeightAt(x, z);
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

    const y = groundHeightAt(x, z);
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
    const fy = fnPos.getY(i);
    const t = fy / 1.32;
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

    const y = groundHeightAt(x, z);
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

    const y = groundHeightAt(x, z);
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

  // Target atmosphere colors for silky transitions
  const targetTop = new THREE.Color(initialFinish.skyZenithHex);
  const targetHorizon = new THREE.Color(initialFinish.skyHorizonHex);
  const targetAccent = new THREE.Color(initialFinish.accentHex);
  const targetFog = new THREE.Color(initialFinish.fogHex);

  return {
    group,
    riverMesh,
    terrainMesh,

    triggerWaterRipple(worldPos: THREE.Vector3) {
      riverUniforms.uRipplePos.value.copy(worldPos);
      riverUniforms.uRippleTime.value = 0;
    },

    applyFinish(finish: FinishConfig) {
      targetTop.setHex(finish.skyZenithHex);
      targetHorizon.setHex(finish.skyHorizonHex);
      targetAccent.setHex(finish.accentHex);
      targetFog.setHex(finish.fogHex);
    },

    update({ elapsed, delta, cameraPos, magicIntensity, reducedMotion }) {
      const t = reducedMotion ? elapsed * 0.18 : elapsed;
      const lerpAlpha = 1 - Math.exp(-3.4 * delta);

      skyUniforms.uTime.value = t;
      skyUniforms.uTopColor.value.lerp(targetTop, lerpAlpha);
      skyUniforms.uHorizonColor.value.lerp(targetHorizon, lerpAlpha);
      skyUniforms.uAccentColor.value.lerp(targetAccent, lerpAlpha);
      skyUniforms.uFogColor.value.lerp(targetFog, lerpAlpha);
      skyDome.position.set(cameraPos.x * 0.5, 0, cameraPos.z);

      riverUniforms.uTime.value = t;
      riverUniforms.uSkyReflect.value.lerp(targetHorizon, lerpAlpha);
      riverUniforms.uAccentColor.value.lerp(targetAccent, lerpAlpha);
      riverUniforms.uFogColor.value.lerp(targetFog, lerpAlpha);
      riverUniforms.uRippleTime.value = Math.min(20, riverUniforms.uRippleTime.value + delta);
      riverUniforms.uMagic.value = magicIntensity;

      windUniforms.uTime.value = t;
      windUniforms.uStrength.value = 0.75 + magicIntensity * 0.65;

      mistUniforms.uTime.value = t;
      mistUniforms.uColor.value.copy(skyUniforms.uFogColor.value).lerp(new THREE.Color(0xcbd8e6), 0.3);
      mistUniforms.uOpacity.value = 0.18 + magicIntensity * 0.14;

      // Animate 3D drifting oak leaves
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
