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
  frame: THREE.Mesh;
  ring: THREE.Mesh;
  core: THREE.Mesh;
  coreMat: THREE.MeshStandardMaterial;
  conduitMat: THREE.MeshBasicMaterial;
  beamMat: THREE.MeshBasicMaterial;
  groundRing: THREE.Mesh;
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

export function createOrbitalNodes(finish: FinishConfig): OrbitalNodesRig {
  const group = new THREE.Group();
  const hitMeshes: THREE.Mesh[] = [];
  const nodeInstances: NodeInstance[] = [];
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // Shared geometries for the 7 multi-part spatial beacons
  const frameGeo = track(new THREE.OctahedronGeometry(0.32, 0));
  const frameEdgesGeo = track(new THREE.EdgesGeometry(frameGeo));
  const haloRingGeo = track(new THREE.TorusGeometry(0.46, 0.018, 12, 48));
  const corePrismGeo = track(new THREE.OctahedronGeometry(0.16, 0));
  const hitSphereGeo = track(new THREE.SphereGeometry(0.68, 12, 12));
  const groundRingGeo = track(new THREE.RingGeometry(0.28, 0.34, 32));
  groundRingGeo.rotateX(-Math.PI / 2);

  const frameMat = track(
    new THREE.MeshStandardMaterial({
      color: finish.darkChassisHex,
      roughness: 0.65,
      metalness: 0.35,
      flatShading: true,
    })
  );
  const frameWireMat = track(
    new THREE.LineBasicMaterial({
      color: finish.metalHex,
      transparent: true,
      opacity: 0.55,
    })
  );
  const haloRingMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.metalHex,
      metalness: 0.92,
      roughness: 0.2,
    })
  );
  const hitMat = track(
    new THREE.MeshBasicMaterial({
      visible: false,
    })
  );

  // Build each of the 7 interactive architectural beacons + curved neural conduits
  PORTFOLIO_NODES.forEach((cfg) => {
    const x = Math.cos(cfg.orbitAngle) * cfg.orbitRadius;
    const z = Math.sin(cfg.orbitAngle) * cfg.orbitRadius;
    const y = cfg.orbitHeight + 0.42;
    const basePos = new THREE.Vector3(x, y, z);

    const root = new THREE.Group();
    root.position.copy(basePos);
    group.add(root);

    // Part 1: Matte carbon faceted housing + hairline cage
    const frame = new THREE.Mesh(frameGeo, frameMat);
    frame.castShadow = true;
    const frameWire = new THREE.LineSegments(frameEdgesGeo, frameWireMat);
    frameWire.scale.setScalar(1.04);
    frame.add(frameWire);
    root.add(frame);

    // Part 2: Brushed titanium gyroscopic ring
    const ring = new THREE.Mesh(haloRingGeo, haloRingMat);
    ring.rotation.x = Math.PI * 0.35;
    root.add(ring);

    // Part 3: Luminous crystalline focal prism
    const coreMat = track(
      new THREE.MeshStandardMaterial({
        color: cfg.accentHex,
        emissive: cfg.accentHex,
        emissiveIntensity: 1.6,
        roughness: 0.15,
        metalness: 0.2,
      })
    );
    const core = new THREE.Mesh(corePrismGeo, coreMat);
    root.add(core);

    // Part 4: Invisible raycast proxy sphere on Layer 1
    const hitMesh = new THREE.Mesh(hitSphereGeo, hitMat);
    hitMesh.layers.set(1);
    hitMesh.userData.nodeId = cfg.id;
    root.add(hitMesh);
    hitMeshes.push(hitMesh);

    // Vertical laser plumb line down to tactical terrain basin (y = -2.21)
    const beamHeight = y - -2.21;
    const beamGeo = track(
      new THREE.CylinderGeometry(0.008, 0.008, Math.max(0.2, beamHeight), 6)
    );
    const beamMat = track(
      new THREE.MeshBasicMaterial({
        color: finish.accentHex,
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
      })
    );
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    beamMesh.position.set(x, -2.21 + beamHeight * 0.5, z);
    group.add(beamMesh);

    // Ground tactical anchor ring on the basin floor
    const groundRingMat = track(
      new THREE.MeshBasicMaterial({
        color: finish.accentHex,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const groundRing = new THREE.Mesh(groundRingGeo, groundRingMat);
    groundRing.position.set(x, -2.19, z);
    group.add(groundRing);

    // Curved fiber-optic neural conduit from central core to this beacon
    const startPt = new THREE.Vector3(
      Math.cos(cfg.orbitAngle) * 1.45,
      0.42,
      Math.sin(cfg.orbitAngle) * 1.45
    );
    const midPt = new THREE.Vector3(
      x * 0.55,
      (0.42 + y) * 0.5 + 0.55,
      z * 0.55
    );
    const curve = new THREE.CatmullRomCurve3([startPt, midPt, basePos.clone()]);
    const conduitGeo = track(new THREE.TubeGeometry(curve, 36, 0.013, 8, false));
    const conduitMat = track(
      new THREE.MeshBasicMaterial({
        color: finish.accentHex,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      })
    );
    const conduitMesh = new THREE.Mesh(conduitGeo, conduitMat);
    group.add(conduitMesh);

    nodeInstances.push({
      config: cfg,
      root,
      frame,
      ring,
      core,
      coreMat,
      conduitMat,
      beamMat,
      groundRing,
      groundRingMat,
      curve,
      basePos,
      currentScale: 1,
    });
  });

  // =========================================================================
  // INSTANCED SYNAPTIC DATA PULSES TRAVELING ALONG THE 7 CONDUITS (28 pulses)
  // =========================================================================
  const pulsesPerConduit = 4;
  const totalPulses = PORTFOLIO_NODES.length * pulsesPerConduit;
  const pulseGeo = track(new THREE.OctahedronGeometry(0.048, 0));
  const pulseMat = track(
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
    })
  );
  const pulseInstanced = new THREE.InstancedMesh(pulseGeo, pulseMat, totalPulses);
  pulseInstanced.frustumCulled = false;
  for (let i = 0; i < totalPulses; i++) {
    const nodeIdx = Math.floor(i / pulsesPerConduit);
    _color.setHex(
      nodeIdx % 2 === 0 ? finish.accentHex : finish.secondaryHex
    );
    pulseInstanced.setColorAt(i, _color);
  }
  if (pulseInstanced.instanceColor) {
    pulseInstanced.instanceColor.needsUpdate = true;
  }
  group.add(pulseInstanced);

  // =========================================================================
  // INSTANCED ARCHITECTURAL CONSTELLATION FIELD (240 micro-nodes with tint/scale variation)
  // =========================================================================
  const fieldCount = 240;
  const fieldGeo = track(new THREE.OctahedronGeometry(0.036, 0));
  const fieldMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.65,
    })
  );
  const fieldMesh = new THREE.InstancedMesh(fieldGeo, fieldMat, fieldCount);
  fieldMesh.frustumCulled = false;

  for (let i = 0; i < fieldCount; i++) {
    // Deterministic Fibonacci-inspired spherical/toroidal distribution
    const t = i / fieldCount;
    const angle = i * 2.399963229728653; // Golden angle
    const radius = 5.6 + (i % 19) * 0.65 + Math.sin(i * 1.7) * 0.8;
    const height = (Math.sin(t * Math.PI * 6) * 3.4) + 1.2;

    _dummy.position.set(
      Math.cos(angle) * radius,
      height,
      Math.sin(angle) * radius
    );
    _dummy.rotation.set(i * 0.4, i * 0.7, 0);
    // Subtle ±15% per-instance scale variation
    const scaleVar = 0.85 + ((i * 37) % 31) / 100;
    _dummy.scale.setScalar(scaleVar);
    _dummy.updateMatrix();
    fieldMesh.setMatrixAt(i, _dummy.matrix);

    if (i % 7 === 0) {
      _color.setHex(finish.accentHex);
    } else if (i % 5 === 0) {
      _color.setHex(finish.secondaryHex);
    } else {
      _color.setHex(finish.metalHex);
    }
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
        _vec3A.y += 0.62;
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

      // Slow ambient constellation rotation
      if (!reducedMotion) {
        fieldMesh.rotation.y = elapsed * 0.025;
      }

      let pulseIdx = 0;
      nodeInstances.forEach((n, idx) => {
        const isActive = n.config.id === activeId;
        const isHovered = n.config.id === hoveredId;

        const targetScale = isActive ? 1.38 : isHovered ? 1.2 : 1.0;
        n.currentScale = THREE.MathUtils.damp(
          n.currentScale,
          targetScale,
          8,
          delta
        );
        n.root.scale.setScalar(n.currentScale);

        const radialMul = 1 + currentExploded * 0.22;
        const bob = reducedMotion
          ? 0
          : Math.sin(elapsed * 1.4 + idx * 0.9) * 0.14;
        n.root.position.set(
          n.basePos.x * radialMul,
          n.basePos.y + bob + currentExploded * 0.3,
          n.basePos.z * radialMul
        );

        if (!reducedMotion) {
          n.frame.rotation.y += delta * (isActive ? 1.1 : 0.35);
          n.frame.rotation.x += delta * 0.18;
          n.ring.rotation.z -= delta * (isActive ? 1.6 : 0.55);
          n.core.rotation.y -= delta * 0.9;
        }

        // Dynamic luminous feedback for active/hovered beacons
        const targetConduitOpacity = isActive ? 0.85 : isHovered ? 0.58 : 0.2;
        n.conduitMat.opacity = THREE.MathUtils.damp(
          n.conduitMat.opacity,
          targetConduitOpacity,
          8,
          delta
        );
        n.beamMat.opacity = THREE.MathUtils.damp(
          n.beamMat.opacity,
          isActive ? 0.65 : isHovered ? 0.42 : 0.16,
          8,
          delta
        );
        n.groundRingMat.opacity = isActive ? 0.88 : isHovered ? 0.6 : 0.28;
        n.groundRing.scale.setScalar(isActive ? 1.45 : isHovered ? 1.2 : 1.0);
        n.coreMat.emissiveIntensity = isActive ? 3.2 : isHovered ? 2.4 : 1.45;

        // Animate synaptic data pulses traveling along this conduit
        for (let p = 0; p < pulsesPerConduit; p++) {
          const speed = isActive ? 0.55 : isHovered ? 0.38 : 0.18;
          const u = reducedMotion
            ? (p + 0.5) / pulsesPerConduit
            : ((elapsed * speed + p / pulsesPerConduit + idx * 0.13) % 1);
          n.curve.getPointAt(u, _vec3B);
          _dummy.position.copy(_vec3B);
          const pulseScale =
            (isActive ? 1.45 : isHovered ? 1.2 : 0.85) *
            Math.sin(u * Math.PI);
          _dummy.scale.setScalar(Math.max(0.001, pulseScale));
          _dummy.rotation.set(elapsed * 2, elapsed * 1.5, 0);
          _dummy.updateMatrix();
          pulseInstanced.setMatrixAt(pulseIdx, _dummy.matrix);
          pulseIdx++;
        }
      });

      pulseInstanced.instanceMatrix.needsUpdate = true;
    },
    applyFinish(next: FinishConfig) {
      frameMat.color.setHex(next.darkChassisHex);
      frameWireMat.color.setHex(next.metalHex);
      haloRingMat.color.setHex(next.metalHex);
      nodeInstances.forEach((n, idx) => {
        const accent = idx % 2 === 0 ? next.accentHex : next.secondaryHex;
        n.conduitMat.color.setHex(accent);
        n.beamMat.color.setHex(accent);
        n.groundRingMat.color.setHex(accent);
        n.coreMat.color.setHex(accent);
        n.coreMat.emissive.setHex(accent);
      });
      for (let i = 0; i < totalPulses; i++) {
        const nodeIdx = Math.floor(i / pulsesPerConduit);
        _color.setHex(
          nodeIdx % 2 === 0 ? next.accentHex : next.secondaryHex
        );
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
