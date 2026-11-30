import * as THREE from 'three';
import type { FinishConfig } from '../data/portfolio';

export interface TerrainFieldRig {
  group: THREE.Group;
  update: (elapsed: number, reducedMotion: boolean) => void;
  applyFinish: (finish: FinishConfig) => void;
  dispose: () => void;
}

/**
 * Generates an expansive procedural topographic terrain field with elevation
 * wireframe contours and architectural horizon rings — giving epic spatial
 * scale while fading smoothly into the horizon fog.
 */
export function createTerrainField(finish: FinishConfig): TerrainFieldRig {
  const group = new THREE.Group();
  group.position.y = -2.25;

  const size = 56;
  const segments = 68;
  const baseGeo = new THREE.PlaneGeometry(size, size, segments, segments);
  baseGeo.rotateX(-Math.PI / 2);

  const pos = baseGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const dist = Math.hypot(x, z);

    // Keep central basin flat & crisp beneath the architectural plinth
    const flatZone = THREE.MathUtils.smoothstep(dist, 3.8, 12.5);
    const ridgeA = Math.sin(x * 0.24) * Math.cos(z * 0.22) * 1.45;
    const ridgeB = Math.sin((x + z) * 0.14) * 0.95;
    const micro = Math.cos(x * 0.55 - z * 0.45) * 0.28;
    const rimLift = Math.pow(THREE.MathUtils.clamp((dist - 10) / 18, 0, 1), 1.65) * 2.8;

    const elevation = (ridgeA + ridgeB + micro + rimLift) * flatZone;
    pos.setY(i, elevation);
  }
  baseGeo.computeVertexNormals();

  // Solid obsidian relief surface
  const surfaceMat = new THREE.MeshStandardMaterial({
    color: finish.darkChassisHex,
    roughness: 0.86,
    metalness: 0.18,
    flatShading: true,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });
  const surfaceMesh = new THREE.Mesh(baseGeo, surfaceMat);
  surfaceMesh.receiveShadow = true;
  group.add(surfaceMesh);

  // Subtle topographic wireframe lattice floating slightly above terrain
  const wireMat = new THREE.MeshBasicMaterial({
    color: finish.accentHex,
    wireframe: true,
    transparent: true,
    opacity: 0.11,
  });
  const wireMesh = new THREE.Mesh(baseGeo, wireMat);
  wireMesh.position.y = 0.025;
  group.add(wireMesh);

  // Precision concentric tactical horizon rings seated at y = 0.04
  const ringGeometries: THREE.RingGeometry[] = [];
  const ringMaterials: THREE.MeshBasicMaterial[] = [];
  const ringRadii = [5.4, 7.6, 10.2, 13.5];

  ringRadii.forEach((radius, idx) => {
    const ringGeo = new THREE.RingGeometry(radius - 0.018, radius + 0.018, 96);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: idx % 2 === 0 ? finish.metalHex : finish.accentHex,
      transparent: true,
      opacity: idx === 0 ? 0.28 : 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.04 + idx * 0.004;
    group.add(ring);
    ringGeometries.push(ringGeo);
    ringMaterials.push(ringMat);
  });

  // Scanning subtle radar pulse ring expanding along the central basin
  const scanGeo = new THREE.RingGeometry(2.4, 2.46, 96);
  scanGeo.rotateX(-Math.PI / 2);
  const scanMat = new THREE.MeshBasicMaterial({
    color: finish.accentHex,
    transparent: true,
    opacity: 0.25,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const scanRing = new THREE.Mesh(scanGeo, scanMat);
  scanRing.position.y = 0.06;
  group.add(scanRing);

  return {
    group,
    update(elapsed: number, reducedMotion: boolean) {
      if (reducedMotion) {
        scanRing.scale.setScalar(1.8);
        scanMat.opacity = 0.12;
        return;
      }
      const cycle = (elapsed * 0.22) % 1;
      const eased = 1 - Math.pow(1 - cycle, 2.2);
      const scale = 0.8 + eased * 3.8;
      scanRing.scale.setScalar(scale);
      scanMat.opacity = Math.sin(cycle * Math.PI) * 0.26;
    },
    applyFinish(next: FinishConfig) {
      surfaceMat.color.setHex(next.darkChassisHex);
      wireMat.color.setHex(next.accentHex);
      scanMat.color.setHex(next.accentHex);
      ringMaterials.forEach((mat, idx) => {
        mat.color.setHex(idx % 2 === 0 ? next.metalHex : next.accentHex);
      });
    },
    dispose() {
      baseGeo.dispose();
      surfaceMat.dispose();
      wireMat.dispose();
      scanGeo.dispose();
      scanMat.dispose();
      ringGeometries.forEach((g) => g.dispose());
      ringMaterials.forEach((m) => m.dispose());
    },
  };
}
