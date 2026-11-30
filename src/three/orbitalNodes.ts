import * as THREE from 'three';
import {
  PORTFOLIO_NODES,
  type FinishConfig,
  type NodeChapterId,
  type PortfolioNodeConfig,
} from '../data/portfolio';

export interface ProjectedNodeLabel {
  id: NodeChapterId;
  index: string;
  label: string;
  x: number;
  y: number;
  visible: boolean;
  isActive: boolean;
  isHovered: boolean;
}

export interface OrbitalNodesRig {
  group: THREE.Group;
  hitMeshes: THREE.Mesh[];
  getNodeWorldPosition: (id: NodeChapterId, target: THREE.Vector3) => THREE.Vector3;
  projectLabels: (
    camera: THREE.Camera,
    width: number,
    height: number
  ) => ProjectedNodeLabel[];
  update: (
    elapsed: number,
    delta: number,
    exploded: number,
    activeId: NodeChapterId | null,
    hoveredId: NodeChapterId | null,
    reducedMotion: boolean
  ) => void;
  applyFinish: (finish: FinishConfig) => void;
  dispose: () => void;
}

interface NodeInstance {
  config: PortfolioNodeConfig;
  root: THREE.Group;
  outerRing: THREE.Mesh;
  innerRing: THREE.Mesh;
  pearl: THREE.Mesh;
  pearlMat: THREE.MeshStandardMaterial;
  conduitMat: THREE.MeshBasicMaterial;
  threadMat: THREE.MeshBasicMaterial;
  groundOuterRing: THREE.Mesh;
  groundRingMat: THREE.MeshBasicMaterial;
  curve: THREE.CatmullRomCurve3;
  basePos: THREE.Vector3;
  currentScale: number;
}

// Pre-allocated math helpers outside render loop (zero GC)
const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

/**
 * 7 Jewel-Like Precision Optical Lenses orbiting the central sculpture:
 * - High-segment satin obsidian outer bezel ring (96 segments)
 * - Ultra-thin brushed champagne-gold meridian hair-ring (96 segments)
 * - Smooth high-res optical glass lens housing (48x48 SphereGeometry)
 * - Luminous interior pearl core (32x32 SphereGeometry)
 * - Hairline silk-thin optical fiber arc + gently gliding micro-pearls
 * - Refined ambient micro-particle dust field (160 smooth micro-spheres)
 */
export function createOrbitalNodes(finish: FinishConfig): OrbitalNodesRig {
  const group = new THREE.Group();
  const hitMeshes: THREE.Mesh[] = [];
  const nodeInstances: NodeInstance[] = [];
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // High-precision smooth shared geometries (zero blocky octahedrons)
  const outerRingGeo = track(new THREE.TorusGeometry(0.36, 0.014, 24, 96));
  const innerRingGeo = track(new THREE.TorusGeometry(0.28, 0.007, 20, 96));
  const glassLensGeo = track(new THREE.SphereGeometry(0.16, 48, 48));
  const pearlGeo = track(new THREE.SphereGeometry(0.062, 32, 32));
  const hitSphereGeo = track(new THREE.SphereGeometry(0.66, 12, 12));

  const groundOuterGeo = track(new THREE.RingGeometry(0.26, 0.276, 64));
  groundOuterGeo.rotateX(-Math.PI / 2);
  const groundInnerGeo = track(new THREE.RingGeometry(0.11, 0.122, 64));
  groundInnerGeo.rotateX(-Math.PI / 2);

  const outerBezelMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.darkChassisHex,
      roughness: 0.45,
      metalness: 0.4,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
    })
  );

  const innerGoldMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.accentHex,
      metalness: 0.95,
      roughness: 0.16,
      clearcoat: 0.6,
    })
  );

  const glassLensMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.glassTintHex,
      metalness: 0.05,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    })
  );

  const hitMat = track(
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );

  PORTFOLIO_NODES.forEach((cfg) => {
    const x = Math.cos(cfg.orbitAngle) * cfg.orbitRadius;
    const z = Math.sin(cfg.orbitAngle) * cfg.orbitRadius;
    const y = cfg.orbitHeight + 0.42;
    const basePos = new THREE.Vector3(x, y, z);

    const root = new THREE.Group();
    root.position.copy(basePos);
    group.add(root);

    // Part 1: Satin obsidian precision outer bezel ring
    const outerRing = new THREE.Mesh(outerRingGeo, outerBezelMat);
    outerRing.rotation.x = Math.PI * 0.22;
    outerRing.castShadow = true;
    root.add(outerRing);

    // Part 2: Ultra-fine brushed champagne-gold meridian ring
    const innerRing = new THREE.Mesh(innerRingGeo, innerGoldMat);
    innerRing.rotation.y = Math.PI * 0.35;
    innerRing.rotation.x = -Math.PI * 0.18;
    root.add(innerRing);

    // Part 3: Smooth optical glass lens sphere
    const glassLens = new THREE.Mesh(glassLensGeo, glassLensMat);
    glassLens.renderOrder = 5;
    root.add(glassLens);

    // Part 4: Warm luminous interior pearl
    const pearlMat = track(
      new THREE.MeshStandardMaterial({
        color: finish.accentHex,
        emissive: finish.accentHex,
        emissiveIntensity: 1.35,
        roughness: 0.15,
        metalness: 0.2,
      })
    );
    const pearl = new THREE.Mesh(pearlGeo, pearlMat);
    root.add(pearl);

    // Part 5: Invisible raycast proxy sphere on Layer 1
    const hitMesh = new THREE.Mesh(hitSphereGeo, hitMat);
    hitMesh.layers.set(1);
    hitMesh.userData.nodeId = cfg.id;
    root.add(hitMesh);
    hitMeshes.push(hitMesh);

    // Whisper-thin vertical plumb thread anchoring the lens to the gallery basin
    const threadHeight = y - -2.22;
    const threadGeo = track(
      new THREE.CylinderGeometry(0.0028, 0.0028, Math.max(0.2, threadHeight), 8)
    );
    const threadMat = track(
      new THREE.MeshBasicMaterial({
        color: finish.metalHex,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
      })
    );
    const threadMesh = new THREE.Mesh(threadGeo, threadMat);
    threadMesh.position.set(x, -2.22 + threadHeight * 0.5, z);
    group.add(threadMesh);

    // Delicate double-ring brass floor medallion beneath each station
    const groundRingMat = track(
      new THREE.MeshBasicMaterial({
        color: finish.accentHex,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const groundOuterRing = new THREE.Mesh(groundOuterGeo, groundRingMat);
    groundOuterRing.position.set(x, -2.21, z);
    const groundInnerRing = new THREE.Mesh(groundInnerGeo, groundRingMat);
    groundOuterRing.add(groundInnerRing);
    group.add(groundOuterRing);

    // Graceful silk-fine curved optical filament from central astrolabe to station
    const startPt = new THREE.Vector3(
      Math.cos(cfg.orbitAngle) * 1.48,
      0.42,
      Math.sin(cfg.orbitAngle) * 1.48
    );
    const midPt = new THREE.Vector3(
      x * 0.56,
      (0.42 + y) * 0.5 + 0.42,
      z * 0.56
    );
    const curve = new THREE.CatmullRomCurve3([startPt, midPt, basePos.clone()]);
    const conduitGeo = track(new THREE.TubeGeometry(curve, 56, 0.0055, 10, false));
    const conduitMat = track(
      new THREE.MeshBasicMaterial({
        color: finish.accentHex,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
      })
    );
    const conduitMesh = new THREE.Mesh(conduitGeo, conduitMat);
    group.add(conduitMesh);

    nodeInstances.push({
      config: cfg,
      root,
      outerRing,
      innerRing,
      pearl,
      pearlMat,
      conduitMat,
      threadMat,
      groundOuterRing,
      groundRingMat,
      curve,
      basePos,
      currentScale: 1,
    });
  });

  // =========================================================================
  // INSTANCED GLIDING LIGHT PEARLS ALONG THE 7 FILAMENTS (21 refined pearls)
  // =========================================================================
  const pulsesPerConduit = 3;
  const totalPulses = PORTFOLIO_NODES.length * pulsesPerConduit;
  const pulseGeo = track(new THREE.SphereGeometry(0.024, 16, 16));
  const pulseMat = track(
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
    })
  );
  const pulseInstanced = new THREE.InstancedMesh(pulseGeo, pulseMat, totalPulses);
  pulseInstanced.frustumCulled = false;
  for (let i = 0; i < totalPulses; i++) {
    _color.setHex(i % 2 === 0 ? finish.accentHex : finish.metalHex);
    pulseInstanced.setColorAt(i, _color);
  }
  if (pulseInstanced.instanceColor) {
    pulseInstanced.instanceColor.needsUpdate = true;
  }
  group.add(pulseInstanced);

  // =========================================================================
  // SUBTLE AMBIENT STUDIO DUST MOTES (160 tiny smooth micro-spheres)
  // =========================================================================
  const fieldCount = 160;
  const fieldGeo = track(new THREE.SphereGeometry(0.017, 10, 10));
  const fieldMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.8,
    })
  );
  const fieldMesh = new THREE.InstancedMesh(fieldGeo, fieldMat, fieldCount);
  fieldMesh.frustumCulled = false;

  for (let i = 0; i < fieldCount; i++) {
    const t = i / fieldCount;
    const angle = i * 2.399963229728653;
    const radius = 5.8 + (i % 17) * 0.72 + Math.sin(i * 1.4) * 0.6;
    const height = Math.sin(t * Math.PI * 5) * 2.8 + 1.1;

    _dummy.position.set(
      Math.cos(angle) * radius,
      height,
      Math.sin(angle) * radius
    );
    const scaleVar = 0.85 + ((i * 29) % 31) / 100;
    _dummy.scale.setScalar(scaleVar);
    _dummy.updateMatrix();
    fieldMesh.setMatrixAt(i, _dummy.matrix);

    _color.setHex(i % 4 === 0 ? finish.accentHex : finish.metalHex);
    fieldMesh.setColorAt(i, _color);
  }
  fieldMesh.instanceMatrix.needsUpdate = true;
  if (fieldMesh.instanceColor) {
    fieldMesh.instanceColor.needsUpdate = true;
  }
  fieldMesh.computeBoundingSphere();
  group.add(fieldMesh);

  let currentExploded = 0;

  return {
    group,
    hitMeshes,
    getNodeWorldPosition(id: NodeChapterId, target: THREE.Vector3) {
      const found = nodeInstances.find((n) => n.config.id === id);
      if (found) {
        found.root.getWorldPosition(target);
      } else {
        target.set(0, 0.42, 0);
      }
      return target;
    },
    projectLabels(camera: THREE.Camera, width: number, height: number) {
      return nodeInstances.map((n) => {
        n.root.getWorldPosition(_vec3A);
        _vec3A.y += 0.56;
        _vec3A.project(camera);

        const inFront = _vec3A.z < 1 && _vec3A.z > -1;
        const x = (_vec3A.x * 0.5 + 0.5) * width;
        const y = (-_vec3A.y * 0.5 + 0.5) * height;
        const inBounds = x > 40 && x < width - 40 && y > 64 && y < height - 96;

        return {
          id: n.config.id,
          index: n.config.index,
          label: n.config.shortLabel,
          x,
          y,
          visible: inFront && inBounds,
          isActive: false,
          isHovered: false,
        };
      });
    },
    update(
      elapsed: number,
      delta: number,
      exploded: number,
      activeId: NodeChapterId | null,
      hoveredId: NodeChapterId | null,
      reducedMotion: boolean
    ) {
      currentExploded = THREE.MathUtils.damp(currentExploded, exploded, 5.5, delta);

      if (!reducedMotion) {
        fieldMesh.rotation.y = elapsed * 0.018;
      }

      let pulseIdx = 0;
      nodeInstances.forEach((n, idx) => {
        const isActive = n.config.id === activeId;
        const isHovered = n.config.id === hoveredId;

        const targetScale = isActive ? 1.32 : isHovered ? 1.16 : 1.0;
        n.currentScale = THREE.MathUtils.damp(
          n.currentScale,
          targetScale,
          7,
          delta
        );
        n.root.scale.setScalar(n.currentScale);

        const radialMul = 1 + currentExploded * 0.18;
        const bob = reducedMotion
          ? 0
          : Math.sin(elapsed * 1.1 + idx * 0.85) * 0.09;
        n.root.position.set(
          n.basePos.x * radialMul,
          n.basePos.y + bob + currentExploded * 0.24,
          n.basePos.z * radialMul
        );

        if (!reducedMotion) {
          n.outerRing.rotation.y += delta * (isActive ? 0.85 : 0.25);
          n.outerRing.rotation.x += delta * 0.1;
          n.innerRing.rotation.z -= delta * (isActive ? 1.25 : 0.42);
          n.innerRing.rotation.y += delta * 0.28;
        }

        const targetConduitOpacity = isActive ? 0.65 : isHovered ? 0.42 : 0.14;
        n.conduitMat.opacity = THREE.MathUtils.damp(
          n.conduitMat.opacity,
          targetConduitOpacity,
          7,
          delta
        );
        n.threadMat.opacity = THREE.MathUtils.damp(
          n.threadMat.opacity,
          isActive ? 0.48 : isHovered ? 0.3 : 0.12,
          7,
          delta
        );
        n.groundRingMat.opacity = isActive ? 0.72 : isHovered ? 0.45 : 0.22;
        n.groundOuterRing.scale.setScalar(isActive ? 1.35 : isHovered ? 1.15 : 1.0);
        n.pearlMat.emissiveIntensity = isActive ? 2.4 : isHovered ? 1.85 : 1.2;

        for (let p = 0; p < pulsesPerConduit; p++) {
          const speed = isActive ? 0.38 : isHovered ? 0.26 : 0.13;
          const u = reducedMotion
            ? (p + 0.5) / pulsesPerConduit
            : ((elapsed * speed + p / pulsesPerConduit + idx * 0.17) % 1);
          n.curve.getPointAt(u, _vec3B);
          _dummy.position.copy(_vec3B);
          const pulseScale =
            (isActive ? 1.35 : isHovered ? 1.1 : 0.78) *
            Math.sin(u * Math.PI);
          _dummy.scale.setScalar(Math.max(0.001, pulseScale));
          _dummy.updateMatrix();
          pulseInstanced.setMatrixAt(pulseIdx, _dummy.matrix);
          pulseIdx++;
        }
      });

      pulseInstanced.instanceMatrix.needsUpdate = true;
    },
    applyFinish(next: FinishConfig) {
      outerBezelMat.color.setHex(next.darkChassisHex);
      innerGoldMat.color.setHex(next.accentHex);
      glassLensMat.color.setHex(next.glassTintHex);
      nodeInstances.forEach((n) => {
        n.conduitMat.color.setHex(next.accentHex);
        n.threadMat.color.setHex(next.metalHex);
        n.groundRingMat.color.setHex(next.accentHex);
        n.pearlMat.color.setHex(next.accentHex);
        n.pearlMat.emissive.setHex(next.accentHex);
      });
      for (let i = 0; i < totalPulses; i++) {
        _color.setHex(i % 2 === 0 ? next.accentHex : next.metalHex);
        pulseInstanced.setColorAt(i, _color);
      }
      if (pulseInstanced.instanceColor) {
        pulseInstanced.instanceColor.needsUpdate = true;
      }
    },
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}
