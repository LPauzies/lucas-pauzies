import * as THREE from 'three';
import type { FinishConfig } from '../data/portfolio';

export interface TerrainFieldRig {
  group: THREE.Group;
  setPointerWorld: (x: number, z: number, active: boolean) => void;
  triggerShockwave: (x: number, z: number) => void;
  update: (
    elapsed: number,
    delta: number,
    travelVelocity: number,
    reducedMotion: boolean
  ) => void;
  applyFinish: (finish: FinishConfig) => void;
  dispose: () => void;
}

interface PillarMeta {
  x: number;
  z: number;
  baseHeight: number;
  width: number;
  phase: number;
  angle: number;
}

const _dummy = new THREE.Object3D();

/**
 * Living Interactive Liquid-Obsidian Sea & Sculpted Architectural Monoliths:
 * 1. Reflective liquid-obsidian surface (MeshPhysicalMaterial + onBeforeCompile GLSL)
 *    that ripples continuously in real time, wakes smoothly beneath your mouse cursor,
 *    and propagates luminous champagne-gold radial shockwaves wherever you click!
 * 2. Interactive floating cursor focus ring gliding effortlessly across the surface.
 * 3. 48 chamfered architectural monolith pillars (InstancedMesh) with metallic inlay caps
 *    rising around the perimeter, breathing softly and surging when a shockwave passes.
 * 4. Precision inlaid brass compass rings & 120 recessed micro-graduations.
 */
export function createTerrainField(finish: FinishConfig): TerrainFieldRig {
  const group = new THREE.Group();
  group.position.y = -2.25;

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // =========================================================================
  // 1. REACTIVE LIQUID-OBSIDIAN MIRROR BASIN (PBR + Custom Wave/Ripple Shader)
  // =========================================================================
  const floorGeo = track(new THREE.PlaneGeometry(72, 72, 136, 136));
  floorGeo.rotateX(-Math.PI / 2);

  const floorUniforms = {
    uTime: { value: 0 },
    uPointerWorld: { value: new THREE.Vector2(999, 999) },
    uPointerStrength: { value: 0 },
    uShockPos: { value: new THREE.Vector2(0, 0) },
    uShockAge: { value: 99 },
    uAccentColor: { value: new THREE.Color(finish.accentHex) },
    uTravelEnergy: { value: 0 },
  };

  const floorMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.darkChassisHex,
      roughness: 0.26,
      metalness: 0.62,
      clearcoat: 0.85,
      clearcoatRoughness: 0.16,
    })
  );

  floorMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = floorUniforms.uTime;
    shader.uniforms.uPointerWorld = floorUniforms.uPointerWorld;
    shader.uniforms.uPointerStrength = floorUniforms.uPointerStrength;
    shader.uniforms.uShockPos = floorUniforms.uShockPos;
    shader.uniforms.uShockAge = floorUniforms.uShockAge;
    shader.uniforms.uAccentColor = floorUniforms.uAccentColor;
    shader.uniforms.uTravelEnergy = floorUniforms.uTravelEnergy;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;
         uniform vec2 uPointerWorld;
         uniform float uPointerStrength;
         uniform vec2 uShockPos;
         uniform float uShockAge;
         uniform float uTravelEnergy;
         varying vec2 vFloorXZ;
         varying float vWaveCrest;
         varying float vShockGlow;

         float evalSeaHeight(vec2 pXZ) {
           float rCenter = length(pXZ);
           float basinMask = smoothstep(2.6, 5.8, rCenter);
           float swellA = sin(pXZ.x * 0.34 + uTime * 0.65) * cos(pXZ.y * 0.31 - uTime * 0.52) * 0.28;
           float swellB = sin(rCenter * 0.72 - uTime * (1.05 + uTravelEnergy * 0.8)) * 0.14;
           float outerRise = pow(clamp((rCenter - 11.0) / 22.0, 0.0, 1.0), 1.8) * 2.1;

           float distPtr = length(pXZ - uPointerWorld);
           float ptrRipple = sin(distPtr * 3.4 - uTime * 5.2) * exp(-distPtr * 0.42) * 0.18 * uPointerStrength * smoothstep(2.2, 3.6, rCenter);

           float distShock = length(pXZ - uShockPos);
           float shockRadius = uShockAge * 9.5;
           float shockBand = exp(-pow((distShock - shockRadius) * 0.95, 2.0)) * exp(-uShockAge * 0.85);
           float shockWave = sin((distShock - shockRadius) * 4.5) * shockBand * 0.34 * smoothstep(2.1, 3.4, rCenter);

           return (swellA + swellB + outerRise) * basinMask + ptrRipple + shockWave;
         }`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
         vec2 nXZ = position.xz;
         float eps = 0.22;
         float hC = evalSeaHeight(nXZ);
         float hX = evalSeaHeight(nXZ + vec2(eps, 0.0));
         float hZ = evalSeaHeight(nXZ + vec2(0.0, eps));
         objectNormal = normalize(vec3(hC - hX, eps, hC - hZ));`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vec2 pXZ = transformed.xz;
         vFloorXZ = pXZ;
         float rCenter = length(pXZ);
         float basinMask = smoothstep(2.6, 5.8, rCenter);
         float totalY = evalSeaHeight(pXZ);
         transformed.y += totalY;

         float distPtr = length(pXZ - uPointerWorld);
         float distShock = length(pXZ - uShockPos);
         float shockRadius = uShockAge * 9.5;
         float shockBand = exp(-pow((distShock - shockRadius) * 0.95, 2.0)) * exp(-uShockAge * 0.85);

         vWaveCrest = clamp(totalY * 1.15 * basinMask, 0.0, 1.0);
         vShockGlow = clamp(shockBand * 1.15 + exp(-distPtr * 0.52) * 0.65 * uPointerStrength, 0.0, 1.35);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform vec3 uAccentColor;
         varying vec2 vFloorXZ;
         varying float vWaveCrest;
         varying float vShockGlow;`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         // Subtle topographic shimmer along wave crests + luminous interactive click/cursor caustics
         float rDist = length(vFloorXZ);
         float contourLine = smoothstep(0.92, 0.99, abs(sin(rDist * 1.35)));
         float fadeEdge = 1.0 - smoothstep(14.0, 32.0, rDist);
         totalEmissiveRadiance += uAccentColor * (vWaveCrest * 0.11 + contourLine * 0.035 + vShockGlow * 0.48) * fadeEdge;`
      );
  };
  floorMat.customProgramCacheKey = () => 'reactive-obsidian-sea-v2';

  const floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.receiveShadow = true;
  group.add(floorMesh);

  // =========================================================================
  // 2. INTERACTIVE CURSOR GLOW RING GLIDING ON THE FLOOR
  // =========================================================================
  const cursorRingGeo = track(new THREE.RingGeometry(0.28, 0.31, 48));
  cursorRingGeo.rotateX(-Math.PI / 2);
  const cursorRingMat = track(
    new THREE.MeshBasicMaterial({
      color: finish.accentHex,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  const cursorRing = new THREE.Mesh(cursorRingGeo, cursorRingMat);
  cursorRing.position.y = 0.05;
  group.add(cursorRing);

  // =========================================================================
  // 3. 48 SCULPTED ARCHITECTURAL PERIMETER MONOLITHS (InstancedMesh)
  //    Rising gracefully from the obsidian sea & reacting to click shockwaves
  // =========================================================================
  const pillarCount = 48;
  const pillarGeo = track(new THREE.CylinderGeometry(0.18, 0.24, 1.0, 6));
  // Shift pivot to bottom-center so pillars sit grounded in the basin
  pillarGeo.translate(0, 0.5, 0);

  const pillarMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.darkChassisHex,
      roughness: 0.42,
      metalness: 0.58,
      clearcoat: 0.5,
      clearcoatRoughness: 0.25,
    })
  );
  const pillarMesh = new THREE.InstancedMesh(pillarGeo, pillarMat, pillarCount);
  pillarMesh.frustumCulled = false;

  const capGeo = track(new THREE.CylinderGeometry(0.185, 0.185, 0.035, 6));
  const capMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.accentHex,
      emissive: finish.accentHex,
      emissiveIntensity: 0.42,
      metalness: 0.92,
      roughness: 0.18,
    })
  );
  const capMesh = new THREE.InstancedMesh(capGeo, capMat, pillarCount);
  capMesh.frustumCulled = false;

  const pillars: PillarMeta[] = [];
  for (let i = 0; i < pillarCount; i++) {
    const ringLayer = i % 2;
    const angle = (i / pillarCount) * Math.PI * 2 + ringLayer * 0.08;
    const radius = ringLayer === 0 ? 9.8 + (i % 5) * 0.7 : 13.8 + (i % 7) * 0.95;
    const baseHeight = ringLayer === 0 ? 0.65 + (i % 4) * 0.38 : 1.15 + (i % 5) * 0.55;
    const width = ringLayer === 0 ? 0.82 + (i % 3) * 0.18 : 1.15 + (i % 3) * 0.25;

    pillars.push({
      x: Math.cos(angle) * radius,
      z: Math.sin(angle) * radius,
      baseHeight,
      width,
      phase: i * 0.63,
      angle,
    });
  }
  group.add(pillarMesh, capMesh);

  // =========================================================================
  // 4. PRECISION CONCENTRIC BRASS DIAL RINGS & 120 MICRO-GRADUATIONS
  // =========================================================================
  const ringRadii = [3.15, 4.3, 5.55, 7.8];
  const ringMaterials: THREE.MeshBasicMaterial[] = [];

  ringRadii.forEach((radius, idx) => {
    const thickness = idx === 1 ? 0.009 : 0.0055;
    const ringGeo = track(new THREE.RingGeometry(radius - thickness, radius + thickness, 160));
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = track(
      new THREE.MeshBasicMaterial({
        color: idx === 1 ? finish.accentHex : finish.metalHex,
        transparent: true,
        opacity: idx === 1 ? 0.36 : 0.15,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.032 + idx * 0.002;
    group.add(ring);
    ringMaterials.push(ringMat);
  });

  const tickCount = 120;
  const tickGeo = track(new THREE.BoxGeometry(0.007, 0.004, 0.14));
  const tickMat = track(
    new THREE.MeshStandardMaterial({
      color: finish.metalHex,
      metalness: 0.92,
      roughness: 0.22,
    })
  );
  const ticksMesh = new THREE.InstancedMesh(tickGeo, tickMat, tickCount);
  for (let i = 0; i < tickCount; i++) {
    const angle = (i / tickCount) * Math.PI * 2;
    const isMajor = i % 10 === 0;
    const r = 5.55;
    _dummy.position.set(Math.cos(angle) * r, 0.036, Math.sin(angle) * r);
    _dummy.rotation.set(0, -angle + Math.PI / 2, 0);
    _dummy.scale.set(isMajor ? 1.5 : 0.85, 1, isMajor ? 1.85 : 0.85);
    _dummy.updateMatrix();
    ticksMesh.setMatrixAt(i, _dummy.matrix);
  }
  ticksMesh.instanceMatrix.needsUpdate = true;
  ticksMesh.computeBoundingSphere();
  group.add(ticksMesh);

  let pointerActive = false;
  let pointerTargetX = 0;
  let pointerTargetZ = 0;

  return {
    group,
    setPointerWorld(x: number, z: number, active: boolean) {
      pointerActive = active;
      if (active) {
        pointerTargetX = THREE.MathUtils.clamp(x, -26, 26);
        pointerTargetZ = THREE.MathUtils.clamp(z, -26, 26);
      }
    },
    triggerShockwave(x: number, z: number) {
      floorUniforms.uShockPos.value.set(
        THREE.MathUtils.clamp(x, -24, 24),
        THREE.MathUtils.clamp(z, -24, 24)
      );
      floorUniforms.uShockAge.value = 0;
    },
    update(
      elapsed: number,
      delta: number,
      travelVelocity: number,
      reducedMotion: boolean
    ) {
      floorUniforms.uTime.value = reducedMotion ? 0 : elapsed;
      floorUniforms.uTravelEnergy.value = THREE.MathUtils.damp(
        floorUniforms.uTravelEnergy.value,
        travelVelocity,
        5,
        delta
      );

      // Advance click shockwave smoothly
      if (floorUniforms.uShockAge.value < 12) {
        floorUniforms.uShockAge.value += delta;
      }

      // Smoothly glide cursor ripple & visible cursor halo on the liquid obsidian floor
      floorUniforms.uPointerWorld.value.x = THREE.MathUtils.damp(
        floorUniforms.uPointerWorld.value.x,
        pointerTargetX,
        9,
        delta
      );
      floorUniforms.uPointerWorld.value.y = THREE.MathUtils.damp(
        floorUniforms.uPointerWorld.value.y,
        pointerTargetZ,
        9,
        delta
      );

      const targetPtrStrength = pointerActive ? 1 : 0;
      floorUniforms.uPointerStrength.value = THREE.MathUtils.damp(
        floorUniforms.uPointerStrength.value,
        targetPtrStrength,
        6,
        delta
      );

      const ptrDistFromCenter = Math.hypot(
        floorUniforms.uPointerWorld.value.x,
        floorUniforms.uPointerWorld.value.y
      );
      const showCursorRing =
        pointerActive && ptrDistFromCenter > 2.4 && ptrDistFromCenter < 18;
      const cx = floorUniforms.uPointerWorld.value.x;
      const cz = floorUniforms.uPointerWorld.value.y;
      const cMask = THREE.MathUtils.smoothstep(ptrDistFromCenter, 2.6, 5.8);
      const tVal = reducedMotion ? 0 : elapsed;
      const cSwell =
        (Math.sin(cx * 0.34 + tVal * 0.65) * Math.cos(cz * 0.31 - tVal * 0.52) * 0.28 +
          Math.sin(ptrDistFromCenter * 0.72 - tVal * (1.05 + floorUniforms.uTravelEnergy.value * 0.8)) * 0.14 +
          Math.pow(THREE.MathUtils.clamp((ptrDistFromCenter - 11.0) / 22.0, 0, 1), 1.8) * 2.1) *
        cMask;
      cursorRing.position.set(cx, cSwell + 0.09, cz);
      cursorRing.scale.setScalar(1 + Math.sin(elapsed * 3.5) * 0.08);
      cursorRingMat.opacity = THREE.MathUtils.damp(
        cursorRingMat.opacity,
        showCursorRing ? 0.55 : 0,
        8,
        delta
      );

      // Animate the 48 sculpted perimeter monoliths (breathing + shockwave & pointer surge!)
      const shockR = floorUniforms.uShockAge.value * 9.5;
      const shockAlive = floorUniforms.uShockAge.value < 5.5;
      const sx = floorUniforms.uShockPos.value.x;
      const sz = floorUniforms.uShockPos.value.y;
      const px = floorUniforms.uPointerWorld.value.x;
      const pz = floorUniforms.uPointerWorld.value.y;

      for (let i = 0; i < pillarCount; i++) {
        const p = pillars[i];
        const breath = reducedMotion
          ? 0
          : Math.sin(elapsed * 0.9 + p.phase) * 0.22;

        let surge = 0;
        if (shockAlive) {
          const dShock = Math.hypot(p.x - sx, p.z - sz);
          surge +=
            Math.exp(-Math.pow((dShock - shockR) * 0.55, 2)) *
            Math.exp(-floorUniforms.uShockAge.value * 0.7) *
            1.15;
        }
        if (floorUniforms.uPointerStrength.value > 0.05) {
          const dPtr = Math.hypot(p.x - px, p.z - pz);
          surge +=
            Math.exp(-dPtr * 0.35) * 0.7 * floorUniforms.uPointerStrength.value;
        }

        const height = Math.max(0.35, p.baseHeight + breath + surge);

        _dummy.position.set(p.x, -0.15, p.z);
        _dummy.rotation.set(0, p.angle, 0);
        _dummy.scale.set(p.width, height, p.width);
        _dummy.updateMatrix();
        pillarMesh.setMatrixAt(i, _dummy.matrix);

        _dummy.position.set(p.x, -0.15 + height + 0.018, p.z);
        _dummy.scale.set(p.width, 1, p.width);
        _dummy.updateMatrix();
        capMesh.setMatrixAt(i, _dummy.matrix);
      }
      pillarMesh.instanceMatrix.needsUpdate = true;
      capMesh.instanceMatrix.needsUpdate = true;
    },
    applyFinish(next: FinishConfig) {
      floorMat.color.setHex(next.darkChassisHex);
      floorUniforms.uAccentColor.value.setHex(next.accentHex);
      cursorRingMat.color.setHex(next.accentHex);
      pillarMat.color.setHex(next.darkChassisHex);
      capMat.color.setHex(next.accentHex);
      capMat.emissive.setHex(next.accentHex);
      tickMat.color.setHex(next.metalHex);
      ringMaterials.forEach((mat, idx) => {
        mat.color.setHex(idx === 1 ? next.accentHex : next.metalHex);
      });
    },
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}
