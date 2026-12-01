import * as THREE from 'three';
import { groundHeightAt, riverCenterX, riverHalfWidth } from './valleyWorld';

export interface CircleCollider {
  type: 'circle';
  x: number;
  z: number;
  radius: number;
  maxY?: number;
}

export interface ObbCollider {
  type: 'obb';
  cx: number;
  cz: number;
  hx: number;
  hz: number;
  rotY: number;
  maxY?: number;
}

export type WorldCollider = CircleCollider | ObbCollider;

export const WATER_LEVEL = -0.26;
const WATER_WALK_MIN_Y = WATER_LEVEL + 0.14; // Dry mossy shoreline edge

export const BRIDGE_Z = -128;
const BRIDGE_X = riverCenterX(BRIDGE_Z);
export const BRIDGE_HALF_SPAN = 17.5;
export const BRIDGE_WIDTH = 4.6;

/**
 * Shared humpback arch deck elevation profile for the 3-Arch Lantern Bridge.
 * Peaks gracefully at y = 3.90m over the river and meets both mossy banks flush at y = 1.18m.
 */
export function bridgeDeckYAt(localX: number): number {
  const nx = THREE.MathUtils.clamp(localX / BRIDGE_HALF_SPAN, -1, 1);
  return 1.18 + 2.72 * (1 - nx * nx);
}

const CIT_X = 10.6;
const CIT_Z = -156;
const CIT_ROT_Y = -0.48;
const CIT_TERRACE_TOP_Y = 2.1;

/**
 * Converts a local (lx, lz) point inside a Three.js Group rotated around Y by rotY
 * into world XZ coordinates. Matches Object3D rotation.y convention:
 * x' = x * cos(rotY) + z * sin(rotY)
 * z' = -x * sin(rotY) + z * cos(rotY)
 */
export function localToWorldXZ(
  originX: number,
  originZ: number,
  rotY: number,
  lx: number,
  lz: number
): { x: number; z: number } {
  const c = Math.cos(rotY);
  const s = Math.sin(rotY);
  return {
    x: originX + lx * c + lz * s,
    z: originZ - lx * s + lz * c,
  };
}

/** Inverse transform: world (wx, wz) into a Group's local XZ frame */
function worldToLocalXZ(
  originX: number,
  originZ: number,
  rotY: number,
  wx: number,
  wz: number
): { lx: number; lz: number } {
  const dx = wx - originX;
  const dz = wz - originZ;
  const c = Math.cos(rotY);
  const s = Math.sin(rotY);
  return {
    lx: dx * c - dz * s,
    lz: dx * s + dz * c,
  };
}

export function createLocalCircleCollider(
  originX: number,
  originZ: number,
  rotY: number,
  lx: number,
  lz: number,
  radius: number,
  maxY?: number
): CircleCollider {
  const w = localToWorldXZ(originX, originZ, rotY, lx, lz);
  return maxY !== undefined
    ? { type: 'circle', x: w.x, z: w.z, radius, maxY }
    : { type: 'circle', x: w.x, z: w.z, radius };
}

export function createLocalObbCollider(
  originX: number,
  originZ: number,
  rotY: number,
  lx: number,
  lz: number,
  hx: number,
  hz: number,
  extraRotY = 0,
  maxY?: number
): ObbCollider {
  const w = localToWorldXZ(originX, originZ, rotY, lx, lz);
  return maxY !== undefined
    ? {
        type: 'obb',
        cx: w.x,
        cz: w.z,
        hx,
        hz,
        rotY: rotY + extraRotY,
        maxY,
      }
    : {
        type: 'obb',
        cx: w.x,
        cz: w.z,
        hx,
        hz,
        rotY: rotY + extraRotY,
      };
}

export interface WalkableSurface {
  y: number;
  onBridge: boolean;
  onStructure: boolean;
}

/**
 * Computes exact walkable floor height at any world (x, z), seamlessly handling:
 * 1. The meandering valley terrain
 * 2. The humpback 3-arch Lantern Bridge roadway crossing the river at z = -128
 * 3. The 7-step Grand Entrance Staircase and elevated flagstone terrace of the Belvedere Citadel
 */
export function sampleWalkableSurface(x: number, z: number): WalkableSurface {
  const groundY = groundHeightAt(x, z);

  // 1. Check 3-Arch Lantern Bridge deck (spans bank-to-bank at z = -128)
  const bdz = Math.abs(z - BRIDGE_Z);
  const blx = x - BRIDGE_X;
  const absBlx = Math.abs(blx);
  if (bdz <= BRIDGE_WIDTH * 0.5 + 0.15 && absBlx <= BRIDGE_HALF_SPAN + 2.5) {
    const deckY = bridgeDeckYAt(blx);
    // Smooth entry/exit ramp merging flush into riverbanks at both ends
    if (absBlx > BRIDGE_HALF_SPAN - 1.5) {
      const rampT = THREE.MathUtils.clamp(
        (absBlx - (BRIDGE_HALF_SPAN - 1.5)) / 4.0,
        0,
        1
      );
      const smoothY = THREE.MathUtils.lerp(
        deckY,
        groundY,
        rampT * rampT * (3 - 2 * rampT)
      );
      return { y: Math.max(groundY, smoothY), onBridge: true, onStructure: true };
    }
    return { y: Math.max(groundY, deckY), onBridge: true, onStructure: true };
  }

  // 2. Check Belvedere Citadel Grand Staircase & Elevated Flagstone Terrace
  const citLocal = worldToLocalXZ(CIT_X, CIT_Z, CIT_ROT_Y, x, z);
  const citBaseY = groundHeightAt(CIT_X, CIT_Z);
  const terraceY = citBaseY + CIT_TERRACE_TOP_Y;

  // Elevated terrace plaza (between cathedral facade and front/side parapets)
  if (
    Math.abs(citLocal.lx) <= 10.1 &&
    citLocal.lz >= 0.4 &&
    citLocal.lz <= 7.85
  ) {
    return { y: Math.max(groundY, terraceY), onBridge: false, onStructure: true };
  }

  // 7-step sweeping entrance staircase leading cleanly up to the terrace
  if (
    Math.abs(citLocal.lx) <= 4.35 &&
    citLocal.lz > 7.85 &&
    citLocal.lz <= 12.6
  ) {
    const stairT = THREE.MathUtils.clamp((citLocal.lz - 7.85) / 4.45, 0, 1);
    const stairY = THREE.MathUtils.lerp(terraceY, groundY, stairT);
    return { y: Math.max(groundY, stairY), onBridge: false, onStructure: true };
  }

  return { y: groundY, onBridge: false, onStructure: false };
}

function resolveCircleVsCircle(
  px: number,
  pz: number,
  pRad: number,
  c: CircleCollider
): { x: number; z: number } {
  const dx = px - c.x;
  const dz = pz - c.z;
  const minDist = pRad + c.radius;
  const distSq = dx * dx + dz * dz;
  if (distSq >= minDist * minDist) return { x: px, z: pz };

  if (distSq < 1e-8) {
    return { x: c.x + minDist, z: c.z };
  }
  const dist = Math.sqrt(distSq);
  const push = minDist - dist;
  return {
    x: px + (dx / dist) * push,
    z: pz + (dz / dist) * push,
  };
}

function resolveCircleVsObb(
  px: number,
  pz: number,
  pRad: number,
  b: ObbCollider
): { x: number; z: number } {
  const local = worldToLocalXZ(b.cx, b.cz, b.rotY, px, pz);
  const clampedX = THREE.MathUtils.clamp(local.lx, -b.hx, b.hx);
  const clampedZ = THREE.MathUtils.clamp(local.lz, -b.hz, b.hz);

  const dx = local.lx - clampedX;
  const dz = local.lz - clampedZ;
  const distSq = dx * dx + dz * dz;

  if (distSq >= pRad * pRad) return { x: px, z: pz };

  let newLx = local.lx;
  let newLz = local.lz;

  if (distSq > 1e-8) {
    const dist = Math.sqrt(distSq);
    const push = pRad - dist;
    newLx += (dx / dist) * push;
    newLz += (dz / dist) * push;
  } else {
    // Player center penetrated inside OBB: push out along nearest face
    const penX = b.hx - Math.abs(local.lx);
    const penZ = b.hz - Math.abs(local.lz);
    if (penX < penZ) {
      newLx = local.lx >= 0 ? b.hx + pRad : -(b.hx + pRad);
    } else {
      newLz = local.lz >= 0 ? b.hz + pRad : -(b.hz + pRad);
    }
  }

  return localToWorldXZ(b.cx, b.cz, b.rotY, newLx, newLz);
}

function enforceRiverAndSlopeBounds(
  prevX: number,
  prevZ: number,
  x: number,
  z: number,
  playerRadius: number,
  playerFeetY?: number
): { x: number; z: number } {
  // Clamp to playable valley bounds (inside the alpine mountain ring)
  let rx = THREE.MathUtils.clamp(x, -52, 52);
  let rz = THREE.MathUtils.clamp(z, -172, 24);

  const surface = sampleWalkableSurface(rx, rz);

  // 1. River shoreline protection (crossing the river is allowed ONLY on the Lantern Bridge!)
  if (!surface.onBridge && groundHeightAt(rx, rz) < WATER_WALK_MIN_Y) {
    const center = riverCenterX(rz);
    const halfW = riverHalfWidth(rz);
    const side = prevX >= riverCenterX(prevZ) ? 1 : -1;
    // Push smoothly outward from river center onto the dry mossy bank
    let safeDist = Math.max(Math.abs(rx - center), halfW * 0.95 + playerRadius);
    for (let step = 0; step < 10; step++) {
      const candidateX = center + side * safeDist;
      if (groundHeightAt(candidateX, rz) >= WATER_WALK_MIN_Y) {
        rx = candidateX;
        break;
      }
      safeDist += 0.35;
    }
  }

  // 2. Steep alpine cliff / valley wall guard (prevent glitching up vertical mountain walls)
  const nextSurface = sampleWalkableSurface(rx, rz);
  if (!nextSurface.onStructure) {
    const eps = 0.65;
    const gx = (groundHeightAt(rx + eps, rz) - groundHeightAt(rx - eps, rz)) / (2 * eps);
    const gz = (groundHeightAt(rx, rz + eps) - groundHeightAt(rx, rz - eps)) / (2 * eps);
    const slope = Math.hypot(gx, gz);
    const prevY = sampleWalkableSurface(prevX, prevZ).y;
    const effectiveFeetY = playerFeetY ?? prevY;
    const climbing = nextSurface.y > effectiveFeetY + 0.02;

    if (nextSurface.y > 12.2 || (climbing && slope > 0.78)) {
      // Try smooth sliding along X or Z independently before falling back to prev
      const tryXSurface = sampleWalkableSurface(rx, prevZ);
      const tryZSurface = sampleWalkableSurface(prevX, rz);
      const canSlideX =
        tryXSurface.y <= 12.2 &&
        (tryXSurface.onBridge || groundHeightAt(rx, prevZ) >= WATER_WALK_MIN_Y) &&
        Math.abs(tryXSurface.y - prevY) < 0.42;
      const canSlideZ =
        tryZSurface.y <= 12.2 &&
        (tryZSurface.onBridge || groundHeightAt(prevX, rz) >= WATER_WALK_MIN_Y) &&
        Math.abs(tryZSurface.y - prevY) < 0.42;

      if (canSlideX && !canSlideZ) {
        rz = prevZ;
      } else if (canSlideZ && !canSlideX) {
        rx = prevX;
      } else {
        rx = prevX;
        rz = prevZ;
      }
    }
  }

  return { x: rx, z: rz };
}

/**
 * Resolves a player's desired XZ step against all solid colliders (trees, boulders,
 * tents, forge, Yggdrasil, menhirs, bridge parapets, citadel walls), river shoreline,
 * and steep alpine cliffs with smooth wall sliding, jump-over height awareness, and zero tunneling.
 */
export function resolveWalkMovement(
  prevX: number,
  prevZ: number,
  targetX: number,
  targetZ: number,
  playerRadius: number,
  colliders: WorldCollider[],
  playerFeetY?: number
): { x: number; z: number; y: number; onBridge: boolean; onStructure: boolean } {
  const totalDx = targetX - prevX;
  const totalDz = targetZ - prevZ;
  const totalDist = Math.hypot(totalDx, totalDz);
  const subSteps = Math.max(1, Math.ceil(totalDist / 0.25));

  let curX = prevX;
  let curZ = prevZ;

  for (let s = 0; s < subSteps; s++) {
    const stepX = curX + totalDx / subSteps;
    const stepZ = curZ + totalDz / subSteps;

    let nx = stepX;
    let nz = stepZ;

    // 4-pass iterative push-out resolves corner junctions cleanly without jitter
    for (let iter = 0; iter < 4; iter++) {
      const curSurfaceY = sampleWalkableSurface(nx, nz).y;
      const feetY = playerFeetY !== undefined ? Math.max(playerFeetY, curSurfaceY) : curSurfaceY;

      for (let i = 0; i < colliders.length; i++) {
        const col = colliders[i];
        // Allow jumping cleanly over low rocks/props and walking on elevated decks above riverbank rocks
        if (col.maxY !== undefined && feetY >= col.maxY - 0.1) {
          continue;
        }
        if (col.type === 'circle') {
          const res = resolveCircleVsCircle(nx, nz, playerRadius, col);
          nx = res.x;
          nz = res.z;
        } else {
          const res = resolveCircleVsObb(nx, nz, playerRadius, col);
          nx = res.x;
          nz = res.z;
        }
      }
      const bounded = enforceRiverAndSlopeBounds(curX, curZ, nx, nz, playerRadius, playerFeetY);
      nx = bounded.x;
      nz = bounded.z;
    }

    curX = nx;
    curZ = nz;
  }

  const surface = sampleWalkableSurface(curX, curZ);
  return {
    x: curX,
    z: curZ,
    y: surface.y,
    onBridge: surface.onBridge,
    onStructure: surface.onStructure,
  };
}

/**
 * Finds the nearest safe, dry, obstacle-free walkable ground position when entering
 * Free-Roam Exploration mode from any aerial or river-hovering camera viewpoint.
 */
export function findSafeExploreSpawn(
  camX: number,
  camZ: number,
  lookX: number,
  playerRadius: number,
  colliders: WorldCollider[]
): { x: number; z: number; y: number } {
  let sx = THREE.MathUtils.clamp(camX, -48, 48);
  let sz = THREE.MathUtils.clamp(camZ, -168, 22);

  // If camera is hovering over the river (not on the bridge), step cleanly onto the bank toward the look target
  const initialSurface = sampleWalkableSurface(sx, sz);
  if (!initialSurface.onBridge && groundHeightAt(sx, sz) < WATER_WALK_MIN_Y + 0.12) {
    const center = riverCenterX(sz);
    const side = lookX >= center ? 1 : -1;
    const halfW = riverHalfWidth(sz);
    let dist = halfW + 1.6;
    for (let i = 0; i < 12; i++) {
      const candidateX = center + side * dist;
      if (groundHeightAt(candidateX, sz) >= WATER_WALK_MIN_Y + 0.15) {
        sx = candidateX;
        break;
      }
      dist += 0.6;
    }
  }

  // If camera is too high up a steep slope, nudge gently toward the valley floor
  if (sampleWalkableSurface(sx, sz).y > 10.0) {
    const center = riverCenterX(sz);
    const side = sx >= center ? 1 : -1;
    sx = center + side * (riverHalfWidth(sz) + 6.5);
  }

  // Run collision relaxation so spawn is guaranteed outside every tree, rock, or monument
  const resolved = resolveWalkMovement(sx, sz, sx, sz, playerRadius + 0.15, colliders);
  return resolved;
}
