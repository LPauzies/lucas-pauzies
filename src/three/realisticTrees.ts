import * as THREE from 'three';

export interface TreeArchetypeGeometries {
  woodGeo: THREE.BufferGeometry;
  foliageGeo: THREE.BufferGeometry;
}

interface MeshAccumulator {
  positions: number[];
  normals: number[];
  uvs: number[];
  colors: number[];
  indices: number[];
}

function createAccumulator(): MeshAccumulator {
  return { positions: [], normals: [], uvs: [], colors: [], indices: [] };
}

function finalizeGeometry(acc: MeshAccumulator, recomputeNormals: boolean): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(acc.positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(acc.uvs, 2));
  if (acc.colors.length > 0) {
    geo.setAttribute('color', new THREE.Float32BufferAttribute(acc.colors, 3));
  }
  geo.setIndex(acc.indices);
  if (recomputeNormals || acc.normals.length === 0) {
    geo.computeVertexNormals();
  } else {
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(acc.normals, 3));
  }
  return geo;
}

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const _up = new THREE.Vector3(0, 1, 0);
const _tangent = new THREE.Vector3();
const _normal = new THREE.Vector3();
const _binormal = new THREE.Vector3();
const _pt = new THREE.Vector3();
const _v = new THREE.Vector3();
const _qAlign = new THREE.Quaternion();
const _qRoll = new THREE.Quaternion();
const _surfNorm = new THREE.Vector3();
const _radNorm = new THREE.Vector3();

/**
 * Appends a smooth, organically tapered tubular woody branch along a 3D CatmullRomCurve3
 * with optional flared buttress roots at base and guaranteed outward-facing normals.
 */
function appendTaperedBranch(
  acc: MeshAccumulator,
  curve: THREE.CatmullRomCurve3,
  rStart: number,
  rEnd: number,
  lengthSegs: number,
  radialSegs: number,
  uvVScale: number,
  buttressFlare = false
): void {
  const vOffset = acc.positions.length / 3;

  // Build stable parallel-transport reference frame along the curve
  curve.getTangent(0, _tangent).normalize();
  const refAxis = Math.abs(_tangent.y) < 0.92 ? _up : new THREE.Vector3(1, 0, 0);
  _normal.crossVectors(_tangent, refAxis).normalize();
  _binormal.crossVectors(_tangent, _normal).normalize();

  const curNormal = _normal.clone();
  const curBinormal = _binormal.clone();
  const prevTangent = _tangent.clone();
  const rotQ = new THREE.Quaternion();

  for (let iy = 0; iy <= lengthSegs; iy++) {
    const t = iy / lengthSegs;
    curve.getPoint(t, _pt);
    curve.getTangent(t, _tangent).normalize();

    if (iy > 0) {
      rotQ.setFromUnitVectors(prevTangent, _tangent);
      curNormal.applyQuaternion(rotQ).normalize();
      curBinormal.crossVectors(_tangent, curNormal).normalize();
      prevTangent.copy(_tangent);
    }

    const baseR = THREE.MathUtils.lerp(rStart, rEnd, Math.pow(t, 0.85));

    for (let ix = 0; ix <= radialSegs; ix++) {
      const u = ix / radialSegs;
      const ang = u * Math.PI * 2;

      let r = baseR;
      if (buttressFlare && t < 0.28) {
        const flareT = 1.0 - t / 0.28;
        const flute = 0.5 + 0.5 * Math.cos(ang * 5.0);
        r *= 1.0 + flareT * flareT * (0.32 + flute * 0.48);
      }

      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);

      const nx = curNormal.x * cosA + curBinormal.x * sinA;
      const ny = curNormal.y * cosA + curBinormal.y * sinA;
      const nz = curNormal.z * cosA + curBinormal.z * sinA;

      acc.positions.push(_pt.x + nx * r, _pt.y + ny * r, _pt.z + nz * r);
      acc.normals.push(nx, ny, nz);
      acc.uvs.push(u * 1.5, t * uvVScale);
    }
  }

  const stride = radialSegs + 1;
  for (let iy = 0; iy < lengthSegs; iy++) {
    for (let ix = 0; ix < radialSegs; ix++) {
      const a = vOffset + iy * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      // Outward-facing counter-clockwise winding: (b - a) x (c - a) = B x T = +N
      acc.indices.push(a, b, c, b, d, c);
    }
  }
}

/**
 * Appends a curved, organically arched 3D botanical branch-leaf sprig anchored directly
 * at its woody stem root (`origin`) growing along `dir`, with AAA spherical canopy normals
 * and subtle inner-crown ambient occlusion shading so sunlight wraps naturally through leaves.
 */
function appendCurvedSprig(
  acc: MeshAccumulator,
  origin: THREE.Vector3,
  dir: THREE.Vector3,
  width: number,
  length: number,
  rollAngle: number,
  archDroop: number,
  cupCurve: number,
  crownCenter: THREE.Vector3,
  crownRadius: number,
  tintHex: THREE.Color
): void {
  const segX = 2;
  const segY = 3;
  const vOffset = acc.positions.length / 3;

  const normDir = dir.clone().normalize();
  _qAlign.setFromUnitVectors(_up, normDir);
  _qRoll.setFromAxisAngle(normDir, rollAngle);
  _qAlign.premultiply(_qRoll);

  for (let iy = 0; iy <= segY; iy++) {
    const v = iy / segY; // 0 = woody stem base, 1 = sunlit leafy outer tip
    for (let ix = 0; ix <= segX; ix++) {
      const u = ix / segX; // 0..1 across width
      const lx = (u - 0.5) * width;
      const ly = v * length;
      // Graceful botanical arch + gentle cross-cupping so card NEVER reads as a flat plane
      const arch = Math.sin(v * Math.PI * 0.85) * archDroop - v * v * archDroop * 0.65;
      const cup = -Math.pow(u - 0.5, 2) * 4.0 * cupCurve * (0.35 + 0.65 * v);
      const lz = arch + cup;

      _v.set(lx, ly, lz).applyQuaternion(_qAlign).add(origin);
      acc.positions.push(_v.x, _v.y, _v.z);
      acc.uvs.push(u, v);

      // Local surface normal rotated into tree space, blended 75% toward outward crown sphere normal
      _surfNorm.set((u - 0.5) * 0.6, 0.25, 1.0).normalize().applyQuaternion(_qAlign);
      _radNorm.subVectors(_v, crownCenter);
      const distRatio = THREE.MathUtils.clamp(_radNorm.length() / Math.max(0.5, crownRadius), 0, 1.25);
      if (_radNorm.lengthSq() > 0.0001) {
        _radNorm.normalize();
      } else {
        _radNorm.copy(_up);
      }
      _surfNorm.multiplyScalar(0.24).addScaledVector(_radNorm, 0.76).normalize();
      acc.normals.push(_surfNorm.x, _surfNorm.y, _surfNorm.z);

      // Soft natural inner-canopy AO + sunlit top rim lift (leaves glow vividly on outer crown!)
      const topLift = THREE.MathUtils.clamp((_v.y - (crownCenter.y - crownRadius * 0.6)) / (crownRadius * 1.45), 0, 1);
      const ao = THREE.MathUtils.lerp(0.54, 1.08, Math.min(1, distRatio * 0.62 + topLift * 0.48));
      acc.colors.push(tintHex.r * ao, tintHex.g * ao, tintHex.b * ao);
    }
  }

  const stride = segX + 1;
  for (let iy = 0; iy < segY; iy++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = vOffset + iy * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      acc.indices.push(a, b, c, b, d, c);
    }
  }
}

/**
 * Builds a realistic SpeedTree-grade Broadleaf Woodland Oak / Beech tree archetype:
 * gnarled root-flared trunk + primary limbs + secondary branches + ~145 curved airy
 * botanical oak leaf branch sprigs with outward spherical canopy normals.
 * ZERO solid balls or blobs!
 */
export function buildBroadleafTreeArchetype(
  seed: number,
  options?: {
    trunkHeight?: number;
    trunkRadius?: number;
    crownSpread?: number;
    primaryLimbs?: number;
    sprigScale?: number;
    sprawlRoots?: number;
  }
): TreeArchetypeGeometries {
  const rand = seededRandom(seed);
  const wood = createAccumulator();
  const foliage = createAccumulator();

  const trunkH = options?.trunkHeight ?? 3.6;
  const trunkR = options?.trunkRadius ?? 0.38;
  const spread = options?.crownSpread ?? 3.6;
  const limbCount = options?.primaryLimbs ?? 6;
  const sprigScale = options?.sprigScale ?? 1.0;
  const rootCount = options?.sprawlRoots ?? 0;

  // 1. Organically curved main trunk with flared buttress root base
  const leanX = (rand() - 0.5) * 0.42;
  const leanZ = (rand() - 0.5) * 0.42;
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.3, 0),
    new THREE.Vector3(leanX * 0.4, trunkH * 0.36, leanZ * 0.4),
    new THREE.Vector3(leanX * 0.9, trunkH * 0.72, leanZ * 0.85),
    new THREE.Vector3(leanX * 0.75, trunkH, leanZ * 0.75),
  ]);
  appendTaperedBranch(wood, trunkCurve, trunkR, trunkR * 0.52, 8, 9, 2.8, true);

  // Optional gnarled surface roots (used for Hero Sacred Oak)
  for (let r = 0; r < rootCount; r++) {
    const ang = (r / rootCount) * Math.PI * 2 + (rand() - 0.5) * 0.35;
    const rLen = 2.6 + rand() * 1.1;
    const rootCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(ang) * trunkR * 0.55, 1.35, Math.sin(ang) * trunkR * 0.55),
      new THREE.Vector3(Math.cos(ang) * rLen * 0.55, 0.48, Math.sin(ang) * rLen * 0.55),
      new THREE.Vector3(Math.cos(ang) * rLen, -0.22, Math.sin(ang) * rLen),
    ]);
    appendTaperedBranch(wood, rootCurve, trunkR * 0.42, trunkR * 0.14, 6, 7, 1.8);
  }

  const crownCenter = new THREE.Vector3(leanX * 0.7, trunkH + spread * 0.72, leanZ * 0.7);
  const crownRadius = spread * 1.28;
  const sprigCol = new THREE.Color();

  // Helper to mount a realistic crisscrossed botanical sprig cluster around a branch node
  const mountSprigCluster = (
    node: THREE.Vector3,
    outDir: THREE.Vector3,
    count: number,
    sizeMul: number
  ) => {
    for (let k = 0; k < count; k++) {
      const jitterDir = outDir
        .clone()
        .add(
          new THREE.Vector3(
            (rand() - 0.5) * 1.05,
            0.15 + (rand() - 0.4) * 0.85,
            (rand() - 0.5) * 1.05
          )
        )
        .normalize();

      const w = (1.65 + rand() * 0.75) * sizeMul * sprigScale;
      const l = (1.75 + rand() * 0.85) * sizeMul * sprigScale;
      const roll = (k / Math.max(1, count)) * Math.PI + (rand() - 0.5) * 1.2;

      // Subtle natural leaf color richness across crown
      sprigCol.setHSL(
        0.24 + (rand() - 0.5) * 0.045,
        0.12 + rand() * 0.08,
        0.92 + (rand() - 0.5) * 0.14
      );
      // Keep neutral white-ish multiplier so oakBranchSprig's rich natural photography shines cleanly
      sprigCol.setRGB(
        0.94 + (rand() - 0.5) * 0.12,
        0.98 + (rand() - 0.5) * 0.08,
        0.90 + (rand() - 0.5) * 0.10
      );

      appendCurvedSprig(
        foliage,
        node.clone().addScaledVector(jitterDir, -0.22),
        jitterDir,
        w,
        l,
        roll,
        0.26 + rand() * 0.18,
        0.22 + rand() * 0.16,
        crownCenter,
        crownRadius,
        sprigCol
      );
    }
  };

  // 2. Primary curving limbs forking organically from upper trunk
  for (let b = 0; b < limbCount; b++) {
    const startT = b === 0 ? 0.94 : THREE.MathUtils.lerp(0.62, 0.98, b / limbCount);
    const basePt = trunkCurve.getPoint(startT);
    const isCentralLeader = b === 0;
    const ang = (b / Math.max(1, limbCount - 1)) * Math.PI * 2 + (rand() - 0.5) * 0.45;
    const limbReach = isCentralLeader
      ? spread * 0.35
      : spread * (0.72 + rand() * 0.36);
    const limbRise = isCentralLeader
      ? spread * 1.05
      : spread * (0.58 + rand() * 0.44);

    const midPt = new THREE.Vector3(
      basePt.x + Math.cos(ang) * limbReach * 0.56 + (rand() - 0.5) * 0.35,
      basePt.y + limbRise * 0.58,
      basePt.z + Math.sin(ang) * limbReach * 0.56 + (rand() - 0.5) * 0.35
    );
    const tipPt = new THREE.Vector3(
      basePt.x + Math.cos(ang) * limbReach,
      basePt.y + limbRise,
      basePt.z + Math.sin(ang) * limbReach
    );

    const limbCurve = new THREE.CatmullRomCurve3([basePt, midPt, tipPt]);
    const limbR0 = trunkR * (isCentralLeader ? 0.48 : 0.44 - b * 0.025);
    const limbR1 = limbR0 * 0.34;
    appendTaperedBranch(wood, limbCurve, limbR0, limbR1, 5, 6, 2.0);

    // 3. Secondary sub-branches forking left, right & upward along each primary limb
    const subCount = isCentralLeader ? 4 : 3;
    for (let s = 0; s < subCount; s++) {
      const st = THREE.MathUtils.lerp(0.45, 0.96, s / Math.max(1, subCount - 1));
      const subOrigin = limbCurve.getPoint(st);
      const sideSign = s % 2 === 0 ? 1 : -1;
      const subAng = ang + sideSign * (0.48 + rand() * 0.52);
      const subLen = spread * (0.38 + rand() * 0.28);
      const subRise = spread * (0.22 + rand() * 0.35);

      const subMid = new THREE.Vector3(
        subOrigin.x + Math.cos(subAng) * subLen * 0.52,
        subOrigin.y + subRise * 0.58,
        subOrigin.z + Math.sin(subAng) * subLen * 0.52
      );
      const subTip = new THREE.Vector3(
        subOrigin.x + Math.cos(subAng) * subLen,
        subOrigin.y + subRise,
        subOrigin.z + Math.sin(subAng) * subLen
      );
      const subCurve = new THREE.CatmullRomCurve3([subOrigin, subMid, subTip]);
      appendTaperedBranch(wood, subCurve, limbR1 * 1.15, limbR1 * 0.28, 3, 5, 1.2);

      // Mount lush airy leaf sprigs at both mid-branch and outer tip
      const outMid = subMid.clone().sub(crownCenter).normalize();
      const outTip = subTip.clone().sub(crownCenter).normalize();
      mountSprigCluster(subMid, outMid, 3, 0.95);
      mountSprigCluster(subTip, outTip, 4, 1.05);
    }

    // Lush crown cluster at the primary limb tip itself
    const limbTipOut = tipPt.clone().sub(crownCenter).normalize();
    mountSprigCluster(tipPt, limbTipOut, 4, 1.05);
  }

  return {
    woodGeo: finalizeGeometry(wood, false),
    foliageGeo: finalizeGeometry(foliage, false),
  };
}

/**
 * Builds a realistic Alpine Norway Spruce / Pine tree archetype:
 * tall slender bark trunk + 8 whorls of real drooping curved 3D woody branches +
 * ~160 feathery transparent evergreen needle sprigs (ZERO solid cones!).
 */
export function buildSpruceTreeArchetype(seed: number): TreeArchetypeGeometries {
  const rand = seededRandom(seed);
  const wood = createAccumulator();
  const foliage = createAccumulator();

  const height = 10.6;
  const trunkR = 0.32;
  const swayX = (rand() - 0.5) * 0.22;
  const swayZ = (rand() - 0.5) * 0.22;

  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.28, 0),
    new THREE.Vector3(swayX * 0.5, height * 0.35, swayZ * 0.5),
    new THREE.Vector3(swayX, height * 0.72, swayZ),
    new THREE.Vector3(swayX * 0.7, height, swayZ * 0.7),
  ]);
  appendTaperedBranch(wood, trunkCurve, trunkR, 0.035, 9, 8, 4.2, true);

  const crownCenter = new THREE.Vector3(swayX * 0.5, height * 0.52, swayZ * 0.5);
  const crownRadius = 4.6;
  const sprigCol = new THREE.Color();

  // 8 organic tiers of woody boughs radiating radially from low skirt to spire
  const tierCount = 8;
  for (let tier = 0; tier < tierCount; tier++) {
    const frac = tier / (tierCount - 1); // 0 = bottom, 1 = near apex
    const tTrunk = THREE.MathUtils.lerp(0.17, 0.90, frac);
    const origin = trunkCurve.getPoint(tTrunk);
    const boughsInTier = tier < 4 ? 6 : tier < 6 ? 5 : 4;
    const boughLen = THREE.MathUtils.lerp(2.75, 0.62, Math.pow(frac, 0.92));
    const boughR0 = THREE.MathUtils.lerp(0.11, 0.032, frac);
    const phase = tier * 0.85 + rand() * 0.35;

    for (let b = 0; b < boughsInTier; b++) {
      const ang = phase + (b / boughsInTier) * Math.PI * 2 + (rand() - 0.5) * 0.26;
      const len = boughLen * (0.86 + rand() * 0.28);
      // Real Norway spruce bough profile: sweeps outward & slightly downward, then gently upturns at tip
      const droop = THREE.MathUtils.lerp(0.58, 0.06, frac);
      const mid = new THREE.Vector3(
        origin.x + Math.cos(ang) * len * 0.56,
        origin.y - droop * 0.85,
        origin.z + Math.sin(ang) * len * 0.56
      );
      const tip = new THREE.Vector3(
        origin.x + Math.cos(ang) * len,
        origin.y - droop * 0.45 + 0.14,
        origin.z + Math.sin(ang) * len
      );
      const bCurve = new THREE.CatmullRomCurve3([origin, mid, tip]);
      appendTaperedBranch(wood, bCurve, boughR0, boughR0 * 0.25, 3, 5, 1.0);

      // Mount feathery curved evergreen needle sprigs along the woody bough (main + left/right shoots)
      const dir = tip.clone().sub(origin).normalize();
      const perp = new THREE.Vector3(-dir.z, 0, dir.x).normalize();

      const shootCount = tier < 5 ? 4 : 3;
      for (let s = 0; s < shootCount; s++) {
        const st = THREE.MathUtils.lerp(0.28, 0.92, s / Math.max(1, shootCount - 1));
        const pt = bCurve.getPoint(st);
        const side = s === shootCount - 1 ? 0 : s % 2 === 0 ? 1 : -1;
        const sDir = dir
          .clone()
          .addScaledVector(perp, side * 0.42)
          .add(new THREE.Vector3(0, 0.14 + (rand() - 0.5) * 0.22, 0))
          .normalize();

        const sz = THREE.MathUtils.lerp(1.55, 0.72, frac) * (0.85 + rand() * 0.28);
        sprigCol.setRGB(
          0.92 + (rand() - 0.5) * 0.12,
          0.98 + (rand() - 0.5) * 0.08,
          0.92 + (rand() - 0.5) * 0.10
        );

        // Two subtly crossed feathery planes per bough node so it reads lush & full from every angle
        appendCurvedSprig(
          foliage,
          pt,
          sDir,
          sz * 1.05,
          sz * 1.15,
          (rand() - 0.5) * 0.55,
          0.22,
          0.18,
          crownCenter,
          crownRadius,
          sprigCol
        );
        if (s === shootCount - 1 || s === 1) {
          appendCurvedSprig(
            foliage,
            pt,
            sDir,
            sz * 0.95,
            sz * 1.05,
            Math.PI * 0.45 + (rand() - 0.5) * 0.35,
            0.18,
            0.16,
            crownCenter,
            crownRadius,
            sprigCol
          );
        }
      }
    }
  }

  // Feathery upright spruce spire crown leader shoots at apex
  const apexPt = trunkCurve.getPoint(0.92);
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2;
    const sDir = new THREE.Vector3(Math.cos(a) * 0.26, 0.96, Math.sin(a) * 0.26).normalize();
    sprigCol.setRGB(0.98, 1.04, 0.94);
    appendCurvedSprig(
      foliage,
      apexPt,
      sDir,
      0.95,
      1.55,
      a,
      0.12,
      0.12,
      crownCenter,
      crownRadius,
      sprigCol
    );
  }

  return {
    woodGeo: finalizeGeometry(wood, false),
    foliageGeo: finalizeGeometry(foliage, false),
  };
}

/**
 * Builds a realistic leafy woodland shrub (multi-stem arched botanical oak sprigs, ZERO balls!).
 */
export function buildLeafyShrubArchetype(seed: number): THREE.BufferGeometry {
  const rand = seededRandom(seed);
  const foliage = createAccumulator();
  const crownCenter = new THREE.Vector3(0, 0.45, 0);
  const crownRadius = 1.15;
  const col = new THREE.Color();

  const sprigCount = 16;
  for (let i = 0; i < sprigCount; i++) {
    const ring = i < 10 ? 0 : 1;
    const ang = (i / (ring === 0 ? 10 : 6)) * Math.PI * 2 + (rand() - 0.5) * 0.45;
    const pitch = ring === 0 ? 0.36 + rand() * 0.32 : 0.72 + rand() * 0.25;
    const dir = new THREE.Vector3(
      Math.cos(ang) * Math.cos(pitch),
      Math.sin(pitch),
      Math.sin(ang) * Math.cos(pitch)
    ).normalize();

    const origin = new THREE.Vector3(
      Math.cos(ang) * 0.14,
      0.04 + ring * 0.14,
      Math.sin(ang) * 0.14
    );

    col.setRGB(
      0.86 + (rand() - 0.5) * 0.12,
      0.96 + (rand() - 0.5) * 0.08,
      0.82 + (rand() - 0.5) * 0.10
    );

    appendCurvedSprig(
      foliage,
      origin,
      dir,
      0.95 + rand() * 0.35,
      1.05 + rand() * 0.42,
      (rand() - 0.5) * 1.1,
      0.24,
      0.2,
      crownCenter,
      crownRadius,
      col
    );
  }

  return finalizeGeometry(foliage, false);
}

/**
 * Builds a lush sculpted 3D wild meadow grass tuft (11 individually tapering, curved,
 * pointed 3D grass blades with rich root-to-tip sunlit gradient for 2,800+ instanced tufts!).
 */
export function buildMeadowGrassTuftGeometry(seed = 9011): THREE.BufferGeometry {
  const rand = seededRandom(seed);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  const bladeCount = 11;
  const segs = 3;
  const cRoot = new THREE.Color(0x233818);
  const cMid = new THREE.Color(0x4c782a);
  const cTip = new THREE.Color(0x93b84c);
  const cBlade = new THREE.Color();

  for (let b = 0; b < bladeCount; b++) {
    const vOffset = positions.length / 3;
    const ang = (b / bladeCount) * Math.PI * 2 + (rand() - 0.5) * 0.42;
    const rootRad = rand() * 0.16;
    const rx = Math.cos(ang) * rootRad;
    const rz = Math.sin(ang) * rootRad;

    const h = 0.24 + rand() * 0.36;
    const baseW = 0.028 + rand() * 0.018;
    const lean = 0.14 + rand() * 0.26;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const perpX = -sinA;
    const perpZ = cosA;
    const hueShift = (rand() - 0.5) * 0.04;

    for (let s = 0; s <= segs; s++) {
      const t = s / segs; // 0 = root, 1 = sharp pointed tip
      const arch = t * t * lean;
      const cx = rx + cosA * arch;
      const cz = rz + sinA * arch;
      const cy = Math.sin(t * Math.PI * 0.52) * h;

      // Smooth upward-tilted grass normal so blades glow richly under sunset directional light
      const nx = cosA * 0.28;
      const ny = 0.92;
      const nz = sinA * 0.28;
      const nLen = Math.hypot(nx, ny, nz);

      if (t < 0.5) {
        cBlade.copy(cRoot).lerp(cMid, t * 2);
      } else {
        cBlade.copy(cMid).lerp(cTip, (t - 0.5) * 2);
      }
      cBlade.offsetHSL(hueShift, 0, 0);

      if (s === segs) {
        // Sharp single pointed tip vertex
        positions.push(cx, cy, cz);
        normals.push(nx / nLen, ny / nLen, nz / nLen);
        uvs.push(0.5, 1.0);
        colors.push(cBlade.r, cBlade.g, cBlade.b);
      } else {
        const halfW = baseW * (1.0 - t * 0.82);
        positions.push(cx - perpX * halfW, cy, cz - perpZ * halfW);
        normals.push(nx / nLen, ny / nLen, nz / nLen);
        uvs.push(0.0, t);
        colors.push(cBlade.r, cBlade.g, cBlade.b);

        positions.push(cx + perpX * halfW, cy, cz + perpZ * halfW);
        normals.push(nx / nLen, ny / nLen, nz / nLen);
        uvs.push(1.0, t);
        colors.push(cBlade.r, cBlade.g, cBlade.b);
      }
    }

    // Quads for lower segments + pointed triangle at the top tip
    for (let s = 0; s < segs - 1; s++) {
      const i0 = vOffset + s * 2;
      const i1 = i0 + 1;
      const i2 = i0 + 2;
      const i3 = i0 + 3;
      indices.push(i0, i1, i2, i1, i3, i2);
    }
    const baseTip = vOffset + (segs - 1) * 2;
    indices.push(baseTip, baseTip + 1, baseTip + 2);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  return geo;
}

export interface YggdrasilWorldTreeGeometries {
  woodGeo: THREE.BufferGeometry;
  foliageGeo: THREE.BufferGeometry;
  veinsGeo: THREE.BufferGeometry;
  tendrilsGeo: THREE.BufferGeometry;
}

/**
 * Appends a graceful crossed-ribbon hanging bioluminescent willow/moss tendril
 * anchored at `anchor` and draping downward by `length`.
 * Vertex color stores (phase01, swayAmp, tipGlow) for wind sway shader animation.
 */
function appendHangingTendril(
  acc: MeshAccumulator,
  anchor: THREE.Vector3,
  length: number,
  topWidth: number,
  driftX: number,
  driftZ: number,
  phase01: number,
  swayAmp: number,
  brightness: number
): void {
  const segs = 7;
  // Two intersecting vertical ribbons (at 0° and 90°) so every tendril has soft volume from any angle
  for (let plane = 0; plane < 2; plane++) {
    const vOffset = acc.positions.length / 3;
    const planeAng = phase01 * Math.PI * 2 + plane * (Math.PI * 0.5);
    const px = Math.cos(planeAng);
    const pz = Math.sin(planeAng);
    const nx = -pz;
    const nz = px;

    for (let s = 0; s <= segs; s++) {
      const v = s / segs; // 0 = branch attachment, 1 = glowing hanging tip
      const curveBend = v * v;
      const cx = anchor.x + driftX * curveBend + Math.sin(v * Math.PI * 1.4 + phase01 * 6.28) * 0.08 * v;
      const cz = anchor.z + driftZ * curveBend + Math.cos(v * Math.PI * 1.2 + phase01 * 6.28) * 0.08 * v;
      const cy = anchor.y - v * length;
      // Gently taper to a delicate pointed filament tip
      const halfW = topWidth * (1.0 - v * 0.86) * (0.85 + 0.15 * Math.sin(v * Math.PI * 3.0));

      acc.positions.push(cx - px * halfW, cy, cz - pz * halfW);
      acc.normals.push(nx, 0.15, nz);
      acc.uvs.push(0.0, v);
      acc.colors.push(phase01, swayAmp, brightness);

      acc.positions.push(cx + px * halfW, cy, cz + pz * halfW);
      acc.normals.push(nx, 0.15, nz);
      acc.uvs.push(1.0, v);
      acc.colors.push(phase01, swayAmp, brightness);
    }

    for (let s = 0; s < segs; s++) {
      const i0 = vOffset + s * 2;
      const i1 = i0 + 1;
      const i2 = i0 + 2;
      const i3 = i0 + 3;
      acc.indices.push(i0, i1, i2, i1, i3, i2);
    }
  }
}

/**
 * Builds a monumental, graceful, sinuous mythic World Tree (Yggdrasil):
 * - Waist-cinched helically braided 6-strand ancient trunk around a sculpted core
 * - 10 sprawling undulating surface roots with forked rootlets gripping the earth
 * - Multi-tiered sweeping S-curved arching boughs (lower weeping cathedral arch +
 *   soaring upper tier + graceful summit crown) with 36 secondary & 48 tertiary branches
 * - ~460 curved botanical oak sprigs arranged in billowing layered cloud-pads
 * - 3 luminous spiraling arcane heartwood veins woven between the braided strands
 * - ~86 cascading bioluminescent willow/moss tendrils draping beneath the sweeping boughs
 */
export function buildYggdrasilWorldTreeGeometry(seed: number): YggdrasilWorldTreeGeometries {
  const rand = seededRandom(seed);
  const wood = createAccumulator();
  const foliage = createAccumulator();
  const veins = createAccumulator();
  const tendrils = createAccumulator();

  const trunkTopY = 6.1;

  // 1. Subtle sinuous inner heartwood trunk core (grounds the braided strands cleanly)
  const coreCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.55, 0),
    new THREE.Vector3(0.14, 1.35, -0.1),
    new THREE.Vector3(-0.08, 3.1, 0.12),
    new THREE.Vector3(0.12, 4.75, -0.06),
    new THREE.Vector3(0.0, trunkTopY + 0.4, 0.0),
  ]);
  appendTaperedBranch(wood, coreCurve, 0.84, 0.46, 16, 12, 3.6, true);

  // 2. Six monumental helically braided outer root-trunks (cinched organic hourglass silhouette!)
  const strandCount = 6;
  const strandTopAnchors: { pos: THREE.Vector3; angle: number }[] = [];

  for (let i = 0; i < strandCount; i++) {
    const baseAng = (i / strandCount) * Math.PI * 2 + (rand() - 0.5) * 0.16;
    const twistTotal = 1.65 + (rand() - 0.5) * 0.25; // ~95 degrees graceful helical sweep
    const pts: THREE.Vector3[] = [];
    const ctrlCount = 7;

    for (let k = 0; k < ctrlCount; k++) {
      const t = k / (ctrlCount - 1);
      const y = THREE.MathUtils.lerp(-0.45, trunkTopY + 0.25, t);
      const ang = baseAng + twistTotal * Math.pow(t, 0.92) + Math.sin(t * Math.PI * 2.0 + i) * 0.1;

      // Hourglass flare: wide sculpted root base -> graceful cinched waist -> flaring bough chalice
      const baseFlare = Math.pow(Math.max(0, 1 - t * 2.15), 2.1) * 0.95;
      const crownFlare = Math.pow(Math.max(0, (t - 0.62) / 0.38), 1.8) * 0.72;
      const waistR = 0.62 + Math.sin(t * Math.PI + i * 1.1) * 0.08;
      const rad = waistR + baseFlare + crownFlare;

      const corePt = coreCurve.getPoint(Math.min(1, Math.max(0, t)));
      pts.push(new THREE.Vector3(corePt.x + Math.cos(ang) * rad, y, corePt.z + Math.sin(ang) * rad));
    }

    const strandCurve = new THREE.CatmullRomCurve3(pts);
    const r0 = 0.52 + rand() * 0.08;
    const r1 = 0.34 + rand() * 0.05;
    appendTaperedBranch(wood, strandCurve, r0, r1, 20, 10, 4.2, false);

    strandTopAnchors.push({
      pos: pts[pts.length - 1].clone(),
      angle: baseAng + twistTotal,
    });
  }

  // 3. Three delicate glowing arcane sap veins spiraling gracefully inside the braided trunk grooves
  for (let v = 0; v < 3; v++) {
    const startAng = (v / 3) * Math.PI * 2 + 0.52;
    const twistTotal = 1.72;
    const vPts: THREE.Vector3[] = [];
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      const y = THREE.MathUtils.lerp(0.15, trunkTopY + 1.1, t);
      const ang = startAng + twistTotal * Math.pow(t, 0.92);
      const baseFlare = Math.pow(Math.max(0, 1 - t * 2.15), 2.1) * 0.82;
      const crownFlare = Math.pow(Math.max(0, (t - 0.58) / 0.42), 1.65) * 1.25;
      const rad = 0.66 + baseFlare + crownFlare;
      const corePt = coreCurve.getPoint(Math.min(1, t));
      vPts.push(new THREE.Vector3(corePt.x + Math.cos(ang) * rad, y, corePt.z + Math.sin(ang) * rad));
    }
    const veinCurve = new THREE.CatmullRomCurve3(vPts);
    appendTaperedBranch(veins, veinCurve, 0.085, 0.025, 20, 6, 3.0, false);
  }

  // 4. Ten sprawling sinuous surface roots arching over the mossy mound & dipping into the spring
  const rootCount = 10;
  for (let r = 0; r < rootCount; r++) {
    const ang = (r / rootCount) * Math.PI * 2 + (rand() - 0.5) * 0.24;
    const isMajor = r % 2 === 0;
    const reach = isMajor ? 5.2 + rand() * 1.65 : 3.8 + rand() * 1.25;
    const startY = isMajor ? 2.25 + rand() * 0.45 : 1.55 + rand() * 0.35;
    const curveDir = (r % 2 === 0 ? 1 : -1) * (0.28 + rand() * 0.24);

    const p0 = new THREE.Vector3(Math.cos(ang) * 0.78, startY, Math.sin(ang) * 0.78);
    const p1 = new THREE.Vector3(
      Math.cos(ang + curveDir * 0.2) * (reach * 0.24),
      startY * 0.56 + 0.25,
      Math.sin(ang + curveDir * 0.2) * (reach * 0.24)
    );
    const p2 = new THREE.Vector3(
      Math.cos(ang + curveDir * 0.48) * (reach * 0.48),
      0.58 + rand() * 0.28, // organic arch crest over spring edge / mossy stone
      Math.sin(ang + curveDir * 0.48) * (reach * 0.48)
    );
    const p3 = new THREE.Vector3(
      Math.cos(ang + curveDir * 0.72) * (reach * 0.74),
      0.24 + rand() * 0.16,
      Math.sin(ang + curveDir * 0.72) * (reach * 0.74)
    );
    const p4 = new THREE.Vector3(
      Math.cos(ang + curveDir * 0.92) * reach,
      -0.36,
      Math.sin(ang + curveDir * 0.92) * reach
    );

    const rootCurve = new THREE.CatmullRomCurve3([p0, p1, p2, p3, p4]);
    const rStart = isMajor ? 0.42 : 0.28;
    const rEnd = isMajor ? 0.075 : 0.05;
    appendTaperedBranch(wood, rootCurve, rStart, rEnd, 14, 8, 2.8, false);

    // Forked secondary rootlet curving off the arch into the mossy sanctuary
    if (isMajor) {
      const forkOrigin = rootCurve.getPoint(0.42);
      const forkAng = ang + curveDir * 0.45 + (r % 4 === 0 ? 0.55 : -0.55);
      const forkLen = 2.1 + rand() * 1.1;
      const fMid = new THREE.Vector3(
        forkOrigin.x + Math.cos(forkAng) * forkLen * 0.55,
        Math.max(0.22, forkOrigin.y * 0.62),
        forkOrigin.z + Math.sin(forkAng) * forkLen * 0.55
      );
      const fEnd = new THREE.Vector3(
        forkOrigin.x + Math.cos(forkAng + 0.18) * forkLen,
        -0.32,
        forkOrigin.z + Math.sin(forkAng + 0.18) * forkLen
      );
      appendTaperedBranch(
        wood,
        new THREE.CatmullRomCurve3([forkOrigin, fMid, fEnd]),
        0.19,
        0.04,
        8,
        6,
        1.6,
        false
      );
    }
  }

  // Crown lighting reference for lush painterly canopy shading
  const crownCenter = new THREE.Vector3(0, 9.6, 0);
  const crownRadius = 7.6;
  const sprigCol = new THREE.Color();

  // Mounts a cloud-like layered botanical foliage pad with natural sunlit rim variation
  const mountCanopyCloud = (
    node: THREE.Vector3,
    outDir: THREE.Vector3,
    count: number,
    sizeMul: number,
    flattenY = 0.62
  ) => {
    for (let k = 0; k < count; k++) {
      const ang = (k / Math.max(1, count)) * Math.PI * 2 + rand() * 0.85;
      const radialSpread = 0.55 + rand() * 0.55;
      const jitterDir = new THREE.Vector3(
        outDir.x * 0.55 + Math.cos(ang) * radialSpread,
        Math.max(-0.15, outDir.y * 0.45 + (rand() - 0.28) * flattenY),
        outDir.z * 0.55 + Math.sin(ang) * radialSpread
      ).normalize();

      const w = (1.72 + rand() * 0.78) * sizeMul;
      const l = (1.85 + rand() * 0.85) * sizeMul;
      const roll = (k / Math.max(1, count)) * Math.PI + (rand() - 0.5) * 1.1;

      // Subtle sun-dappled emerald/gold leaf tone variation (keeps seasonal tint clean!)
      const sunLift = THREE.MathUtils.clamp((node.y - 6.8) / 5.5, 0, 1);
      sprigCol.setRGB(
        0.90 + sunLift * 0.14 + (rand() - 0.5) * 0.08,
        0.96 + sunLift * 0.08 + (rand() - 0.5) * 0.06,
        0.86 + (1 - sunLift) * 0.08 + (rand() - 0.5) * 0.08
      );

      appendCurvedSprig(
        foliage,
        node.clone().addScaledVector(jitterDir, -0.25),
        jitterDir,
        w,
        l,
        roll,
        0.28 + rand() * 0.22,
        0.24 + rand() * 0.16,
        crownCenter,
        crownRadius,
        sprigCol
      );
    }
  };

  // Helper to spawn a graceful cascading cluster of luminous willow tendrils beneath a bough
  const drapeTendrilsAlong = (curve: THREE.CatmullRomCurve3, count: number, minLen: number, maxLen: number) => {
    for (let i = 0; i < count; i++) {
      const t = THREE.MathUtils.lerp(0.32, 0.96, (i + rand() * 0.4) / count);
      const anchor = curve.getPoint(Math.min(0.98, t));
      anchor.x += (rand() - 0.5) * 0.35;
      anchor.z += (rand() - 0.5) * 0.35;
      anchor.y -= 0.08;
      const len = THREE.MathUtils.lerp(minLen, maxLen, rand());
      // Never touch the ground; leave an ethereal hovering curtain clearance
      const clampedLen = Math.min(len, Math.max(1.1, anchor.y - 1.55));
      appendHangingTendril(
        tendrils,
        anchor,
        clampedLen,
        0.048 + rand() * 0.032,
        (rand() - 0.5) * 0.38,
        (rand() - 0.5) * 0.38,
        rand(),
        0.65 + rand() * 0.65,
        0.72 + rand() * 0.35
      );
    }
  };

  // 5. Lower Sweeping Cathedral-Arch Boughs (6 grand sinuous S-curved limbs fanning wide!)
  for (let b = 0; b < strandCount; b++) {
    const anchor = strandTopAnchors[b];
    const ang = anchor.angle + (rand() - 0.5) * 0.18;
    const sweepTwist = (b % 2 === 0 ? 1 : -1) * (0.24 + rand() * 0.18);
    const reach = 5.6 + rand() * 1.45;
    const rise = 2.6 + rand() * 1.05;

    const p0 = anchor.pos.clone().add(new THREE.Vector3(0, -0.35, 0));
    const p1 = new THREE.Vector3(
      p0.x + Math.cos(ang + sweepTwist * 0.25) * reach * 0.32,
      p0.y + rise * 0.56,
      p0.z + Math.sin(ang + sweepTwist * 0.25) * reach * 0.32
    );
    const p2 = new THREE.Vector3(
      p0.x + Math.cos(ang + sweepTwist * 0.6) * reach * 0.68,
      p0.y + rise * 1.02, // graceful apex of arch
      p0.z + Math.sin(ang + sweepTwist * 0.6) * reach * 0.68
    );
    const p3 = new THREE.Vector3(
      p0.x + Math.cos(ang + sweepTwist) * reach,
      p0.y + rise * 0.78, // gentle weeping outer sweep!
      p0.z + Math.sin(ang + sweepTwist) * reach
    );

    const boughCurve = new THREE.CatmullRomCurve3([p0, p1, p2, p3]);
    appendTaperedBranch(wood, boughCurve, 0.36, 0.085, 13, 8, 2.8, false);

    // Drape luminous willow/moss tendrils gracefully from underside of sweeping bough
    drapeTendrilsAlong(boughCurve, 6, 2.0, 4.1);

    // 3 arching secondary sub-boughs forking outward & upward from each grand lower bough
    for (let s = 0; s < 3; s++) {
      const st = THREE.MathUtils.lerp(0.36, 0.88, s / 2);
      const subOrig = boughCurve.getPoint(st);
      const side = s === 1 ? 0 : s === 0 ? -1 : 1;
      const subAng = ang + sweepTwist * st + side * (0.52 + rand() * 0.32);
      const subReach = 2.35 + rand() * 1.15;
      const subRise = s === 1 ? 1.55 + rand() * 0.55 : 0.75 + rand() * 0.65;

      const sMid = new THREE.Vector3(
        subOrig.x + Math.cos(subAng) * subReach * 0.54,
        subOrig.y + subRise * 0.82,
        subOrig.z + Math.sin(subAng) * subReach * 0.54
      );
      const sTip = new THREE.Vector3(
        subOrig.x + Math.cos(subAng + side * 0.16) * subReach,
        subOrig.y + subRise * 0.68,
        subOrig.z + Math.sin(subAng + side * 0.16) * subReach
      );

      const subCurve = new THREE.CatmullRomCurve3([subOrig, sMid, sTip]);
      appendTaperedBranch(wood, subCurve, 0.15, 0.04, 7, 6, 1.5, false);

      drapeTendrilsAlong(subCurve, 2, 1.5, 3.0);

      // Billowing layered foliage pads along mid and tip of sub-bough
      mountCanopyCloud(sMid, sMid.clone().sub(crownCenter).normalize(), 4, 1.05, 0.52);
      mountCanopyCloud(sTip, sTip.clone().sub(crownCenter).normalize(), 6, 1.18, 0.48);
    }

    // Lush cloud-pad crowning the outer weeping tip of the primary bough
    mountCanopyCloud(p3, p3.clone().sub(crownCenter).normalize(), 6, 1.22, 0.46);
  }

  // 6. Upper Soaring Tier (4 majestic ascending boughs creating the sculpted second cathedral dome)
  const upperCount = 4;
  for (let u = 0; u < upperCount; u++) {
    const ang = (u / upperCount) * Math.PI * 2 + 0.48 + (rand() - 0.5) * 0.22;
    const twist = (u % 2 === 0 ? -1 : 1) * 0.32;
    const reach = 3.65 + rand() * 1.15;
    const rise = 4.45 + rand() * 1.1;

    const u0 = new THREE.Vector3(Math.cos(ang) * 0.35, trunkTopY - 0.15, Math.sin(ang) * 0.35);
    const u1 = new THREE.Vector3(
      Math.cos(ang + twist * 0.35) * reach * 0.38,
      u0.y + rise * 0.48,
      Math.sin(ang + twist * 0.35) * reach * 0.38
    );
    const u2 = new THREE.Vector3(
      Math.cos(ang + twist * 0.72) * reach * 0.76,
      u0.y + rise * 0.92,
      Math.sin(ang + twist * 0.72) * reach * 0.76
    );
    const u3 = new THREE.Vector3(
      Math.cos(ang + twist) * reach,
      u0.y + rise * 0.98,
      Math.sin(ang + twist) * reach
    );

    const upperCurve = new THREE.CatmullRomCurve3([u0, u1, u2, u3]);
    appendTaperedBranch(wood, upperCurve, 0.27, 0.068, 12, 7, 2.5, false);

    drapeTendrilsAlong(upperCurve, 3, 1.8, 3.4);

    for (let s = 0; s < 3; s++) {
      const st = THREE.MathUtils.lerp(0.45, 0.94, s / 2);
      const orig = upperCurve.getPoint(st);
      const side = s % 2 === 0 ? 1 : -1;
      const sAng = ang + twist * st + side * (0.48 + rand() * 0.35);
      const sLen = 1.9 + rand() * 0.9;
      const sRise = 0.95 + rand() * 0.65;
      const sMid = new THREE.Vector3(
        orig.x + Math.cos(sAng) * sLen * 0.55,
        orig.y + sRise * 0.65,
        orig.z + Math.sin(sAng) * sLen * 0.55
      );
      const sTip = new THREE.Vector3(
        orig.x + Math.cos(sAng) * sLen,
        orig.y + sRise,
        orig.z + Math.sin(sAng) * sLen
      );
      appendTaperedBranch(wood, new THREE.CatmullRomCurve3([orig, sMid, sTip]), 0.11, 0.032, 6, 5, 1.3, false);

      mountCanopyCloud(sMid, sMid.clone().sub(crownCenter).normalize(), 4, 1.08, 0.55);
      mountCanopyCloud(sTip, sTip.clone().sub(crownCenter).normalize(), 5, 1.15, 0.52);
    }

    mountCanopyCloud(u3, u3.clone().sub(crownCenter).normalize(), 6, 1.18, 0.54);
  }

  // 7. Graceful Sinuous Summit Spire & Ethereal Crown Dome (gives Yggdrasil a noble domed apex)
  const spireCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, trunkTopY - 0.1, 0),
    new THREE.Vector3(0.28, trunkTopY + 1.8, -0.22),
    new THREE.Vector3(-0.2, trunkTopY + 3.85, 0.24),
    new THREE.Vector3(0.12, trunkTopY + 5.45, -0.08),
  ]);
  appendTaperedBranch(wood, spireCurve, 0.24, 0.05, 11, 7, 2.4, false);

  for (let c = 0; c < 5; c++) {
    const ct = THREE.MathUtils.lerp(0.45, 0.96, c / 4);
    const cOrig = spireCurve.getPoint(ct);
    const cAng = (c / 5) * Math.PI * 2 + 0.3;
    const cLen = THREE.MathUtils.lerp(2.4, 1.35, c / 4);
    const cRise = THREE.MathUtils.lerp(1.15, 0.85, c / 4);
    const cMid = new THREE.Vector3(
      cOrig.x + Math.cos(cAng) * cLen * 0.55,
      cOrig.y + cRise * 0.72,
      cOrig.z + Math.sin(cAng) * cLen * 0.55
    );
    const cTip = new THREE.Vector3(
      cOrig.x + Math.cos(cAng) * cLen,
      cOrig.y + cRise,
      cOrig.z + Math.sin(cAng) * cLen
    );
    appendTaperedBranch(wood, new THREE.CatmullRomCurve3([cOrig, cMid, cTip]), 0.10, 0.028, 6, 5, 1.2, false);
    mountCanopyCloud(cTip, new THREE.Vector3(Math.cos(cAng) * 0.5, 0.85, Math.sin(cAng) * 0.5), 6, 1.16, 0.55);
  }

  // Crowning sunburst dome pad right atop the spire
  const apexPt = spireCurve.getPoint(1.0);
  mountCanopyCloud(apexPt.clone().add(new THREE.Vector3(0, 0.25, 0)), new THREE.Vector3(0, 1, 0), 9, 1.24, 0.52);

  return {
    woodGeo: finalizeGeometry(wood, false),
    foliageGeo: finalizeGeometry(foliage, false),
    veinsGeo: finalizeGeometry(veins, false),
    tendrilsGeo: finalizeGeometry(tendrils, false),
  };
}

