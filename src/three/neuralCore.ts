import * as THREE from 'three';
import type { FinishConfig } from '../data/portfolio';
import type { ProceduralTextureSet } from './textures';

export interface NeuralCoreRig {
  group: THREE.Group;
  coreHitMesh: THREE.Mesh;
  triggerPulse: () => void;
  update: (
    elapsed: number,
    delta: number,
    explodedTarget: number,
    pointerX: number,
    pointerY: number,
    energyBoost: number,
    reducedMotion: boolean
  ) => void;
  applyFinish: (finish: FinishConfig) => void;
  dispose: () => void;
}

interface CustomShaderRef {
  uniforms: {
    uTime: { value: number };
    uAmp: { value: number };
  };
}

const _dummy = new THREE.Object3D();

/**
 * Museum-grade Kinetic Horological Astrolabe & Sculptural Liquid-Metal Core:
 * High-segment precision Lathe, Extrude, Torus & Sphere craftsmanship with zero coarse facets.
 * 1. Sculpted multi-tiered LatheGeometry obsidian gallery pedestal (96 segments) + radial dial + contact shadow
 * 2. Turned brass & satin ceramic upper/lower magnetic balance spindles (64 segments)
 * 3. Silky sculptural liquid-metal nucleus (96x96 SphereGeometry + subtle harmonic PBR onBeforeCompile displacement)
 * 4. Razor-smooth optical sapphire dome (64x64 SphereGeometry) with clearcoat refraction
 * 5. Precision-machined equatorial vernier bezel (ExtrudeGeometry, 128 curve segments) + 72 instanced micro-indices
 * 6. 3 ultra-fine chamfered counter-rotating armillary astrolabe rings (160 tubular segments)
 */
export function createNeuralCore(
  finish: FinishConfig,
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean
): NeuralCoreRig {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // --- Refined Museum PBR Materials (calibrated roughness contrast >= 0.35) ---
  const satinObsidianMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.darkChassisHex,
      roughness: 0.62,
      metalness: 0.22,
      clearcoat: 0.25,
      clearcoatRoughness: 0.4,
    })
  );

  const brushedPlatinumMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.metalHex,
      metalness: 0.96,
      roughness: 0.18,
      roughnessMap: textures.brushedRoughnessMap,
      anisotropy: 0.85,
      anisotropyRotation: Math.PI / 4,
      clearcoat: 0.4,
      clearcoatRoughness: 0.18,
    })
  );

  const champagneGoldMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.accentHex,
      emissive: finish.accentHex,
      emissiveIntensity: 0.18,
      metalness: 0.95,
      roughness: 0.16,
      anisotropy: 0.7,
      clearcoat: 0.65,
      clearcoatRoughness: 0.12,
    })
  );

  const softFilamentMat = track(
    new THREE.MeshStandardMaterial({
      color: finish.accentHex,
      emissive: finish.accentHex,
      emissiveIntensity: 1.35,
      roughness: 0.2,
      metalness: 0.3,
    })
  );

  const subtleSilverWireMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.secondaryHex,
      metalness: 0.9,
      roughness: 0.22,
      clearcoat: 0.5,
    })
  );

  // =========================================================================
  // 1. SCULPTED ARCHITECTURAL GALLERY PEDESTAL (LatheGeometry, 96 segments)
  // =========================================================================
  const pedestalGroup = new THREE.Group();
  pedestalGroup.position.y = -2.25;
  group.add(pedestalGroup);

  const shadowGeo = track(new THREE.PlaneGeometry(7.6, 7.6));
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = track(
    new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    })
  );
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.position.y = 0.015;
  pedestalGroup.add(shadowPlane);

  // Turned stepped plinth profile with micro-chamfers
  const plinthProfile = [
    new THREE.Vector2(0.01, 0.0),
    new THREE.Vector2(2.72, 0.0),
    new THREE.Vector2(2.68, 0.06),
    new THREE.Vector2(2.52, 0.08),
    new THREE.Vector2(2.46, 0.18),
    new THREE.Vector2(2.26, 0.22),
    new THREE.Vector2(2.22, 0.28),
    new THREE.Vector2(2.08, 0.31),
    new THREE.Vector2(0.01, 0.31),
  ];
  const plinthGeo = track(new THREE.LatheGeometry(plinthProfile, 96));
  const plinthMesh = new THREE.Mesh(plinthGeo, satinObsidianMat);
  plinthMesh.receiveShadow = true;
  plinthMesh.castShadow = true;
  pedestalGroup.add(plinthMesh);

  // Ultra-fine champagne-gold inlay rim around the plinth shoulder
  const plinthTrimGeo = track(new THREE.TorusGeometry(2.25, 0.012, 20, 128));
  plinthTrimGeo.rotateX(Math.PI / 2);
  const plinthTrim = new THREE.Mesh(plinthTrimGeo, champagneGoldMat);
  plinthTrim.position.y = 0.24;
  pedestalGroup.add(plinthTrim);

  // Precision radial dial engraving on top face
  const dialGeo = track(new THREE.CircleGeometry(2.04, 96));
  dialGeo.rotateX(-Math.PI / 2);
  const dialMat = track(
    new THREE.MeshBasicMaterial({
      map: textures.plinthDialMap,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );
  const dialPlate = new THREE.Mesh(dialGeo, dialMat);
  dialPlate.position.y = 0.33;
  pedestalGroup.add(dialPlate);

  // =========================================================================
  // 2. TURNED HOROLOGICAL BALANCE SPINDLES (LatheGeometry, 64 segments)
  // =========================================================================
  const spindleProfile = [
    new THREE.Vector2(0.005, 0.0),
    new THREE.Vector2(0.46, 0.0),
    new THREE.Vector2(0.42, 0.06),
    new THREE.Vector2(0.24, 0.14),
    new THREE.Vector2(0.18, 0.34),
    new THREE.Vector2(0.08, 0.56),
    new THREE.Vector2(0.018, 0.72),
    new THREE.Vector2(0.001, 0.76),
  ];
  const spindleGeo = track(new THREE.LatheGeometry(spindleProfile, 64));
  const spindleCollarGeo = track(new THREE.TorusGeometry(0.21, 0.014, 20, 64));
  spindleCollarGeo.rotateX(Math.PI / 2);

  const lowerPoleGroup = new THREE.Group();
  const lowerSpindle = new THREE.Mesh(spindleGeo, satinObsidianMat);
  lowerSpindle.castShadow = true;
  const lowerCollar = new THREE.Mesh(spindleCollarGeo, champagneGoldMat);
  lowerCollar.position.y = 0.24;
  lowerPoleGroup.add(lowerSpindle, lowerCollar);
  lowerPoleGroup.position.y = -1.94;
  group.add(lowerPoleGroup);

  const upperPoleGroup = new THREE.Group();
  const upperSpindle = new THREE.Mesh(spindleGeo, satinObsidianMat);
  upperSpindle.rotation.x = Math.PI;
  upperSpindle.castShadow = true;
  const upperCollar = new THREE.Mesh(spindleCollarGeo, champagneGoldMat);
  upperCollar.position.y = -0.24;
  upperPoleGroup.add(upperSpindle, upperCollar);
  upperPoleGroup.position.y = 2.74;
  group.add(upperPoleGroup);

  // =========================================================================
  // 3. FLOATING SCULPTURAL ASTROLABE ASSEMBLY (centered at y = 0.42)
  // =========================================================================
  const corePivot = new THREE.Group();
  corePivot.position.y = 0.42;
  group.add(corePivot);

  // 3a. Silky Sculptural Liquid-Metal Core (96x96 SphereGeometry + gentle organic wave shader)
  const shaderRef: CustomShaderRef = {
    uniforms: {
      uTime: { value: 0 },
      uAmp: { value: 0.038 },
    },
  };

  const nucleusGeo = track(new THREE.SphereGeometry(0.78, 96, 96));
  const nucleusMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.coreHex,
      emissive: finish.accentHex,
      emissiveIntensity: 0.14,
      metalness: 0.9,
      roughness: 0.14,
      iridescence: 0.72,
      iridescenceIOR: 1.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    })
  );

  nucleusMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shaderRef.uniforms.uTime;
    shader.uniforms.uAmp = shaderRef.uniforms.uAmp;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;
         uniform float uAmp;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float w1 = sin(position.x * 3.1 + uTime * 1.1) * cos(position.y * 2.8 - uTime * 0.85);
         float w2 = sin(position.z * 3.6 + uTime * 1.35) * 0.45;
         transformed += normal * (w1 + w2) * uAmp;`
      );
  };
  nucleusMat.customProgramCacheKey = () => 'sculptural-liquid-core-v2';

  const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
  nucleusMesh.castShadow = true;
  corePivot.add(nucleusMesh);

  // 3b. Precision Fine Filigree Meridian Latitude Bands orbiting closely around the nucleus
  const innerFiligreeGroup = new THREE.Group();
  corePivot.add(innerFiligreeGroup);

  const innerHaloGeo = track(new THREE.TorusGeometry(0.98, 0.008, 20, 128));
  const innerHaloA = new THREE.Mesh(innerHaloGeo, champagneGoldMat);
  const innerHaloB = new THREE.Mesh(innerHaloGeo, brushedPlatinumMat);
  innerHaloB.rotation.x = Math.PI / 2;
  const innerHaloC = new THREE.Mesh(innerHaloGeo, champagneGoldMat);
  innerHaloC.rotation.y = Math.PI / 2;
  innerFiligreeGroup.add(innerHaloA, innerHaloB, innerHaloC);

  // 3c. Optical Sapphire Crystal Sphere (silky 64x64 glass sphere, zero faceted polygons)
  const crystalGeo = track(new THREE.SphereGeometry(1.18, 64, 64));
  const crystalMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.glassTintHex,
      metalness: 0.02,
      roughness: 0.04,
      ior: 1.54,
      thickness: 0.85,
      transmission: isSoftwareGl ? 0 : 0.92,
      transparent: true,
      opacity: isSoftwareGl ? 0.18 : 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      depthWrite: false,
    })
  );
  const crystalShell = new THREE.Mesh(crystalGeo, crystalMat);
  crystalShell.renderOrder = 4;
  corePivot.add(crystalShell);

  // 3d. Upper & Lower Precision Armillary Arcs (slender 160-segment curved ribs for Exploded View)
  const cageUpperGroup = new THREE.Group();
  const cageLowerGroup = new THREE.Group();
  corePivot.add(cageUpperGroup, cageLowerGroup);

  const fineArcGeo = track(new THREE.TorusGeometry(1.48, 0.016, 20, 128, Math.PI * 0.72));
  const jewelGeo = track(new THREE.SphereGeometry(0.032, 24, 24));

  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    const upperArc = new THREE.Mesh(fineArcGeo, brushedPlatinumMat);
    upperArc.rotation.y = angle;
    upperArc.rotation.z = Math.PI * 0.14;
    upperArc.castShadow = true;
    cageUpperGroup.add(upperArc);

    const lowerArc = new THREE.Mesh(fineArcGeo, brushedPlatinumMat);
    lowerArc.rotation.y = angle + Math.PI / 3;
    lowerArc.rotation.z = Math.PI + Math.PI * 0.14;
    lowerArc.castShadow = true;
    cageLowerGroup.add(lowerArc);

    // Subtle champagne-gold pivot jewel at each arc apex
    const jewel = new THREE.Mesh(jewelGeo, champagneGoldMat);
    jewel.position.set(Math.cos(angle) * 1.48, 0.34, Math.sin(angle) * 1.48);
    cageUpperGroup.add(jewel);
  }

  // 3e. Machined Equatorial Vernier Bezel (ExtrudeGeometry 128 segments + 72 instanced micro-indices)
  const bezelShape = new THREE.Shape();
  bezelShape.absarc(0, 0, 1.96, 0, Math.PI * 2, false);
  const bezelHole = new THREE.Path();
  bezelHole.absarc(0, 0, 1.82, 0, Math.PI * 2, true);
  bezelShape.holes.push(bezelHole);

  const equatorialGeo = track(
    new THREE.ExtrudeGeometry(bezelShape, {
      depth: 0.042,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 5,
      curveSegments: 128,
    })
  );
  equatorialGeo.center();
  equatorialGeo.rotateX(Math.PI / 2);

  const equatorialGroup = new THREE.Group();
  const equatorialRing = new THREE.Mesh(equatorialGeo, satinObsidianMat);
  equatorialRing.castShadow = true;
  equatorialRing.receiveShadow = true;
  equatorialGroup.add(equatorialRing);

  // Fine inlaid champagne-gold hairline channel inside the vernier bezel
  const innerLineGeo = track(new THREE.TorusGeometry(1.81, 0.008, 16, 160));
  innerLineGeo.rotateX(Math.PI / 2);
  const innerLine = new THREE.Mesh(innerLineGeo, softFilamentMat);
  equatorialGroup.add(innerLine);

  // 72 horological micro-graduation indices seated atop the bezel
  const indexCount = 72;
  const indexGeo = track(new THREE.BoxGeometry(0.009, 0.012, 0.055));
  const indexMesh = new THREE.InstancedMesh(indexGeo, brushedPlatinumMat, indexCount);
  for (let i = 0; i < indexCount; i++) {
    const a = (i / indexCount) * Math.PI * 2;
    const isMajor = i % 6 === 0;
    const r = 1.89;
    _dummy.position.set(Math.cos(a) * r, 0.035, Math.sin(a) * r);
    _dummy.rotation.set(0, -a + Math.PI / 2, 0);
    _dummy.scale.set(isMajor ? 1.5 : 0.85, 1, isMajor ? 1.55 : 0.8);
    _dummy.updateMatrix();
    indexMesh.setMatrixAt(i, _dummy.matrix);
  }
  indexMesh.instanceMatrix.needsUpdate = true;
  indexMesh.computeBoundingSphere();
  equatorialGroup.add(indexMesh);
  corePivot.add(equatorialGroup);

  // 3f. Dual Ultra-Slender Counter-Rotating Astrolabe Meridian Rings (160 segments)
  const gyroRingAGeo = track(new THREE.TorusGeometry(2.26, 0.015, 24, 160));
  const gyroRingA = new THREE.Mesh(gyroRingAGeo, brushedPlatinumMat);
  gyroRingA.rotation.x = Math.PI * 0.34;
  corePivot.add(gyroRingA);

  const gyroRingBGeo = track(new THREE.TorusGeometry(2.48, 0.01, 20, 160));
  const gyroRingB = new THREE.Mesh(gyroRingBGeo, subtleSilverWireMat);
  gyroRingB.rotation.y = Math.PI * 0.28;
  gyroRingB.rotation.x = -Math.PI * 0.26;
  corePivot.add(gyroRingB);

  // 3g. Invisible raycast proxy on Layer 1 so clicking the central core triggers a tactile resonance wave
  const coreHitGeo = track(new THREE.SphereGeometry(1.55, 16, 16));
  const coreHitMat = track(new THREE.MeshBasicMaterial({ visible: false }));
  const coreHitMesh = new THREE.Mesh(coreHitGeo, coreHitMat);
  coreHitMesh.layers.set(1);
  coreHitMesh.userData.isCore = true;
  corePivot.add(coreHitMesh);

  let currentExploded = 0;
  let pulseRecoil = 0;

  return {
    group,
    coreHitMesh,
    triggerPulse() {
      pulseRecoil = 1.0;
    },
    update(
      elapsed: number,
      delta: number,
      explodedTarget: number,
      pointerX: number,
      pointerY: number,
      energyBoost: number,
      reducedMotion: boolean
    ) {
      currentExploded = THREE.MathUtils.damp(
        currentExploded,
        explodedTarget,
        5.5,
        delta
      );
      pulseRecoil = THREE.MathUtils.damp(pulseRecoil, 0, 3.2, delta);

      const combinedBoost = Math.min(1.4, energyBoost + pulseRecoil);

      shaderRef.uniforms.uTime.value = reducedMotion ? 0 : elapsed;
      shaderRef.uniforms.uAmp.value =
        0.034 + currentExploded * 0.028 + combinedBoost * 0.036;

      const hoverY = reducedMotion ? 0.42 : 0.42 + Math.sin(elapsed * 0.9) * 0.065;
      corePivot.position.y = hoverY;

      const targetTiltX = pointerY * 0.14;
      const targetTiltZ = -pointerX * 0.14;
      corePivot.rotation.x = THREE.MathUtils.damp(
        corePivot.rotation.x,
        targetTiltX,
        3.5,
        delta
      );
      corePivot.rotation.z = THREE.MathUtils.damp(
        corePivot.rotation.z,
        targetTiltZ,
        3.5,
        delta
      );

      if (!reducedMotion) {
        const speedMul = 1 + combinedBoost * 1.1;
        nucleusMesh.rotation.y += delta * 0.18 * speedMul;
        nucleusMesh.rotation.x += delta * 0.08 * speedMul;

        innerFiligreeGroup.rotation.y -= delta * 0.22 * speedMul;
        innerFiligreeGroup.rotation.x += delta * 0.11 * speedMul;

        crystalShell.rotation.y += delta * 0.08;
        equatorialGroup.rotation.y -= delta * 0.12 * speedMul;

        cageUpperGroup.rotation.y += delta * 0.11 * speedMul;
        cageLowerGroup.rotation.y -= delta * 0.11 * speedMul;

        gyroRingA.rotation.z += delta * 0.16 * speedMul;
        gyroRingA.rotation.y += delta * 0.07;

        gyroRingB.rotation.z -= delta * 0.12 * speedMul;
        gyroRingB.rotation.x =
          -Math.PI * 0.26 + Math.sin(elapsed * 0.3) * 0.12;

        dialPlate.rotation.z = elapsed * 0.04;
      }

      const e = Math.min(1.15, currentExploded + pulseRecoil * 0.28);
      innerFiligreeGroup.scale.setScalar(1 + e * 0.26);
      crystalShell.scale.setScalar(1 + e * 0.38);
      cageUpperGroup.position.y = e * 0.78;
      cageLowerGroup.position.y = -e * 0.78;
      cageUpperGroup.scale.setScalar(1 + e * 0.16);
      cageLowerGroup.scale.setScalar(1 + e * 0.16);

      equatorialGroup.scale.setScalar(1 + e * 0.24);
      gyroRingA.scale.setScalar(1 + e * 0.32);
      gyroRingB.scale.setScalar(1 + e * 0.42);

      upperPoleGroup.position.y = 2.74 + e * 0.65;
      lowerPoleGroup.position.y = -1.94 - e * 0.2;

      nucleusMat.emissiveIntensity = 0.14 + combinedBoost * 0.34 + e * 0.16;
    },
    applyFinish(next: FinishConfig) {
      satinObsidianMat.color.setHex(next.darkChassisHex);
      brushedPlatinumMat.color.setHex(next.metalHex);
      champagneGoldMat.color.setHex(next.accentHex);
      champagneGoldMat.emissive.setHex(next.accentHex);
      softFilamentMat.color.setHex(next.accentHex);
      softFilamentMat.emissive.setHex(next.accentHex);
      subtleSilverWireMat.color.setHex(next.secondaryHex);
      nucleusMat.color.setHex(next.coreHex);
      nucleusMat.emissive.setHex(next.accentHex);
      crystalMat.color.setHex(next.glassTintHex);
    },
    dispose() {
      disposables.forEach((item) => item.dispose());
    },
  };
}
