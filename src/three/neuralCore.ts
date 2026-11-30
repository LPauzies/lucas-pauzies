import * as THREE from 'three';
import type { FinishConfig } from '../data/portfolio';
import type { ProceduralTextureSet } from './textures';

export interface NeuralCoreRig {
  group: THREE.Group;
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

/**
 * Composite 12-part procedural PBR Neural Core Architecture:
 * 1. Multi-tiered chamfered basalt pedestal (grounded flush at y = -2.25)
 * 2. Engraved radial telemetry dial plate + soft contact shadow
 * 3. Lower & upper stepped LatheGeometry magnetic levitation emitters
 * 4. Living AI Neural Nucleus (MeshPhysicalMaterial + onBeforeCompile GLSL wave shader)
 * 5. Inner faceted sapphire crystal optical containment shell
 * 6. Outer titanium geodesic exoskeleton cage + sensor vertices
 * 7. Equatorial beveled ExtrudeGeometry gimbal stabilizer ring with 6 precision pylons
 * 8. Dual counter-rotating brushed titanium meridian rings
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

  // --- Shared PBR Material Palette (calibrated roughness contrast >= 0.25) ---
  const matteBasaltMat = track(
    new THREE.MeshStandardMaterial({
      color: finish.darkChassisHex,
      roughness: 0.78,
      metalness: 0.16,
    })
  );

  const brushedTitaniumMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.metalHex,
      metalness: 0.94,
      roughness: 0.22,
      roughnessMap: textures.brushedRoughnessMap,
      anisotropy: 0.8,
      anisotropyRotation: Math.PI / 4,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
    })
  );

  const accentMetalMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.accentHex,
      emissive: finish.accentHex,
      emissiveIntensity: 0.45,
      metalness: 0.9,
      roughness: 0.18,
      clearcoat: 0.7,
    })
  );

  const luminousFilamentMat = track(
    new THREE.MeshStandardMaterial({
      color: finish.accentHex,
      emissive: finish.accentHex,
      emissiveIntensity: 2.1,
      roughness: 0.2,
      metalness: 0.1,
    })
  );

  const secondaryFilamentMat = track(
    new THREE.MeshStandardMaterial({
      color: finish.secondaryHex,
      emissive: finish.secondaryHex,
      emissiveIntensity: 1.5,
      roughness: 0.25,
      metalness: 0.15,
    })
  );

  // =========================================================================
  // 1. GROUNDED ARCHITECTURAL PEDESTAL (sits flush on terrain y = -2.25)
  // =========================================================================
  const pedestalGroup = new THREE.Group();
  pedestalGroup.position.y = -2.25;
  group.add(pedestalGroup);

  // Soft radial contact shadow directly on the basin floor
  const shadowGeo = track(new THREE.PlaneGeometry(7.2, 7.2));
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = track(
    new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    })
  );
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.position.y = 0.02;
  pedestalGroup.add(shadowPlane);

  // Lower octagonal plinth tier
  const lowerPlinthGeo = track(new THREE.CylinderGeometry(2.45, 2.78, 0.24, 8));
  const lowerPlinth = new THREE.Mesh(lowerPlinthGeo, matteBasaltMat);
  lowerPlinth.position.y = 0.12;
  lowerPlinth.receiveShadow = true;
  lowerPlinth.castShadow = true;
  pedestalGroup.add(lowerPlinth);

  // Mid brushed titanium bezel ring
  const bezelGeo = track(new THREE.CylinderGeometry(2.12, 2.26, 0.1, 48));
  const bezelMesh = new THREE.Mesh(bezelGeo, brushedTitaniumMat);
  bezelMesh.position.y = 0.29;
  bezelMesh.receiveShadow = true;
  bezelMesh.castShadow = true;
  pedestalGroup.add(bezelMesh);

  // Engraved radial telemetry dial plate (offset +0.02 to prevent Z-fighting)
  const dialGeo = track(new THREE.CircleGeometry(2.06, 64));
  dialGeo.rotateX(-Math.PI / 2);
  const dialMat = track(
    new THREE.MeshBasicMaterial({
      map: textures.plinthDialMap,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );
  const dialPlate = new THREE.Mesh(dialGeo, dialMat);
  dialPlate.position.y = 0.36;
  pedestalGroup.add(dialPlate);

  // =========================================================================
  // 2. MAGNETIC LEVITATION POLES (LatheGeometry stepped aerospace emitters)
  // =========================================================================
  const polePoints = [
    new THREE.Vector2(0.01, 0.0),
    new THREE.Vector2(0.68, 0.0),
    new THREE.Vector2(0.62, 0.14),
    new THREE.Vector2(0.42, 0.22),
    new THREE.Vector2(0.38, 0.42),
    new THREE.Vector2(0.18, 0.58),
    new THREE.Vector2(0.02, 0.62),
  ];
  const poleGeo = track(new THREE.LatheGeometry(polePoints, 32));
  const collarGeo = track(new THREE.TorusGeometry(0.41, 0.032, 16, 48));
  collarGeo.rotateX(Math.PI / 2);

  const lowerPoleGroup = new THREE.Group();
  const lowerPoleBody = new THREE.Mesh(poleGeo, matteBasaltMat);
  lowerPoleBody.castShadow = true;
  const lowerPoleCollar = new THREE.Mesh(collarGeo, accentMetalMat);
  lowerPoleCollar.position.y = 0.38;
  lowerPoleGroup.add(lowerPoleBody, lowerPoleCollar);
  lowerPoleGroup.position.y = -1.89;
  group.add(lowerPoleGroup);

  const upperPoleGroup = new THREE.Group();
  const upperPoleBody = new THREE.Mesh(poleGeo, matteBasaltMat);
  upperPoleBody.rotation.x = Math.PI;
  upperPoleBody.castShadow = true;
  const upperPoleCollar = new THREE.Mesh(collarGeo, accentMetalMat);
  upperPoleCollar.position.y = -0.38;
  upperPoleGroup.add(upperPoleBody, upperPoleCollar);
  upperPoleGroup.position.y = 2.65;
  group.add(upperPoleGroup);

  // =========================================================================
  // 3. FLOATING NEURAL CORE ASSEMBLY (centered at y = 0.42)
  // =========================================================================
  const corePivot = new THREE.Group();
  corePivot.position.y = 0.42;
  group.add(corePivot);

  // 3a. Living AI Neural Nucleus (MeshPhysicalMaterial + onBeforeCompile shader)
  const shaderRef: CustomShaderRef = {
    uniforms: {
      uTime: { value: 0 },
      uAmp: { value: 0.075 },
    },
  };

  const nucleusGeo = track(new THREE.IcosahedronGeometry(0.86, 5));
  const nucleusMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.coreHex,
      emissive: finish.accentHex,
      emissiveIntensity: 0.32,
      metalness: 0.78,
      roughness: 0.24,
      iridescence: 0.9,
      iridescenceIOR: 1.35,
      clearcoat: 0.9,
      clearcoatRoughness: 0.15,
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
         float waveA = sin(position.x * 4.2 + uTime * 1.65) * cos(position.y * 4.2 - uTime * 1.25);
         float waveB = sin(position.z * 5.0 + uTime * 2.1) * 0.5;
         transformed += normal * (waveA + waveB) * uAmp;`
      );
  };
  nucleusMat.customProgramCacheKey = () => 'neural-nucleus-harmonic-v1';

  const nucleusMesh = new THREE.Mesh(nucleusGeo, nucleusMat);
  nucleusMesh.castShadow = true;
  corePivot.add(nucleusMesh);

  // 3b. Inner luminous wireframe synapse shell hugging the nucleus
  const synapseShellGeo = track(new THREE.IcosahedronGeometry(1.04, 1));
  const synapseEdgesGeo = track(new THREE.EdgesGeometry(synapseShellGeo));
  const synapseLinesMat = track(
    new THREE.LineBasicMaterial({
      color: finish.accentHex,
      transparent: true,
      opacity: 0.65,
    })
  );
  const synapseShell = new THREE.LineSegments(synapseEdgesGeo, synapseLinesMat);
  corePivot.add(synapseShell);

  // 3c. Optical Sapphire Containment Shell (MeshPhysicalMaterial)
  const crystalGeo = track(new THREE.IcosahedronGeometry(1.28, 1));
  const crystalMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.glassTintHex,
      metalness: 0.05,
      roughness: 0.06,
      ior: 1.62,
      thickness: 1.2,
      transmission: isSoftwareGl ? 0 : 0.88,
      transparent: true,
      opacity: isSoftwareGl ? 0.24 : 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      depthWrite: false,
    })
  );
  const crystalShell = new THREE.Mesh(crystalGeo, crystalMat);
  crystalShell.renderOrder = 4;
  corePivot.add(crystalShell);

  // 3d. Outer Chamfered Geodesic Exoskeleton Cage (2 interlocking hemispheres for Exploded View)
  const cageUpperGroup = new THREE.Group();
  const cageLowerGroup = new THREE.Group();
  corePivot.add(cageUpperGroup, cageLowerGroup);

  const arcGeo = track(new THREE.TorusGeometry(1.56, 0.036, 12, 64, Math.PI * 0.82));
  const pylonGeo = track(new THREE.BoxGeometry(0.11, 0.34, 0.11));

  for (let i = 0; i < 3; i++) {
    const angle = (i / 3) * Math.PI * 2;
    const upperArc = new THREE.Mesh(arcGeo, brushedTitaniumMat);
    upperArc.rotation.y = angle;
    upperArc.rotation.z = Math.PI * 0.09;
    upperArc.castShadow = true;
    cageUpperGroup.add(upperArc);

    const lowerArc = new THREE.Mesh(arcGeo, brushedTitaniumMat);
    lowerArc.rotation.y = angle + Math.PI / 3;
    lowerArc.rotation.z = Math.PI + Math.PI * 0.09;
    lowerArc.castShadow = true;
    cageLowerGroup.add(lowerArc);

    // Accent sensor fin on each meridian
    const fin = new THREE.Mesh(pylonGeo, matteBasaltMat);
    fin.position.set(Math.cos(angle) * 1.62, 0.28, Math.sin(angle) * 1.62);
    fin.lookAt(0, 0.28, 0);
    cageUpperGroup.add(fin);

    const tipGeo = track(new THREE.OctahedronGeometry(0.06, 0));
    const tip = new THREE.Mesh(tipGeo, luminousFilamentMat);
    tip.position.set(Math.cos(angle) * 1.72, 0.28, Math.sin(angle) * 1.72);
    cageUpperGroup.add(tip);
  }

  // 3e. Equatorial Precision-Machined Gimbal Ring (ExtrudeGeometry with bevels)
  const ringShape = new THREE.Shape();
  ringShape.absarc(0, 0, 2.08, 0, Math.PI * 2, false);
  const ringHole = new THREE.Path();
  ringHole.absarc(0, 0, 1.84, 0, Math.PI * 2, true);
  ringShape.holes.push(ringHole);

  const equatorialGeo = track(
    new THREE.ExtrudeGeometry(ringShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
      curveSegments: 64,
    })
  );
  equatorialGeo.center();
  equatorialGeo.rotateX(Math.PI / 2);

  const equatorialGroup = new THREE.Group();
  const equatorialRing = new THREE.Mesh(equatorialGeo, matteBasaltMat);
  equatorialRing.castShadow = true;
  equatorialRing.receiveShadow = true;
  equatorialGroup.add(equatorialRing);

  // Glowing inner channel inside equatorial ring
  const innerGlowRingGeo = track(new THREE.TorusGeometry(1.83, 0.018, 12, 96));
  innerGlowRingGeo.rotateX(Math.PI / 2);
  const innerGlowRing = new THREE.Mesh(innerGlowRingGeo, luminousFilamentMat);
  equatorialGroup.add(innerGlowRing);

  // 6 radially mounted titanium clamps on the equatorial stabilizer
  const clampGeo = track(new THREE.BoxGeometry(0.18, 0.16, 0.34));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const clamp = new THREE.Mesh(clampGeo, brushedTitaniumMat);
    clamp.position.set(Math.cos(a) * 1.98, 0, Math.sin(a) * 1.98);
    clamp.rotation.y = -a + Math.PI / 2;
    clamp.castShadow = true;
    equatorialGroup.add(clamp);
  }
  corePivot.add(equatorialGroup);

  // 3f. Dual Counter-Rotating Gyroscopic Meridian Rings
  const gyroRingAGeo = track(new THREE.TorusGeometry(2.38, 0.024, 16, 96));
  const gyroRingA = new THREE.Mesh(gyroRingAGeo, brushedTitaniumMat);
  gyroRingA.rotation.x = Math.PI * 0.32;
  corePivot.add(gyroRingA);

  const gyroRingBGeo = track(new THREE.TorusGeometry(2.62, 0.016, 12, 96));
  const gyroRingB = new THREE.Mesh(gyroRingBGeo, secondaryFilamentMat);
  gyroRingB.rotation.y = Math.PI * 0.25;
  gyroRingB.rotation.x = -Math.PI * 0.28;
  corePivot.add(gyroRingB);

  // Internal animation state (smoothly damped)
  let currentExploded = 0;

  return {
    group,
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

      // Update custom harmonic vertex shader uniforms
      shaderRef.uniforms.uTime.value = reducedMotion ? 0 : elapsed;
      shaderRef.uniforms.uAmp.value =
        0.065 + currentExploded * 0.045 + energyBoost * 0.035;

      // Subtle levitation bob & pointer tilt
      const hoverY = reducedMotion ? 0.42 : 0.42 + Math.sin(elapsed * 1.15) * 0.09;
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
        const speedMul = 1 + energyBoost * 0.7;
        nucleusMesh.rotation.y += delta * 0.24 * speedMul;
        nucleusMesh.rotation.x += delta * 0.11 * speedMul;

        synapseShell.rotation.y -= delta * 0.3 * speedMul;
        synapseShell.rotation.z += delta * 0.14 * speedMul;

        crystalShell.rotation.y += delta * 0.12;
        equatorialGroup.rotation.y -= delta * 0.18 * speedMul;

        cageUpperGroup.rotation.y += delta * 0.16;
        cageLowerGroup.rotation.y -= delta * 0.16;

        gyroRingA.rotation.z += delta * 0.22 * speedMul;
        gyroRingA.rotation.y += delta * 0.09;

        gyroRingB.rotation.z -= delta * 0.16 * speedMul;
        gyroRingB.rotation.x =
          -Math.PI * 0.28 + Math.sin(elapsed * 0.35) * 0.18;

        dialPlate.rotation.z = elapsed * 0.06;
      }

      // Exploded architecture radial & vertical separation
      const e = currentExploded;
      synapseShell.scale.setScalar(1 + e * 0.28);
      crystalShell.scale.setScalar(1 + e * 0.42);
      cageUpperGroup.position.y = e * 0.85;
      cageLowerGroup.position.y = -e * 0.85;
      cageUpperGroup.scale.setScalar(1 + e * 0.18);
      cageLowerGroup.scale.setScalar(1 + e * 0.18);

      equatorialGroup.scale.setScalar(1 + e * 0.26);
      gyroRingA.scale.setScalar(1 + e * 0.34);
      gyroRingB.scale.setScalar(1 + e * 0.46);

      upperPoleGroup.position.y = 2.65 + e * 0.75;
      lowerPoleGroup.position.y = -1.89 - e * 0.22;

      nucleusMat.emissiveIntensity = 0.32 + energyBoost * 0.4 + e * 0.25;
    },
    applyFinish(next: FinishConfig) {
      matteBasaltMat.color.setHex(next.darkChassisHex);
      brushedTitaniumMat.color.setHex(next.metalHex);
      accentMetalMat.color.setHex(next.accentHex);
      accentMetalMat.emissive.setHex(next.accentHex);
      luminousFilamentMat.color.setHex(next.accentHex);
      luminousFilamentMat.emissive.setHex(next.accentHex);
      secondaryFilamentMat.color.setHex(next.secondaryHex);
      secondaryFilamentMat.emissive.setHex(next.secondaryHex);
      nucleusMat.color.setHex(next.coreHex);
      nucleusMat.emissive.setHex(next.accentHex);
      synapseLinesMat.color.setHex(next.accentHex);
      crystalMat.color.setHex(next.glassTintHex);
    },
    dispose() {
      disposables.forEach((item) => item.dispose());
    },
  };
}
