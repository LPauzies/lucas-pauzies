import * as THREE from 'three';
import {
  JOURNEY_STOPS,
  type ChapterId,
  type FinishConfig,
  type NodeChapterId,
} from '../data/portfolio';
import type { FantasyPbrLibrary } from './pbrAssets';
import { groundHeightAt, riverCenterX } from './valleyWorld';
import { buildYggdrasilWorldTreeGeometry } from './realisticTrees';
import {
  BRIDGE_HALF_SPAN,
  BRIDGE_WIDTH,
  BRIDGE_Z,
  bridgeDeckYAt,
  createLocalCircleCollider,
  createLocalObbCollider,
  type WorldCollider,
} from './worldCollision';

export interface CameraKeyframe {
  chapterId: ChapterId;
  progress: number;
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
}

/**
 * Lightweight scene-graph proxy for a landmark point light.
 * Instead of compiling 16 simultaneous PointLights into every PBR fragment shader,
 * we drive a dynamic pool of 5 real THREE.PointLights with the nearest active sources.
 */
class VirtualPointLight extends THREE.Object3D {
  public color: THREE.Color;
  public intensity: number;
  public distance: number;
  public decay: number;
  public worldPos = new THREE.Vector3();

  constructor(
    color: THREE.ColorRepresentation,
    intensity: number,
    distance: number,
    decay: number
  ) {
    super();
    this.color = new THREE.Color(color);
    this.intensity = intensity;
    this.distance = distance;
    this.decay = decay;
  }
}

export interface LandmarkRecord {
  id: NodeChapterId;
  group: THREE.Group;
  anchorWorld: THREE.Vector3;
  labelWorld: THREE.Vector3;
  hitProxy: THREE.Mesh;
  auraMesh: THREE.Mesh;
  auraMat: THREE.MeshBasicMaterial;
  accentLight: VirtualPointLight;
  baseLightIntensity: number;
  baseAccentColor: THREE.Color;
}

export interface FantasyLandmarksRig {
  group: THREE.Group;
  landmarks: LandmarkRecord[];
  hitProxies: THREE.Object3D[];
  colliders: WorldCollider[];
  cameraKeyframes: CameraKeyframe[];
  applyFinish: (finish: FinishConfig) => void;
  triggerPulse: () => void;
  update: (params: {
    elapsed: number;
    delta: number;
    cameraPos: THREE.Vector3;
    hoveredId: NodeChapterId | null;
    activeId: NodeChapterId | null;
    magicIntensity: number;
    reducedMotion: boolean;
  }) => void;
  dispose: () => void;
}

/**
 * Projects clean triplanar world-scale box UVs onto any geometry (especially
 * ExtrudeGeometry and BoxGeometry) so stone masonry textures keep realistic,
 * consistent block proportions without stretching or micro-tiling.
 * Note: pbr.stone uses repeat (2, 2), so tileSizeMeters ~ 7.5 yields ~3.75m per repeat.
 */
function applyWorldBoxUVs(geo: THREE.BufferGeometry, tileSizeMeters = 7.4): void {
  geo.computeVertexNormals();
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const norm = geo.attributes.normal as THREE.BufferAttribute;
  const uv = new Float32Array(pos.count * 2);
  const inv = 1 / tileSizeMeters;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const nz = Math.abs(norm.getZ(i));

    if (ny >= nx && ny >= nz) {
      // Top / bottom horizontal surfaces (roadways, coping caps, terraces)
      uv[i * 2] = x * inv;
      uv[i * 2 + 1] = z * inv;
    } else if (nx >= nz) {
      // Left / right faces (pier flanks, side buttresses)
      uv[i * 2] = z * inv;
      uv[i * 2 + 1] = y * inv;
    } else {
      // Front / back faces (bridge spandrels, cathedral facade, portal arch)
      uv[i * 2] = x * inv;
      uv[i * 2 + 1] = y * inv;
    }
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

/**
 * Builds an ornate medieval wrought-iron hanging bridge lantern with stepped plinth,
 * fluted iron post, curved swan-neck scroll bracket, hexagonal caged lantern housing,
 * warm glowing amber flame glass core, and pointed spire finial.
 */
function createGothicBridgeLantern(
  ironMat: THREE.Material,
  goldMat: THREE.Material,
  glassMat: THREE.Material,
  inwardSign: number,
  disposables: { dispose: () => void }[]
): THREE.Group {
  const g = new THREE.Group();

  // 1. Stepped molded cast-iron base flange & tapered fluted post
  const postProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.22, 0.0),
    new THREE.Vector2(0.20, 0.08),
    new THREE.Vector2(0.14, 0.16),
    new THREE.Vector2(0.10, 0.34),
    new THREE.Vector2(0.075, 0.38),
    new THREE.Vector2(0.068, 1.05),
    new THREE.Vector2(0.095, 1.12),
    new THREE.Vector2(0.062, 1.18),
    new THREE.Vector2(0.052, 2.02),
    new THREE.Vector2(0.078, 2.08),
    new THREE.Vector2(0.03, 2.28),
    new THREE.Vector2(0.0, 2.34),
  ];
  const postGeo = new THREE.LatheGeometry(postProfile, 12);
  const postMesh = new THREE.Mesh(postGeo, ironMat);
  postMesh.castShadow = true;
  g.add(postMesh);

  // 2. Curved wrought-iron swan-neck bracket arching gently toward the bridge road
  const armCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.72, 0),
    new THREE.Vector3(0, 2.15, inwardSign * 0.22),
    new THREE.Vector3(0, 2.30, inwardSign * 0.56),
    new THREE.Vector3(0, 2.08, inwardSign * 0.68),
  ]);
  const armGeo = new THREE.TubeGeometry(armCurve, 14, 0.028, 8, false);
  const armMesh = new THREE.Mesh(armGeo, ironMat);
  armMesh.castShadow = true;
  g.add(armMesh);

  // Decorative scroll strut bracing beneath the swan-neck arm
  const scrollCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.38, 0.04 * inwardSign),
    new THREE.Vector3(0, 1.62, inwardSign * 0.26),
    new THREE.Vector3(0, 1.98, inwardSign * 0.34),
    new THREE.Vector3(0, 2.22, inwardSign * 0.44),
  ]);
  const scrollGeo = new THREE.TubeGeometry(scrollCurve, 12, 0.018, 6, false);
  g.add(new THREE.Mesh(scrollGeo, ironMat));

  // 3. Suspended Hexagonal Gothic Lantern Housing
  const lanternX = 0;
  const lanternZ = inwardSign * 0.68;
  const lanternY = 1.78;
  const housing = new THREE.Group();
  housing.position.set(lanternX, lanternY, lanternZ);

  // Hanging iron chain ring
  const ringGeo = new THREE.TorusGeometry(0.045, 0.012, 6, 12);
  const ringMesh = new THREE.Mesh(ringGeo, ironMat);
  ringMesh.position.y = 0.29;
  housing.add(ringMesh);

  // Pyramidal hexagonal wrought-iron cap & finial
  const capGeo = new THREE.ConeGeometry(0.24, 0.20, 6);
  const capMesh = new THREE.Mesh(capGeo, ironMat);
  capMesh.position.y = 0.17;
  capMesh.castShadow = true;
  housing.add(capMesh);

  // Lower hexagonal iron pan & brass drop finial
  const panGeo = new THREE.CylinderGeometry(0.15, 0.09, 0.09, 6);
  const panMesh = new THREE.Mesh(panGeo, ironMat);
  panMesh.position.y = -0.22;
  housing.add(panMesh);

  const dropGeo = new THREE.ConeGeometry(0.055, 0.12, 6);
  dropGeo.rotateX(Math.PI);
  const dropMesh = new THREE.Mesh(dropGeo, goldMat);
  dropMesh.position.y = -0.31;
  housing.add(dropMesh);

  // Warm glowing amber hexagonal glass lantern core
  const glassGeo = new THREE.CylinderGeometry(0.155, 0.12, 0.31, 6);
  const glassMesh = new THREE.Mesh(glassGeo, glassMat);
  glassMesh.position.y = -0.025;
  housing.add(glassMesh);

  // 6 slender forged-iron corner ribs framing the glowing glass
  const ribGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.34, 5);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rib = new THREE.Mesh(ribGeo, ironMat);
    rib.position.set(Math.cos(ang) * 0.152, -0.025, Math.sin(ang) * 0.152);
    rib.rotation.z = Math.cos(ang) * 0.08;
    rib.rotation.x = -Math.sin(ang) * 0.08;
    housing.add(rib);
  }

  g.add(housing);
  disposables.push(postGeo, armGeo, scrollGeo, ringGeo, capGeo, panGeo, dropGeo, glassGeo, ribGeo);
  return g;
}

/**
 * Creates a true 3D multi-plane volumetric burning fire with animated domain-warped
 * FBM licking flames, rising smoke plume, and flickering PointLight.
 */
function create3DBurningFire(
  scale: number,
  seed: number,
  fireMaterials: THREE.ShaderMaterial[],
  smokeMaterials: THREE.ShaderMaterial[],
  disposables: { dispose: () => void }[]
): { group: THREE.Group; light: VirtualPointLight } {
  const fireGroup = new THREE.Group();

  const flameMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uSeed: { value: seed },
      uIntensity: { value: 1.0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uSeed;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float h = uv.y;
        p.x += sin(uTime * 6.5 + h * 5.0 + uSeed) * 0.14 * h;
        p.z += cos(uTime * 5.8 + h * 4.5 + uSeed) * 0.14 * h;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uSeed;
      uniform float uIntensity;
      varying vec2 vUv;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p); p = p * 2.05 + vec2(1.7, 3.1); a *= 0.5;
        }
        return v;
      }

      void main() {
        float dx = (vUv.x - 0.5) * 2.0;
        float dy = vUv.y;
        float cone = mix(0.92, 0.16, pow(dy, 0.85));
        float rad = abs(dx) / max(0.08, cone);

        vec2 nUv = vec2(dx * 2.2 + uSeed, dy * 2.8 - uTime * 3.6);
        float turb = fbm(nUv + vec2(fbm(nUv * 1.5 - vec2(0.0, uTime * 1.4)) * 0.85, 0.0));

        float base = smoothstep(0.0, 0.16, dy);
        float tip = 1.0 - smoothstep(0.42, 0.98, dy + (0.48 - turb) * 0.55);
        float body = (1.0 - smoothstep(0.14, 1.0, rad + (0.48 - turb) * 0.72)) * base * tip;
        if (body < 0.02) discard;

        float temp = clamp(body * (1.28 - dy * 0.5) + turb * 0.2, 0.0, 1.0);
        vec3 col = mix(vec3(0.92, 0.18, 0.02), vec3(1.0, 0.52, 0.08), smoothstep(0.1, 0.55, temp));
        col = mix(col, vec3(1.0, 0.95, 0.68), smoothstep(0.58, 0.96, temp));

        gl_FragColor = vec4(col * uIntensity * 1.25, body * 0.92);
      }
    `,
  });
  fireMaterials.push(flameMat);

  const flameGeo = new THREE.PlaneGeometry(1.45 * scale, 2.2 * scale, 6, 10);
  flameGeo.translate(0, 1.05 * scale, 0);

  // 3 intersecting planes at 60° so the 3D fire looks rich & volumetric from every orbit angle
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(flameGeo, flameMat);
    m.rotation.y = (i / 3) * Math.PI;
    m.renderOrder = 3;
    fireGroup.add(m);
  }

  // Rising soft smoke plume directly above the flames
  const smokeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uTime: { value: 0 }, uSeed: { value: seed } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uSeed;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        float dx = (vUv.x - 0.5) * 2.0 - vUv.y * 0.25;
        float wisp = noise(vec2(dx * 2.4 + uSeed, vUv.y * 3.0 - uTime * 0.9)) * 0.65
                   + noise(vec2(dx * 5.0, vUv.y * 5.5 - uTime * 1.4)) * 0.35;
        float rad = 1.0 - smoothstep(0.25, 0.98, abs(dx) / (0.45 + vUv.y * 0.65));
        float fade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.35, vUv.y);
        float alpha = smoothstep(0.36, 0.82, wisp) * rad * fade * 0.28;
        vec3 col = mix(vec3(0.45, 0.34, 0.28), vec3(0.22, 0.24, 0.29), vUv.y);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
  smokeMaterials.push(smokeMat);

  const smokeGeo = new THREE.PlaneGeometry(2.1 * scale, 4.4 * scale);
  smokeGeo.translate(0, 2.8 * scale, 0);
  for (let i = 0; i < 2; i++) {
    const sm = new THREE.Mesh(smokeGeo, smokeMat);
    sm.rotation.y = (i * Math.PI) / 2 + 0.4;
    sm.renderOrder = 2;
    fireGroup.add(sm);
  }

  const light = new VirtualPointLight(0xff8e36, 5.5 * scale, 22 * scale, 1.6);
  light.position.set(0, 1.4 * scale, 0);
  fireGroup.add(light);

  disposables.push(flameGeo, flameMat, smokeGeo, smokeMat);
  return { group: fireGroup, light };
}

/** Helper for an ornate iron pedestal brazier with live 3D fire */
function createIronBrazier(
  metalMat: THREE.Material,
  scale: number,
  seed: number,
  fireMaterials: THREE.ShaderMaterial[],
  smokeMaterials: THREE.ShaderMaterial[],
  disposables: { dispose: () => void }[]
): { group: THREE.Group; light: VirtualPointLight } {
  const g = new THREE.Group();

  // Sculpted Lathe iron bowl & fluted stand
  const pts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.55, 0.0),
    new THREE.Vector2(0.45, 0.16),
    new THREE.Vector2(0.22, 0.34),
    new THREE.Vector2(0.16, 1.05),
    new THREE.Vector2(0.34, 1.24),
    new THREE.Vector2(0.76, 1.56),
    new THREE.Vector2(0.84, 1.72),
    new THREE.Vector2(0.68, 1.72),
    new THREE.Vector2(0.56, 1.48),
    new THREE.Vector2(0.0, 1.42),
  ];
  const standGeo = new THREE.LatheGeometry(pts, 24);
  const stand = new THREE.Mesh(standGeo, metalMat);
  stand.castShadow = true;
  stand.receiveShadow = true;
  g.add(stand);

  // Glowing coal bed
  const coalGeo = new THREE.SphereGeometry(0.56, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const coalMat = new THREE.MeshStandardMaterial({
    color: 0x3b1206,
    emissive: 0xff5410,
    emissiveIntensity: 2.2,
    roughness: 0.9,
  });
  const coals = new THREE.Mesh(coalGeo, coalMat);
  coals.position.y = 1.42;
  coals.scale.y = 0.42;
  g.add(coals);

  const fire = create3DBurningFire(0.68, seed, fireMaterials, smokeMaterials, disposables);
  fire.group.position.y = 1.48;
  g.add(fire.group);

  g.scale.setScalar(scale);
  disposables.push(standGeo, coalGeo, coalMat);
  return { group: g, light: fire.light };
}

export function createFantasyLandmarks(
  pbr: FantasyPbrLibrary,
  initialFinish: FinishConfig
): FantasyLandmarksRig {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const landmarks: LandmarkRecord[] = [];
  const hitProxies: THREE.Object3D[] = [];
  const fireMaterials: THREE.ShaderMaterial[] = [];
  const smokeMaterials: THREE.ShaderMaterial[] = [];

  // Shared high-craft PBR materials using real photorealistic albedo + Sobel normal + roughness maps!
  const stoneMat = new THREE.MeshStandardMaterial({
    map: pbr.stone.albedo,
    normalMap: pbr.stone.normal,
    normalScale: new THREE.Vector2(1.5, 1.5),
    roughnessMap: pbr.stone.roughness,
    roughness: 0.85,
    metalness: 0.06,
  });
  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: 0x62666e,
    map: pbr.stone.albedo,
    normalMap: pbr.stone.normal,
    normalScale: new THREE.Vector2(1.6, 1.6),
    roughnessMap: pbr.stone.roughness,
    roughness: 0.78,
    metalness: 0.14,
  });
  const forgedIronMat = new THREE.MeshPhysicalMaterial({
    map: pbr.metal.albedo,
    normalMap: pbr.metal.normal,
    normalScale: new THREE.Vector2(1.3, 1.3),
    roughnessMap: pbr.metal.roughness,
    color: 0x9aa2ab,
    metalness: 0.92,
    roughness: 0.34,
    clearcoat: 0.25,
  });
  const brushedGoldMat = new THREE.MeshPhysicalMaterial({
    map: pbr.metal.albedo,
    normalMap: pbr.metal.normal,
    normalScale: new THREE.Vector2(0.8, 0.8),
    color: 0xd9a84e,
    metalness: 0.94,
    roughness: 0.22,
    clearcoat: 0.55,
  });
  const barkMat = new THREE.MeshStandardMaterial({
    map: pbr.bark.albedo,
    normalMap: pbr.bark.normal,
    normalScale: new THREE.Vector2(1.65, 1.65),
    roughnessMap: pbr.bark.roughness,
    roughness: 0.92,
    metalness: 0.02,
  });
  const crimsonClothMat = new THREE.MeshPhysicalMaterial({
    color: 0x641e27,
    roughness: 0.84,
    metalness: 0.05,
    sheen: 0.75,
    sheenColor: new THREE.Color(0xc46b4c),
    sheenRoughness: 0.65,
    side: THREE.DoubleSide,
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x452b1b,
    roughness: 0.82,
    metalness: 0.05,
  });

  disposables.push(
    stoneMat,
    darkStoneMat,
    forgedIronMat,
    brushedGoldMat,
    barkMat,
    crimsonClothMat,
    leatherMat
  );

  // Helper to attach hit collider + ground rune halo to every landmark
  const registerLandmark = (
    id: NodeChapterId,
    lmGroup: THREE.Group,
    pos: THREE.Vector3,
    labelHeight: number,
    hitRadius: number,
    hitHeight: number,
    accentHex: number,
    accentLight: VirtualPointLight,
    baseLightIntensity: number,
    auraY = 0.08,
    auraRadiusScale = 1.85
  ) => {
    lmGroup.position.copy(pos);
    group.add(lmGroup);

    const auraGeo = new THREE.PlaneGeometry(hitRadius * auraRadiusScale, hitRadius * auraRadiusScale);
    auraGeo.rotateX(-Math.PI / 2);
    const auraMat = new THREE.MeshBasicMaterial({
      map: pbr.runeCircle,
      color: accentHex,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    auraMesh.position.y = auraY;
    lmGroup.add(auraMesh);

    const hitGeo = new THREE.CylinderGeometry(hitRadius, hitRadius, hitHeight, 12);
    hitGeo.translate(0, hitHeight * 0.5, 0);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitProxy = new THREE.Mesh(hitGeo, hitMat);
    hitProxy.userData.nodeId = id;
    hitProxy.layers.set(1);
    lmGroup.add(hitProxy);
    hitProxies.push(hitProxy);

    disposables.push(auraGeo, auraMat, hitGeo, hitMat);

    landmarks.push({
      id,
      group: lmGroup,
      anchorWorld: pos.clone(),
      labelWorld: pos.clone().add(new THREE.Vector3(0, labelHeight, 0)),
      hitProxy,
      auraMesh,
      auraMat,
      accentLight,
      baseLightIntensity,
      baseAccentColor: new THREE.Color(accentHex),
    });
  };

  // =========================================================================
  // 01. CAMPEMENT DE LA RIVIÈRE ('me' / Profil)
  //     Commander's Pavilion Tent (Woven Canvas, Tied-Back Drapes, Guy-Ropes,
  //     Ornate Persian Rug, Campaign Map Desk, Books, Candle, Bedroll, Chest &
  //     Caged Iron Lantern) + Campfire with Cauldron Tripod & Greatsword in Stone
  // =========================================================================
  const campPos = new THREE.Vector3(-7.8, groundHeightAt(-7.8, -6), -6);
  const campGroup = new THREE.Group();

  const tentGroup = new THREE.Group();
  tentGroup.position.set(-1.55, 0, -1.15);
  tentGroup.rotation.y = 0.72; // Wide open draped doorway faces directly toward camera & campfire
  campGroup.add(tentGroup);

  const tentCanvasMat = new THREE.MeshPhysicalMaterial({
    map: pbr.tentCanvas,
    roughness: 0.88,
    metalness: 0.02,
    sheen: 0.55,
    sheenColor: new THREE.Color(0xc88d64),
    sheenRoughness: 0.75,
    side: THREE.DoubleSide,
  });
  const oakPlankMat = new THREE.MeshStandardMaterial({
    color: 0x6b4a2e,
    map: pbr.bark.albedo,
    normalMap: pbr.bark.normal,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.84,
    metalness: 0.04,
  });
  const hempRopeMat = new THREE.MeshStandardMaterial({
    color: 0xb79b6c,
    roughness: 0.94,
    metalness: 0.0,
  });
  const rugMat = new THREE.MeshStandardMaterial({
    map: pbr.campRug,
    roughness: 0.95,
    metalness: 0.02,
  });
  const mapMat = new THREE.MeshStandardMaterial({
    map: pbr.tacticalMap,
    roughness: 0.86,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const woolBlanketMat = new THREE.MeshStandardMaterial({
    color: 0x6e2026,
    roughness: 0.94,
    metalness: 0.02,
  });
  const linenMattressMat = new THREE.MeshStandardMaterial({
    color: 0xd4c3a3,
    roughness: 0.92,
    metalness: 0.0,
  });
  const campGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffd584,
    emissive: 0xff9228,
    emissiveIntensity: 3.4,
    roughness: 0.2,
  });

  // 1. Grounded Weathered Timber Floor Deck + Plush Ornate Woven Persian Rug
  const deckGeo = new THREE.CylinderGeometry(2.68, 2.78, 0.09, 24);
  const deckMesh = new THREE.Mesh(deckGeo, oakPlankMat);
  deckMesh.position.y = 0.035;
  deckMesh.receiveShadow = true;
  tentGroup.add(deckMesh);

  const rugGeo = new THREE.BoxGeometry(3.35, 0.035, 3.65);
  const rugMesh = new THREE.Mesh(rugGeo, rugMat);
  rugMesh.position.set(0, 0.095, 0.22);
  rugMesh.receiveShadow = true;
  tentGroup.add(rugMesh);

  // 2. Sculpted 12-Panel Peaked Pavilion Roof (naturally tensioned concave fabric dip)
  const tentSegs = 24;
  const roofProfile = [
    new THREE.Vector2(0.06, 4.78),
    new THREE.Vector2(0.45, 4.18),
    new THREE.Vector2(1.18, 3.46),
    new THREE.Vector2(2.08, 2.84),
    new THREE.Vector2(2.92, 2.38),
    new THREE.Vector2(2.96, 2.12), // Scalloped overhanging eave valance (stays around outside!)
  ];
  const roofGeo = new THREE.LatheGeometry(roofProfile, tentSegs);
  const roofPos = roofGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < roofPos.count; i++) {
    const rx = roofPos.getX(i);
    const ry = roofPos.getY(i);
    const rz = roofPos.getZ(i);
    const r = Math.hypot(rx, rz);
    if (r > 0.25 && ry > 2.2) {
      const ang = Math.atan2(rz, rx);
      // Natural scalloped sag between the 12 radial pavilion ribs
      const ribSag = Math.abs(Math.sin(ang * 6)) * 0.09 * Math.min(1, r / 2.6);
      roofPos.setY(i, ry - ribSag);
    }
    if (ry <= 2.16) {
      const ang = Math.atan2(rz, rx);
      const scallop = Math.sin(ang * 12) * 0.075;
      roofPos.setY(i, ry + scallop);
    }
  }
  roofGeo.computeVertexNormals();
  const roofMesh = new THREE.Mesh(roofGeo, tentCanvasMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  tentGroup.add(roofMesh);

  // Wrap-around Draped Canvas Pavilion Walls leaving a wide inviting entrance facing +Z
  const openHalfAngle = 0.62; // ~71° open front doorway facing +Z
  const wallGeo = new THREE.CylinderGeometry(
    2.64,
    2.74,
    2.42,
    28,
    4,
    true,
    openHalfAngle,
    Math.PI * 2 - openHalfAngle * 2
  );
  // Subtle natural cloth drapery ripple folds along vertical walls
  const wPos = wallGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < wPos.count; i++) {
    const wx = wPos.getX(i);
    const wy = wPos.getY(i);
    const wz = wPos.getZ(i);
    const ang = Math.atan2(wx, wz);
    const fold = Math.sin(ang * 14) * 0.045 * (1 - (wy + 1.21) / 3.0);
    const len = Math.hypot(wx, wz) || 1;
    wPos.setX(i, wx + (wx / len) * fold);
    wPos.setZ(i, wz + (wz / len) * fold);
  }
  wallGeo.computeVertexNormals();
  const wallMesh = new THREE.Mesh(wallGeo, tentCanvasMat);
  wallMesh.position.y = 1.21;
  wallMesh.castShadow = true;
  wallMesh.receiveShadow = true;
  tentGroup.add(wallMesh);

  // Two Tied-Back Folded Canvas Entrance Curtains cinched with braided gold cords!
  const tieBackProfile = [
    new THREE.Vector2(0.16, 0.0),
    new THREE.Vector2(0.32, 0.35),
    new THREE.Vector2(0.24, 0.78),
    new THREE.Vector2(0.13, 1.15), // Cinched waist
    new THREE.Vector2(0.26, 1.65),
    new THREE.Vector2(0.34, 2.34),
  ];
  const tieBackGeo = new THREE.LatheGeometry(tieBackProfile, 12);
  const cordRingGeo = new THREE.TorusGeometry(0.155, 0.028, 8, 18);
  cordRingGeo.rotateX(Math.PI / 2);
  for (const side of [-1, 1]) {
    const flapAngle = side * (openHalfAngle - 0.05);
    const fx = Math.sin(flapAngle) * 2.58;
    const fz = Math.cos(flapAngle) * 2.58;

    const drape = new THREE.Mesh(tieBackGeo, crimsonClothMat);
    drape.position.set(fx, 0.04, fz);
    drape.scale.set(0.85, 1, 0.55);
    drape.rotation.y = flapAngle;
    drape.castShadow = true;
    tentGroup.add(drape);

    const cord = new THREE.Mesh(cordRingGeo, brushedGoldMat);
    cord.position.set(fx, 1.18, fz);
    tentGroup.add(cord);
  }

  // 3. Timber Pavilion Structure: Offset Central Mast, Brass Finial, Fluttering Pennant,
  //    Perimeter Wooden Poles & Taut Hemp Guy-Ropes with Ground Stakes!
  const mastGeo = new THREE.CylinderGeometry(0.068, 0.088, 4.82, 12);
  const mastMesh = new THREE.Mesh(mastGeo, barkMat);
  // Offset slightly behind center so it NEVER blocks the open sightline onto the rug & desk
  mastMesh.position.set(0, 2.41, -0.45);
  mastMesh.castShadow = true;
  tentGroup.add(mastMesh);

  const finialGeo = new THREE.ConeGeometry(0.11, 0.52, 14);
  const finial = new THREE.Mesh(finialGeo, brushedGoldMat);
  finial.position.set(0, 5.02, 0);
  tentGroup.add(finial);

  // Fluttering Crimson & Gold Commander's Pennant Flag atop the tent spire
  const pennantGeo = new THREE.PlaneGeometry(1.15, 0.34, 8, 2);
  pennantGeo.translate(0.575, 0, 0);
  const penPos = pennantGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < penPos.count; i++) {
    const px = penPos.getX(i);
    const py = penPos.getY(i);
    // Taper to a crisp swallowtail/triangular tip
    const taper = 1 - (px / 1.15) * 0.85;
    penPos.setY(i, py * taper);
  }
  pennantGeo.computeVertexNormals();
  const pennantMesh = new THREE.Mesh(pennantGeo, crimsonClothMat);
  pennantMesh.position.set(0, 4.92, 0);
  pennantMesh.rotation.y = -0.35;
  tentGroup.add(pennantMesh);

  // Perimeter wooden side poles + taut guy-ropes pegged into angled wooden stakes
  const sidePoleGeo = new THREE.CylinderGeometry(0.042, 0.052, 2.42, 8);
  const stakeGeo = new THREE.CylinderGeometry(0.025, 0.015, 0.36, 6);
  const ropeLen = 2.68;
  const ropeGeo = new THREE.CylinderGeometry(0.011, 0.011, ropeLen, 5);
  for (let p = 0; p < 10; p++) {
    const ang = openHalfAngle + (p / 9) * (Math.PI * 2 - openHalfAngle * 2);
    const px = Math.sin(ang) * 2.66;
    const pz = Math.cos(ang) * 2.66;
    const sp = new THREE.Mesh(sidePoleGeo, barkMat);
    sp.position.set(px, 1.21, pz);
    sp.castShadow = true;
    tentGroup.add(sp);

    // Every other pole gets a taut hemp guy-rope & stake anchored out in the clearing
    if (p % 2 === 0 || p === 9) {
      const gx = Math.sin(ang) * 4.05;
      const gz = Math.cos(ang) * 4.05;
      const stake = new THREE.Mesh(stakeGeo, barkMat);
      stake.position.set(gx, 0.14, gz);
      stake.rotation.z = -Math.sin(ang) * 0.35;
      stake.rotation.x = Math.cos(ang) * 0.35;
      tentGroup.add(stake);

      const rope = new THREE.Mesh(ropeGeo, hempRopeMat);
      rope.position.set((px + gx) * 0.5, 1.24, (pz + gz) * 0.5);
      rope.lookAt(gx, 0.14, gz);
      rope.rotateX(Math.PI / 2);
      tentGroup.add(rope);
    }
  }

  // 4. COZY INTERIOR FURNISHINGS ON THE PERSIAN RUG!
  // (a) Carved Oak Campaign Architecture Desk (left-center) + Tactical Map + Books + Candle
  const deskGroup = new THREE.Group();
  deskGroup.position.set(-0.98, 0.11, -0.18);
  deskGroup.rotation.y = 0.48;
  tentGroup.add(deskGroup);

  const tableTopGeo = new THREE.BoxGeometry(1.38, 0.08, 0.78);
  const tableTop = new THREE.Mesh(tableTopGeo, oakPlankMat);
  tableTop.position.y = 0.78;
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  deskGroup.add(tableTop);

  const legGeo = new THREE.BoxGeometry(0.08, 0.78, 0.08);
  for (const lx of [-0.56, 0.56]) {
    for (const lz of [-0.28, 0.28]) {
      const leg = new THREE.Mesh(legGeo, oakPlankMat);
      leg.position.set(lx, 0.39, lz);
      leg.castShadow = true;
      deskGroup.add(leg);
    }
  }
  const stretcherGeo = new THREE.BoxGeometry(1.16, 0.06, 0.07);
  const stretcher = new THREE.Mesh(stretcherGeo, oakPlankMat);
  stretcher.position.set(0, 0.22, 0);
  deskGroup.add(stretcher);

  // Unrolled Illuminated Tactical Valley Map on the desk with curled scroll rollers
  const mapPlaneGeo = new THREE.PlaneGeometry(0.76, 0.54);
  mapPlaneGeo.rotateX(-Math.PI / 2);
  const mapMesh = new THREE.Mesh(mapPlaneGeo, mapMat);
  mapMesh.position.set(-0.08, 0.828, 0.02);
  mapMesh.rotation.y = 0.08;
  deskGroup.add(mapMesh);

  const scrollEndGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.55, 8);
  scrollEndGeo.rotateX(Math.PI / 2);
  for (const sx of [-0.46, 0.30]) {
    const se = new THREE.Mesh(scrollEndGeo, linenMattressMat);
    se.position.set(sx, 0.84, 0.02);
    deskGroup.add(se);
  }

  // Stack of 3 Leather-Bound Grimoires / Architecture Codices
  const bookGeo = new THREE.BoxGeometry(0.28, 0.06, 0.21);
  const bookColors = [0x4c1a1e, 0x1e3828, 0x1d2b44];
  bookColors.forEach((hex, idx) => {
    const bMat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.78, metalness: 0.08 });
    const bk = new THREE.Mesh(bookGeo, bMat);
    bk.position.set(0.45, 0.85 + idx * 0.062, -0.14);
    bk.rotation.y = (idx - 1) * 0.18;
    bk.castShadow = true;
    deskGroup.add(bk);
    disposables.push(bMat);
  });

  // Glowing Beeswax Candle in a Brushed-Gold Holder on the desk
  const holderGeo = new THREE.CylinderGeometry(0.065, 0.08, 0.03, 12);
  const holderMesh = new THREE.Mesh(holderGeo, brushedGoldMat);
  holderMesh.position.set(0.46, 0.835, 0.20);
  deskGroup.add(holderMesh);

  const waxGeo = new THREE.CylinderGeometry(0.026, 0.03, 0.16, 10);
  const waxMesh = new THREE.Mesh(waxGeo, linenMattressMat);
  waxMesh.position.set(0.46, 0.92, 0.20);
  deskGroup.add(waxMesh);

  const flameTipGeo = new THREE.ConeGeometry(0.022, 0.07, 8);
  const flameTip = new THREE.Mesh(flameTipGeo, campGlowMat);
  flameTip.position.set(0.46, 1.03, 0.20);
  deskGroup.add(flameTip);

  // Small wooden camp stool tucked in front of the desk
  const stoolSeatGeo = new THREE.CylinderGeometry(0.24, 0.22, 0.06, 14);
  const stoolSeat = new THREE.Mesh(stoolSeatGeo, oakPlankMat);
  stoolSeat.position.set(0.02, 0.46, 0.62);
  stoolSeat.castShadow = true;
  deskGroup.add(stoolSeat);
  const stoolLegGeo = new THREE.CylinderGeometry(0.026, 0.022, 0.46, 6);
  for (let sl = 0; sl < 3; sl++) {
    const sa = (sl / 3) * Math.PI * 2 + 0.3;
    const leg = new THREE.Mesh(stoolLegGeo, oakPlankMat);
    leg.position.set(0.02 + Math.cos(sa) * 0.14, 0.23, 0.62 + Math.sin(sa) * 0.14);
    leg.rotation.z = -Math.cos(sa) * 0.15;
    leg.rotation.x = Math.sin(sa) * 0.15;
    deskGroup.add(leg);
  }

  // (b) Cozy Adventurer's Sleeping Cot, Quilt, Blanket & Leather Pillow (right-rear)
  const bedGroup = new THREE.Group();
  bedGroup.position.set(0.96, 0.11, -0.58);
  bedGroup.rotation.y = -0.32;
  tentGroup.add(bedGroup);

  const cotFrameGeo = new THREE.BoxGeometry(1.02, 0.22, 1.88);
  const cotFrame = new THREE.Mesh(cotFrameGeo, oakPlankMat);
  cotFrame.position.y = 0.13;
  cotFrame.castShadow = true;
  cotFrame.receiveShadow = true;
  bedGroup.add(cotFrame);

  const mattressGeo = new THREE.BoxGeometry(0.94, 0.16, 1.78);
  const mattress = new THREE.Mesh(mattressGeo, linenMattressMat);
  mattress.position.y = 0.28;
  mattress.receiveShadow = true;
  bedGroup.add(mattress);

  const blanketGeo = new THREE.BoxGeometry(0.98, 0.11, 1.18);
  const blanket = new THREE.Mesh(blanketGeo, woolBlanketMat);
  blanket.position.set(0, 0.34, 0.26);
  blanket.castShadow = true;
  bedGroup.add(blanket);

  const pillowGeo = new THREE.BoxGeometry(0.68, 0.14, 0.34);
  const pillow = new THREE.Mesh(pillowGeo, leatherMat);
  pillow.position.set(0, 0.40, -0.64);
  pillow.rotation.x = 0.14;
  bedGroup.add(pillow);

  // (c) Iron-Bound Oak Expedition Chest (back-center)
  const chestGroup = new THREE.Group();
  chestGroup.position.set(-0.22, 0.11, -1.58);
  chestGroup.rotation.y = 0.12;
  tentGroup.add(chestGroup);

  const chestBoxGeo = new THREE.BoxGeometry(0.96, 0.48, 0.56);
  const chestBox = new THREE.Mesh(chestBoxGeo, oakPlankMat);
  chestBox.position.y = 0.24;
  chestBox.castShadow = true;
  chestBox.receiveShadow = true;
  chestGroup.add(chestBox);

  const chestLidGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.96, 12, 1, false, 0, Math.PI);
  chestLidGeo.rotateZ(Math.PI / 2);
  const chestLid = new THREE.Mesh(chestLidGeo, oakPlankMat);
  chestLid.position.y = 0.48;
  chestLid.castShadow = true;
  chestGroup.add(chestLid);

  const strapGeo = new THREE.BoxGeometry(0.065, 0.50, 0.59);
  for (const sx of [-0.34, 0.34]) {
    const strap = new THREE.Mesh(strapGeo, forgedIronMat);
    strap.position.set(sx, 0.25, 0);
    chestGroup.add(strap);
  }
  const claspGeo = new THREE.BoxGeometry(0.11, 0.14, 0.06);
  const clasp = new THREE.Mesh(claspGeo, brushedGoldMat);
  clasp.position.set(0, 0.42, 0.29);
  chestGroup.add(clasp);

  // (d) Real Suspended Hexagonal Wrought-Iron Camp Lantern (NO floating white ball!)
  const hangLantern = new THREE.Group();
  hangLantern.position.set(0.0, 2.08, 0.85);
  const chainGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.92, 6);
  const chain = new THREE.Mesh(chainGeo, forgedIronMat);
  chain.position.y = 0.62;
  hangLantern.add(chain);
  const lCapGeo = new THREE.ConeGeometry(0.21, 0.18, 6);
  const lCap = new THREE.Mesh(lCapGeo, forgedIronMat);
  lCap.position.y = 0.15;
  hangLantern.add(lCap);
  const lGlassGeo = new THREE.CylinderGeometry(0.135, 0.105, 0.26, 6);
  const lGlass = new THREE.Mesh(lGlassGeo, campGlowMat);
  lGlass.position.y = -0.02;
  hangLantern.add(lGlass);
  const lPanGeo = new THREE.CylinderGeometry(0.13, 0.08, 0.07, 6);
  const lPan = new THREE.Mesh(lPanGeo, forgedIronMat);
  lPan.position.y = -0.18;
  hangLantern.add(lPan);
  const lRibGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.29, 5);
  for (let r = 0; r < 6; r++) {
    const ra = (r / 6) * Math.PI * 2;
    const rib = new THREE.Mesh(lRibGeo, forgedIronMat);
    rib.position.set(Math.cos(ra) * 0.13, -0.02, Math.sin(ra) * 0.13);
    hangLantern.add(rib);
  }
  tentGroup.add(hangLantern);

  // Warm cozy interior lantern illumination bathing the Persian rug, map desk & bedroll
  const tentInteriorLight = new VirtualPointLight(0xffa042, 5.2, 11.5, 1.5);
  tentInteriorLight.position.set(0, 1.85, 0.45);
  tentGroup.add(tentInteriorLight);

  // 5. Blazing 3D Campfire Clearing (placed cleanly beside the tent entrance — zero clipping!)
  const fireX = 2.05;
  const fireZ = 1.68;
  const stoneRingGeo = new THREE.DodecahedronGeometry(0.30, 1);
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2;
    const st = new THREE.Mesh(stoneRingGeo, stoneMat);
    st.position.set(fireX + Math.cos(a) * 1.02, 0.14, fireZ + Math.sin(a) * 1.02);
    st.scale.set(1.12, 0.65, 0.94);
    st.rotation.set(i * 0.5, a, i * 0.3);
    st.castShadow = true;
    st.receiveShadow = true;
    campGroup.add(st);
  }

  const logGeo = new THREE.CylinderGeometry(0.10, 0.12, 1.48, 10);
  for (let i = 0; i < 4; i++) {
    const lg = new THREE.Mesh(logGeo, barkMat);
    const a = (i / 4) * Math.PI + 0.3;
    lg.position.set(fireX + Math.cos(a) * 0.14, 0.22, fireZ + Math.sin(a) * 0.14);
    lg.rotation.set(Math.PI / 2 - 0.32, a, 0.22);
    campGroup.add(lg);
  }

  // Glowing ember bed nestled under the crossed campfire logs
  const campCoalGeo = new THREE.SphereGeometry(0.54, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const campCoalMat = new THREE.MeshStandardMaterial({
    color: 0x3b1206,
    emissive: 0xff4c0c,
    emissiveIntensity: 2.0,
    roughness: 0.92,
  });
  const campCoals = new THREE.Mesh(campCoalGeo, campCoalMat);
  campCoals.position.set(fireX, 0.08, fireZ);
  campCoals.scale.y = 0.36;
  campGroup.add(campCoals);

  // Wooden Cooking Tripod (poles crossing cleanly at apex y = 2.36) + Suspended Cast-Iron Cauldron
  const tripodBaseR = 0.92;
  const apexY = 2.36;
  const upAxis = new THREE.Vector3(0, 1, 0);
  const sampleBase = new THREE.Vector3(tripodBaseR, 0.0, 0);
  const sampleTip = new THREE.Vector3(-0.08, apexY + 0.20, 0);
  const tripodPoleLen = sampleBase.distanceTo(sampleTip);
  const tripodPoleGeo = new THREE.CylinderGeometry(0.030, 0.044, tripodPoleLen, 8);
  for (let tp = 0; tp < 3; tp++) {
    const ta = (tp / 3) * Math.PI * 2 + 0.4;
    const basePt = new THREE.Vector3(fireX + Math.cos(ta) * tripodBaseR, 0.0, fireZ + Math.sin(ta) * tripodBaseR);
    const tipPt = new THREE.Vector3(fireX - Math.cos(ta) * 0.08, apexY + 0.20, fireZ - Math.sin(ta) * 0.08);
    const dir = new THREE.Vector3().subVectors(tipPt, basePt).normalize();
    const pole = new THREE.Mesh(tripodPoleGeo, barkMat);
    pole.position.addVectors(basePt, tipPt).multiplyScalar(0.5);
    pole.quaternion.setFromUnitVectors(upAxis, dir);
    pole.castShadow = true;
    campGroup.add(pole);
  }
  const tripodLashGeo = new THREE.TorusGeometry(0.075, 0.022, 8, 16);
  tripodLashGeo.rotateX(Math.PI / 2);
  const tripodLash = new THREE.Mesh(tripodLashGeo, forgedIronMat);
  tripodLash.position.set(fireX, apexY, fireZ);
  campGroup.add(tripodLash);

  // Chain from tripod apex (y = 2.36) down to cauldron bail handle (y = 1.84)
  const potChainGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.54, 6);
  const potChain = new THREE.Mesh(potChainGeo, forgedIronMat);
  potChain.position.set(fireX, 2.10, fireZ);
  campGroup.add(potChain);

  // Cast-iron cauldron suspended cleanly above the flames (bottom at y = 1.02m, lip at y = 1.54m)
  const cauldronGeo = new THREE.SphereGeometry(0.34, 20, 14, 0, Math.PI * 2, 1.02, Math.PI - 1.02);
  const cauldron = new THREE.Mesh(cauldronGeo, forgedIronMat);
  cauldron.position.set(fireX, 1.36, fireZ);
  cauldron.castShadow = true;
  campGroup.add(cauldron);

  const cauldronRimGeo = new THREE.TorusGeometry(0.292, 0.030, 8, 24);
  cauldronRimGeo.rotateX(Math.PI / 2);
  const cauldronRim = new THREE.Mesh(cauldronRimGeo, forgedIronMat);
  cauldronRim.position.set(fireX, 1.54, fireZ);
  campGroup.add(cauldronRim);

  const cauldronHandleGeo = new THREE.TorusGeometry(0.30, 0.014, 8, 20, Math.PI);
  const cauldronHandle = new THREE.Mesh(cauldronHandleGeo, forgedIronMat);
  cauldronHandle.position.set(fireX, 1.54, fireZ);
  cauldronHandle.rotation.y = 0.45;
  campGroup.add(cauldronHandle);

  const stewGeo = new THREE.CircleGeometry(0.275, 18);
  stewGeo.rotateX(-Math.PI / 2);
  const stewMat = new THREE.MeshStandardMaterial({
    color: 0x3a2012,
    roughness: 0.25,
    metalness: 0.08,
  });
  const stew = new THREE.Mesh(stewGeo, stewMat);
  stew.position.set(fireX, 1.49, fireZ);
  campGroup.add(stew);

  // Two Weathered Split-Log Camp Benches inviting guests around the campfire
  const benchLogGeo = new THREE.CylinderGeometry(0.22, 0.24, 1.85, 12);
  benchLogGeo.rotateZ(Math.PI / 2);
  const bench1 = new THREE.Mesh(benchLogGeo, barkMat);
  bench1.position.set(0.62, 0.22, 3.05);
  bench1.rotation.y = 0.58;
  bench1.castShadow = true;
  bench1.receiveShadow = true;
  const bench2 = new THREE.Mesh(benchLogGeo, barkMat);
  bench2.position.set(3.45, 0.22, 2.35);
  bench2.rotation.y = -0.85;
  bench2.castShadow = true;
  bench2.receiveShadow = true;
  campGroup.add(bench1, bench2);

  // Compact low hearth flames (plane top at y = 0.98m, visible tips ~0.86m) strictly below cauldron bottom (y = 1.02m)
  const campFire = create3DBurningFire(0.40, 1.2, fireMaterials, smokeMaterials, disposables);
  campFire.group.position.set(fireX, 0.12, fireZ);
  campFire.light.intensity = 6.2;
  campFire.light.distance = 22;
  campGroup.add(campFire.group);
  disposables.push(
    campCoalGeo,
    campCoalMat,
    tripodLashGeo,
    cauldronRimGeo,
    cauldronHandleGeo,
    stewGeo,
    stewMat
  );

  // 6. Heroic Forged Greatsword planted into a smooth mossy riverbank boulder
  const swordRockGeo = new THREE.IcosahedronGeometry(0.92, 2);
  applyWorldBoxUVs(swordRockGeo, 5.2);
  const swordRock = new THREE.Mesh(swordRockGeo, stoneMat);
  swordRock.position.set(3.15, 0.34, -0.78);
  swordRock.scale.set(1.18, 0.70, 1.05);
  swordRock.castShadow = true;
  swordRock.receiveShadow = true;
  campGroup.add(swordRock);

  const swordGroup = new THREE.Group();
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0, 0);
  bladeShape.lineTo(0.11, 0.15);
  bladeShape.lineTo(0.08, 1.95);
  bladeShape.lineTo(0, 2.25);
  bladeShape.lineTo(-0.08, 1.95);
  bladeShape.lineTo(-0.11, 0.15);
  bladeShape.closePath();
  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
    depth: 0.035,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.015,
    bevelSegments: 3,
  });
  bladeGeo.center();
  const bladeMesh = new THREE.Mesh(bladeGeo, forgedIronMat);
  bladeMesh.position.y = 1.05;
  bladeMesh.castShadow = true;
  swordGroup.add(bladeMesh);

  const guardGeo = new THREE.BoxGeometry(0.76, 0.09, 0.12);
  const guardMesh = new THREE.Mesh(guardGeo, brushedGoldMat);
  guardMesh.position.y = 2.18;
  swordGroup.add(guardMesh);

  const gripGeo = new THREE.CylinderGeometry(0.048, 0.056, 0.56, 12);
  const gripMesh = new THREE.Mesh(gripGeo, leatherMat);
  gripMesh.position.y = 2.48;
  swordGroup.add(gripMesh);

  const pommelGeo = new THREE.OctahedronGeometry(0.11, 1);
  const pommelMesh = new THREE.Mesh(pommelGeo, brushedGoldMat);
  pommelMesh.position.y = 2.82;
  swordGroup.add(pommelMesh);

  swordGroup.position.set(3.15, 0.44, -0.78);
  swordGroup.rotation.set(0.08, -0.55, -0.14);
  campGroup.add(swordGroup);

  disposables.push(
    tentCanvasMat,
    oakPlankMat,
    hempRopeMat,
    rugMat,
    mapMat,
    woolBlanketMat,
    linenMattressMat,
    campGlowMat,
    deckGeo,
    rugGeo,
    roofGeo,
    wallGeo,
    tieBackGeo,
    cordRingGeo,
    mastGeo,
    finialGeo,
    pennantGeo,
    sidePoleGeo,
    stakeGeo,
    ropeGeo,
    tableTopGeo,
    legGeo,
    stretcherGeo,
    mapPlaneGeo,
    scrollEndGeo,
    bookGeo,
    holderGeo,
    waxGeo,
    flameTipGeo,
    stoolSeatGeo,
    stoolLegGeo,
    cotFrameGeo,
    mattressGeo,
    blanketGeo,
    pillowGeo,
    chestBoxGeo,
    chestLidGeo,
    strapGeo,
    claspGeo,
    chainGeo,
    lCapGeo,
    lGlassGeo,
    lPanGeo,
    lRibGeo,
    stoneRingGeo,
    logGeo,
    tripodPoleGeo,
    potChainGeo,
    cauldronGeo,
    benchLogGeo,
    swordRockGeo,
    bladeGeo,
    guardGeo,
    gripGeo,
    pommelGeo
  );

  registerLandmark('me', campGroup, campPos, 5.8, 4.8, 5.2, 0xffa642, campFire.light, 6.2);

  // =========================================================================
  // 02. PORTAIL RUNIQUE ANCIEN ('experiences' / Expériences)
  //     Sculpted Multi-Order Ancient Stone Archway + Carved Keystone & Rune Crystals +
  //     100% Seamless Cartesian Spiral Astral Vortex (ZERO atan seam!) +
  //     Orbiting Floating Runic Stone Shards + Flanking Carved Obelisk Pillars
  // =========================================================================
  const portalPos = new THREE.Vector3(11.4, groundHeightAt(11.4, -28), -28);
  const portalGroup = new THREE.Group();
  portalGroup.rotation.y = -0.62;

  // Stepped circular cut-stone sanctuary dais with world-scale masonry UVs
  const dais1Geo = new THREE.CylinderGeometry(4.1, 4.45, 0.44, 32);
  applyWorldBoxUVs(dais1Geo, 5.8);
  const dais2Geo = new THREE.CylinderGeometry(3.35, 3.65, 0.36, 32);
  applyWorldBoxUVs(dais2Geo, 5.4);
  const dais1 = new THREE.Mesh(dais1Geo, darkStoneMat);
  dais1.position.y = 0.22;
  dais1.castShadow = true;
  dais1.receiveShadow = true;
  const dais2 = new THREE.Mesh(dais2Geo, stoneMat);
  dais2.position.y = 0.60;
  dais2.castShadow = true;
  dais2.receiveShadow = true;
  portalGroup.add(dais1, dais2);

  // Carved stone entrance stairs leading up onto the circular portal dais
  const pStair1Geo = new THREE.BoxGeometry(2.9, 0.26, 0.72);
  applyWorldBoxUVs(pStair1Geo, 4.8);
  const pStair2Geo = new THREE.BoxGeometry(2.5, 0.26, 0.68);
  applyWorldBoxUVs(pStair2Geo, 4.8);
  const pStair1 = new THREE.Mesh(pStair1Geo, darkStoneMat);
  pStair1.position.set(0, 0.13, 4.35);
  pStair1.receiveShadow = true;
  const pStair2 = new THREE.Mesh(pStair2Geo, stoneMat);
  pStair2.position.set(0, 0.42, 3.72);
  pStair2.receiveShadow = true;
  portalGroup.add(pStair1, pStair2);

  // Outer Sculpted Pointed Gothic Archway + Recessed Dark Inner Archivolt Molding
  const archShape = new THREE.Shape();
  archShape.moveTo(-2.55, 0);
  archShape.lineTo(-2.55, 3.3);
  archShape.quadraticCurveTo(-2.42, 5.65, 0, 6.72);
  archShape.quadraticCurveTo(2.42, 5.65, 2.55, 3.3);
  archShape.lineTo(2.55, 0);
  archShape.lineTo(1.70, 0);
  archShape.lineTo(1.70, 3.18);
  archShape.quadraticCurveTo(1.62, 4.92, 0, 5.76);
  archShape.quadraticCurveTo(-1.62, 4.92, -1.70, 3.18);
  archShape.lineTo(-1.70, 0);
  archShape.closePath();

  const archGeo = new THREE.ExtrudeGeometry(archShape, {
    depth: 1.04,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.10,
    bevelSegments: 3,
    curveSegments: 28,
  });
  archGeo.translate(0, 0.76, -0.52);
  applyWorldBoxUVs(archGeo, 6.2);
  const archMesh = new THREE.Mesh(archGeo, stoneMat);
  archMesh.castShadow = true;
  archMesh.receiveShadow = true;
  portalGroup.add(archMesh);

  // Recessed inner dark-granite carved portal molding frame
  const innerArchShape = new THREE.Shape();
  innerArchShape.moveTo(-1.74, 0);
  innerArchShape.lineTo(-1.74, 3.18);
  innerArchShape.quadraticCurveTo(-1.65, 4.96, 0, 5.80);
  innerArchShape.quadraticCurveTo(1.65, 4.96, 1.74, 3.18);
  innerArchShape.lineTo(1.74, 0);
  innerArchShape.lineTo(1.42, 0);
  innerArchShape.lineTo(1.42, 3.06);
  innerArchShape.quadraticCurveTo(1.36, 4.65, 0, 5.42);
  innerArchShape.quadraticCurveTo(-1.36, 4.65, -1.42, 3.06);
  innerArchShape.lineTo(-1.42, 0);
  innerArchShape.closePath();

  const innerArchGeo = new THREE.ExtrudeGeometry(innerArchShape, {
    depth: 1.24,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2,
    curveSegments: 28,
  });
  innerArchGeo.translate(0, 0.76, -0.62);
  applyWorldBoxUVs(innerArchGeo, 5.4);
  const innerArchMesh = new THREE.Mesh(innerArchGeo, darkStoneMat);
  innerArchMesh.castShadow = true;
  innerArchMesh.receiveShadow = true;
  portalGroup.add(innerArchMesh);

  // Heavy carved stone pier plinth bases + proud central pointed Keystone
  const archPlinthGeo = new THREE.BoxGeometry(1.38, 0.82, 1.56);
  applyWorldBoxUVs(archPlinthGeo, 4.8);
  for (const side of [-1, 1]) {
    const pl = new THREE.Mesh(archPlinthGeo, darkStoneMat);
    pl.position.set(side * 2.12, 1.15, 0);
    pl.castShadow = true;
    pl.receiveShadow = true;
    portalGroup.add(pl);
  }
  const archKeystoneGeo = new THREE.BoxGeometry(0.68, 1.05, 1.44);
  applyWorldBoxUVs(archKeystoneGeo, 4.4);
  const archKeystone = new THREE.Mesh(archKeystoneGeo, darkStoneMat);
  archKeystone.position.set(0, 7.12, 0);
  archKeystone.castShadow = true;
  portalGroup.add(archKeystone);

  // Glowing cyan arcane rune crystals inlaid directly into the carved stone archway
  const runeCrystalMat = new THREE.MeshStandardMaterial({
    color: 0x8ef0ff,
    emissive: 0x26c6ff,
    emissiveIntensity: 3.0,
    roughness: 0.16,
    metalness: 0.15,
  });
  const runeCrystalGeo = new THREE.OctahedronGeometry(0.16, 0);
  const archRuneCoords: [number, number][] = [
    [-2.12, 2.2],
    [-2.12, 3.6],
    [-1.78, 5.05],
    [-0.98, 6.18],
    [0.0, 7.12],
    [0.98, 6.18],
    [1.78, 5.05],
    [2.12, 3.6],
    [2.12, 2.2],
  ];
  for (const [rx, ry] of archRuneCoords) {
    for (const faceZ of [-0.64, 0.64]) {
      const crys = new THREE.Mesh(runeCrystalGeo, runeCrystalMat);
      crys.position.set(rx, ry, faceZ);
      crys.scale.set(0.75, 1.35, 0.55);
      portalGroup.add(crys);
    }
  }

  // 100% SEAMLESS 3D Swirling Astral Portal Vortex (Pure Cartesian Domain-Warped Spiral — ZERO atan seam!)
  const vortexShape = new THREE.Shape();
  vortexShape.moveTo(-1.46, 0);
  vortexShape.lineTo(-1.46, 3.08);
  vortexShape.quadraticCurveTo(-1.38, 4.70, 0, 5.46);
  vortexShape.quadraticCurveTo(1.38, 4.70, 1.46, 3.08);
  vortexShape.lineTo(1.46, 0);
  vortexShape.closePath();
  const vortexGeo = new THREE.ShapeGeometry(vortexShape, 28);
  vortexGeo.translate(0, 0.76, 0);

  const portalVortexUniforms = { uTime: { value: 0 }, uMagic: { value: 0.3 } };
  const vortexMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: portalVortexUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vLocal;
      void main() {
        vLocal = position.xy - vec2(0.0, 3.30);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uMagic;
      varying vec2 vLocal;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p); p = p * 2.03 + vec2(1.7, 4.3); a *= 0.5;
        }
        return v;
      }
      mat2 rot2(float a) {
        float c = cos(a); float s = sin(a);
        return mat2(c, -s, s, c);
      }

      void main() {
        // Normalized portal coordinates centered in the archway
        vec2 p = vLocal * vec2(0.70, 0.39);
        float r = length(p);

        // Seamless Cartesian differential rotation (stronger twist near core, ZERO atan branch cut!)
        vec2 sp1 = rot2(r * 3.4 - uTime * 1.15) * p;
        vec2 sp2 = rot2(-r * 2.1 + uTime * 0.65) * p;

        // Multi-layered domain-warped astral nebula plasma
        vec2 warp = vec2(
          fbm(sp1 * 2.6 + vec2(uTime * 0.28, -uTime * 0.22)),
          fbm(sp2 * 3.0 + vec2(-uTime * 0.24, uTime * 0.31))
        );
        float nebula = fbm(sp1 * 3.2 + (warp - 0.5) * 1.9);
        float tendrils = fbm(sp2 * 5.2 - (warp - 0.5) * 2.2 - vec2(0.0, uTime * 0.45));

        // Soft pulsing concentric arcane energy ripples (pure radial distance r -> 100% seamless)
        float pulseWave = 0.5 + 0.5 * sin(r * 14.0 - uTime * 3.4 + nebula * 3.2);
        float core = exp(-r * r * 3.2);
        float rimFade = smoothstep(1.08, 0.52, r);

        vec3 abyssIndigo = vec3(0.04, 0.10, 0.24);
        vec3 astralBlue  = vec3(0.10, 0.46, 0.78);
        vec3 arcaneCyan  = vec3(0.38, 0.88, 1.00);
        vec3 starWhite   = vec3(0.92, 0.98, 1.00);

        vec3 col = mix(abyssIndigo, astralBlue, smoothstep(0.22, 0.72, nebula));
        col = mix(col, arcaneCyan, smoothstep(0.45, 0.86, tendrils * 0.75 + pulseWave * 0.35));
        col = mix(col, starWhite, clamp(core * 0.72 + smoothstep(0.68, 0.94, nebula * tendrils * 1.35) * 0.65, 0.0, 1.0));

        // Delicate sparkling star motes swirling inside the portal rift
        float starField = pow(noise(sp1 * 18.0 + warp * 2.0), 10.0) * 1.8;
        col += starWhite * starField * rimFade;

        float alpha = clamp((0.68 + nebula * 0.26 + core * 0.14) * mix(0.65, 1.0, rimFade), 0.0, 0.96);
        gl_FragColor = vec4(col * (1.05 + uMagic * 0.32), alpha);
      }
    `,
  });
  const vortexMesh = new THREE.Mesh(vortexGeo, vortexMat);
  portalGroup.add(vortexMesh);

  // Orbiting Floating 3D Runic Stone Monolith Shards (replaces flat sticker ring!)
  const portalRuneRing = new THREE.Group();
  portalRuneRing.position.set(0, 3.75, 0.0);
  const shardGeo = new THREE.DodecahedronGeometry(0.24, 0);
  applyWorldBoxUVs(shardGeo, 4.0);
  const shardBandGeo = new THREE.TorusGeometry(0.22, 0.025, 6, 12);
  for (let s = 0; s < 6; s++) {
    const a = (s / 6) * Math.PI * 2;
    const shard = new THREE.Mesh(shardGeo, darkStoneMat);
    const rad = 2.65 + (s % 2) * 0.35;
    shard.position.set(Math.cos(a) * rad, Math.sin(a) * rad * 0.92, Math.sin(a * 2) * 0.45);
    shard.scale.set(0.72, 1.48, 0.68);
    shard.rotation.set(s * 0.5, a, s * 0.3);
    shard.castShadow = true;

    const band = new THREE.Mesh(shardBandGeo, runeCrystalMat);
    band.rotation.x = Math.PI / 2;
    shard.add(band);
    portalRuneRing.add(shard);
  }
  portalGroup.add(portalRuneRing);

  // Flanking Carved Ancient Obelisk Pillars with Glowing Cyan Sentinel Crystals
  const pillarGeo = new THREE.CylinderGeometry(0.30, 0.40, 3.25, 12);
  applyWorldBoxUVs(pillarGeo, 5.2);
  const pillarCapGeo = new THREE.BoxGeometry(0.86, 0.26, 0.86);
  applyWorldBoxUVs(pillarCapGeo, 4.4);
  for (const side of [-1, 1]) {
    const hScale = side < 0 ? 1.0 : 0.78;
    const pil = new THREE.Mesh(pillarGeo, stoneMat);
    pil.position.set(side * 3.15, 1.62 * hScale, 1.35);
    pil.scale.y = hScale;
    pil.castShadow = true;
    pil.receiveShadow = true;
    portalGroup.add(pil);

    const pCap = new THREE.Mesh(pillarCapGeo, darkStoneMat);
    pCap.position.set(side * 3.15, 3.28 * hScale, 1.35);
    portalGroup.add(pCap);

    const pCrystal = new THREE.Mesh(runeCrystalGeo, runeCrystalMat);
    pCrystal.position.set(side * 3.15, 3.28 * hScale + 0.42, 1.35);
    pCrystal.scale.set(1.1, 2.0, 1.1);
    portalGroup.add(pCrystal);
  }

  const portalLight = new VirtualPointLight(0x52d4ff, 7.8, 26, 1.45);
  portalLight.position.set(0, 3.6, 1.8);
  portalGroup.add(portalLight);

  disposables.push(
    dais1Geo,
    dais2Geo,
    pStair1Geo,
    pStair2Geo,
    archGeo,
    innerArchGeo,
    archPlinthGeo,
    archKeystoneGeo,
    runeCrystalMat,
    runeCrystalGeo,
    vortexGeo,
    vortexMat,
    shardGeo,
    shardBandGeo,
    pillarGeo,
    pillarCapGeo
  );
  registerLandmark('experiences', portalGroup, portalPos, 7.8, 4.6, 7.6, 0x5ad4ff, portalLight, 7.8);

  // =========================================================================
  // 03. LA FORGE D'ADAMANTINE ('skills' / Compétences)
  //     Authentic Medieval Heroic-Fantasy Blacksmith Workshop:
  //     Carved Basalt Flagstone Floor + Recessed Iron-Grated Molten Crucible +
  //     Stone Masonry Hearth Furnace, Vaulted Hood & Smoking Chimney +
  //     Animated Pumping Leather & Oak Bellows + Heavy Timber Slate-Roof Shelter +
  //     True-Scale London-Pattern Anvil on Oak Block + Flush Hammer & Glowing
  //     Half-Forged Greatsword + Staved Oak Quench Barrel + Weapon Rack + Sparks
  // =========================================================================
  const forgePos = new THREE.Vector3(-10.8, groundHeightAt(-10.8, -52), -52);
  const forgeGroup = new THREE.Group();
  // Rotate so local +Z (open front of workshop) faces directly toward the Skills camera
  forgeGroup.rotation.y = 0.78;

  // Dedicated high-craft PBR materials for authentic blacksmith stonework, charred oak, steel & leather
  const forgeBasaltMat = new THREE.MeshStandardMaterial({
    map: pbr.stone.albedo,
    normalMap: pbr.stone.normal,
    normalScale: new THREE.Vector2(1.75, 1.75),
    roughnessMap: pbr.stone.roughness,
    color: 0x565a62,
    roughness: 0.84,
    metalness: 0.12,
  });
  const forgeSlateRoofMat = new THREE.MeshStandardMaterial({
    map: pbr.stone.albedo,
    normalMap: pbr.stone.normal,
    normalScale: new THREE.Vector2(1.45, 1.45),
    roughnessMap: pbr.stone.roughness,
    color: 0x343a44,
    roughness: 0.80,
    metalness: 0.10,
  });
  const forgeOakMat = new THREE.MeshStandardMaterial({
    map: pbr.cathedralDoor.albedo,
    normalMap: pbr.cathedralDoor.normal,
    normalScale: new THREE.Vector2(1.55, 1.55),
    roughnessMap: pbr.cathedralDoor.roughness,
    color: 0x86684f,
    roughness: 0.82,
    metalness: 0.04,
  });
  const adamantineSteelMat = new THREE.MeshPhysicalMaterial({
    map: pbr.metal.albedo,
    normalMap: pbr.metal.normal,
    normalScale: new THREE.Vector2(1.4, 1.4),
    roughnessMap: pbr.metal.roughness,
    color: 0x6c7580,
    metalness: 0.92,
    roughness: 0.30,
    clearcoat: 0.25,
  });
  const forgeLeatherMat = new THREE.MeshPhysicalMaterial({
    color: 0x4d2a18,
    roughness: 0.76,
    metalness: 0.04,
    sheen: 0.4,
    sheenColor: new THREE.Color(0x8c5334),
  });
  const coalDarkMat = new THREE.MeshStandardMaterial({
    color: 0x1a1818,
    roughness: 0.92,
    metalness: 0.12,
  });
  const glowingCoalMat = new THREE.MeshStandardMaterial({
    color: 0x2a0c04,
    emissive: 0xff4c08,
    emissiveIntensity: 3.1,
    roughness: 0.72,
    metalness: 0.1,
  });

  // 1. Stepped Carved Basalt Flagstone Workshop Floor (floorY = 0.44m) + Stone Entry Stairs
  const floorY = 0.44;
  const fFoundationGeo = new THREE.CylinderGeometry(4.85, 5.18, 0.26, 8);
  applyWorldBoxUVs(fFoundationGeo, 5.5);
  const fFloorGeo = new THREE.CylinderGeometry(4.45, 4.62, 0.22, 8);
  applyWorldBoxUVs(fFloorGeo, 4.8);
  const fFoundation = new THREE.Mesh(fFoundationGeo, forgeBasaltMat);
  fFoundation.position.y = 0.13;
  fFoundation.receiveShadow = true;
  const fFloor = new THREE.Mesh(fFloorGeo, stoneMat);
  fFloor.position.y = 0.33;
  fFloor.receiveShadow = true;
  fFloor.castShadow = true;
  forgeGroup.add(fFoundation, fFloor);

  // Carved 2-step front entrance stairs welcoming into the open blacksmith floor (+Z)
  const step1Geo = new THREE.BoxGeometry(2.65, 0.22, 0.72);
  applyWorldBoxUVs(step1Geo, 4.2);
  const step2Geo = new THREE.BoxGeometry(2.35, 0.22, 0.56);
  applyWorldBoxUVs(step2Geo, 4.2);
  const step1 = new THREE.Mesh(step1Geo, stoneMat);
  step1.position.set(0, 0.11, 4.48);
  step1.receiveShadow = true;
  step1.castShadow = true;
  const step2 = new THREE.Mesh(step2Geo, stoneMat);
  step2.position.set(0, 0.33, 4.08);
  step2.receiveShadow = true;
  step2.castShadow = true;
  forgeGroup.add(step1, step2);

  // 2. Recessed Iron-Grated Molten Crucible Channel flowing from under the furnace (left-front floor)
  const troughRimGeo = new THREE.BoxGeometry(1.18, 0.14, 2.38);
  applyWorldBoxUVs(troughRimGeo, 3.6);
  const troughRimL = new THREE.Mesh(troughRimGeo, forgeBasaltMat);
  troughRimL.scale.set(0.16, 1, 1);
  troughRimL.position.set(-1.55 - 0.52, floorY + 0.05, 0.52);
  const troughRimR = new THREE.Mesh(troughRimGeo, forgeBasaltMat);
  troughRimR.scale.set(0.16, 1, 1);
  troughRimR.position.set(-1.55 + 0.52, floorY + 0.05, 0.52);
  const troughCapGeo = new THREE.BoxGeometry(1.24, 0.14, 0.20);
  applyWorldBoxUVs(troughCapGeo, 3.2);
  const troughCapF = new THREE.Mesh(troughCapGeo, forgeBasaltMat);
  troughCapF.position.set(-1.55, floorY + 0.05, 1.66);
  const troughCapB = new THREE.Mesh(troughCapGeo, forgeBasaltMat);
  troughCapB.position.set(-1.55, floorY + 0.05, -0.62);
  forgeGroup.add(troughRimL, troughRimR, troughCapF, troughCapB);

  const lavaGeo = new THREE.PlaneGeometry(0.92, 2.15);
  lavaGeo.rotateX(-Math.PI / 2);
  const lavaUniforms = { uTime: { value: 0 } };
  const lavaMat = new THREE.ShaderMaterial({
    uniforms: lavaUniforms,
    vertexShader: /* glsl */ `
      varying vec3 vPos;
      void main() {
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vPos;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.04 + vec2(2.3, 1.7); a *= 0.5; }
        return v;
      }
      void main() {
        // Slowly flowing incandescent molten metal along the stone crucible channel
        vec2 p = vPos.xz * 2.4 - vec2(0.0, uTime * 0.42);
        vec2 warp = vec2(fbm(p + vec2(0.0, uTime * 0.25)), fbm(p * 1.4 - vec2(uTime * 0.18, 0.0)));
        float field = fbm(p * 1.6 + (warp - 0.5) * 1.35);
        float crust = smoothstep(0.32, 0.76, field);

        vec3 darkSlag   = vec3(0.09, 0.04, 0.03);
        vec3 deepRed    = vec3(0.76, 0.16, 0.01);
        vec3 brightLava = vec3(1.00, 0.46, 0.05);
        vec3 whiteHot   = vec3(1.00, 0.90, 0.52);

        vec3 col = mix(darkSlag, deepRed, smoothstep(0.15, 0.45, crust));
        col = mix(col, brightLava, smoothstep(0.42, 0.72, crust));
        col = mix(col, whiteHot, smoothstep(0.72, 0.94, crust));

        // Subtle cooler border against stone channel walls
        float edgeCool = smoothstep(0.46, 0.30, abs(vPos.x)) * smoothstep(1.08, 0.88, abs(vPos.z));
        col = mix(darkSlag * 1.2, col, mix(0.35, 1.0, edgeCool));
        gl_FragColor = vec4(col * 1.32, 1.0);
      }
    `,
  });
  const lavaTrough = new THREE.Mesh(lavaGeo, lavaMat);
  lavaTrough.position.set(-1.55, floorY + 0.06, 0.52);
  forgeGroup.add(lavaTrough);

  // Heavy forged-iron grate bars spanning over the molten slag channel
  const grateBarGeo = new THREE.BoxGeometry(0.96, 0.035, 0.045);
  for (let g = 0; g < 7; g++) {
    const bar = new THREE.Mesh(grateBarGeo, forgedIronMat);
    bar.position.set(-1.55, floorY + 0.115, -0.35 + g * 0.29);
    bar.castShadow = true;
    forgeGroup.add(bar);
  }

  // 3. Monumental Stone Masonry Blacksmith Hearth Furnace, Arched Firebox, Vaulted Hood & Tall Chimney
  const hearthZ = -2.25;
  const hearthGroup = new THREE.Group();
  hearthGroup.position.set(0, floorY, hearthZ);

  // Heavy lower stone hearth plinth (solid waist-high forge table with carved lip)
  const hearthBaseGeo = new THREE.BoxGeometry(3.25, 1.12, 1.85);
  applyWorldBoxUVs(hearthBaseGeo, 4.4);
  const hearthBase = new THREE.Mesh(hearthBaseGeo, forgeBasaltMat);
  hearthBase.position.y = 0.56;
  hearthBase.castShadow = true;
  hearthBase.receiveShadow = true;

  const hearthLedgeGeo = new THREE.BoxGeometry(3.48, 0.15, 2.04);
  applyWorldBoxUVs(hearthLedgeGeo, 4.4);
  const hearthLedge = new THREE.Mesh(hearthLedgeGeo, stoneMat);
  hearthLedge.position.y = 1.18;
  hearthLedge.castShadow = true;
  hearthLedge.receiveShadow = true;

  // Recessed firebed back wall & twin heavy masonry side piers framing the roaring hearth
  const hearthBackGeo = new THREE.BoxGeometry(3.15, 1.78, 0.48);
  applyWorldBoxUVs(hearthBackGeo, 4.4);
  const hearthBack = new THREE.Mesh(hearthBackGeo, forgeBasaltMat);
  hearthBack.position.set(0, 2.12, -0.68);
  hearthBack.castShadow = true;
  hearthBack.receiveShadow = true;

  const hearthPierGeo = new THREE.BoxGeometry(0.68, 1.68, 1.38);
  applyWorldBoxUVs(hearthPierGeo, 4.2);
  const pierL = new THREE.Mesh(hearthPierGeo, forgeBasaltMat);
  pierL.position.set(-1.24, 2.08, 0.08);
  pierL.castShadow = true;
  pierL.receiveShadow = true;
  const pierR = new THREE.Mesh(hearthPierGeo, forgeBasaltMat);
  pierR.position.set(1.24, 2.08, 0.08);
  pierR.castShadow = true;
  pierR.receiveShadow = true;

  // Carved stone firebox arch lintel spanning between the two stone piers
  const hearthLintelGeo = new THREE.BoxGeometry(3.38, 0.34, 1.56);
  applyWorldBoxUVs(hearthLintelGeo, 4.2);
  const hearthLintel = new THREE.Mesh(hearthLintelGeo, stoneMat);
  hearthLintel.position.set(0, 2.98, 0.08);
  hearthLintel.castShadow = true;
  hearthLintel.receiveShadow = true;

  // Sculpted stone voussoir keystone arch accent on the front face of the hearth opening
  const hearthArchShape = new THREE.Shape();
  hearthArchShape.moveTo(-1.05, 0);
  hearthArchShape.lineTo(-1.05, 0.72);
  hearthArchShape.lineTo(1.05, 0.72);
  hearthArchShape.lineTo(1.05, 0);
  hearthArchShape.absarc(0, 0, 0.90, 0, Math.PI, false);
  hearthArchShape.closePath();
  const hearthArchGeo = new THREE.ExtrudeGeometry(hearthArchShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  applyWorldBoxUVs(hearthArchGeo, 3.8);
  const hearthArch = new THREE.Mesh(hearthArchGeo, stoneMat);
  hearthArch.position.set(0, 2.18, 0.66);
  hearthArch.castShadow = true;

  // Tapered corbeled stone smoke hood (hotte) rising cleanly into the tall chimney stack
  const hoodGeo = new THREE.CylinderGeometry(0.95, 2.18, 1.55, 4);
  hoodGeo.rotateY(Math.PI / 4);
  applyWorldBoxUVs(hoodGeo, 4.4);
  const hood = new THREE.Mesh(hoodGeo, forgeBasaltMat);
  hood.scale.set(1.08, 1.0, 0.68);
  hood.position.set(0, 3.90, -0.05);
  hood.castShadow = true;
  hood.receiveShadow = true;

  // Tall tapered masonry chimney stack piercing cleanly above the slate forge roof (top y = 7.2m!)
  const chimneyGeo = new THREE.BoxGeometry(1.32, 2.55, 1.18);
  applyWorldBoxUVs(chimneyGeo, 4.2);
  const chimney = new THREE.Mesh(chimneyGeo, forgeBasaltMat);
  chimney.position.set(0, 5.88, -0.18);
  chimney.castShadow = true;
  chimney.receiveShadow = true;

  // Corbeled chimney cap crown + dark flue opening + 2 wrought-iron reinforcement bands
  const chimCapGeo = new THREE.BoxGeometry(1.62, 0.24, 1.48);
  applyWorldBoxUVs(chimCapGeo, 3.8);
  const chimCap = new THREE.Mesh(chimCapGeo, stoneMat);
  chimCap.position.set(0, 7.18, -0.18);
  chimCap.castShadow = true;

  const chimBandGeo = new THREE.BoxGeometry(1.38, 0.08, 1.24);
  const chimBand1 = new THREE.Mesh(chimBandGeo, forgedIronMat);
  chimBand1.position.set(0, 5.35, -0.18);
  const chimBand2 = new THREE.Mesh(chimBandGeo, forgedIronMat);
  chimBand2.position.set(0, 6.45, -0.18);

  // Incandescent sculpted coal bed inside the recessed firebox
  const coalBedGeo = new THREE.DodecahedronGeometry(0.68, 2);
  const coalBed = new THREE.Mesh(coalBedGeo, glowingCoalMat);
  coalBed.scale.set(1.22, 0.42, 0.92);
  coalBed.position.set(0, 1.32, 0.05);

  // Additional glowing & dark charcoal chunks scattered around the firepit edge
  const coalChunkGeo = new THREE.DodecahedronGeometry(0.14, 0);
  for (let c = 0; c < 12; c++) {
    const a = (c / 12) * Math.PI * 2;
    const rad = 0.45 + (c % 3) * 0.16;
    const chunk = new THREE.Mesh(coalChunkGeo, c % 3 === 0 ? glowingCoalMat : coalDarkMat);
    chunk.position.set(Math.cos(a) * rad * 1.15, 1.28 + (c % 2) * 0.08, 0.05 + Math.sin(a) * rad * 0.72);
    chunk.rotation.set(c * 0.8, c * 1.1, c * 0.5);
    hearthGroup.add(chunk);
  }

  // Roaring live 3D forge fire right atop the incandescent coal mound
  const hearthFire = create3DBurningFire(1.35, 4.7, fireMaterials, smokeMaterials, disposables);
  hearthFire.group.position.set(0, 1.38, 0.04);
  hearthFire.light.intensity = 9.5;
  hearthFire.light.distance = 22;

  // Chimney flue smoke plume rising slowly into the valley sky above the stone cap
  const flueSmoke = create3DBurningFire(1.25, 12.1, fireMaterials, smokeMaterials, disposables);
  flueSmoke.light.intensity = 0;
  flueSmoke.group.position.set(0, 7.12, -0.18);
  // Hide flame planes inside chimney cap so ONLY the rising realistic smoke column emerges!
  flueSmoke.group.children.forEach((child, idx) => {
    if (idx < 3) child.visible = false;
  });
  flueSmoke.light.intensity = 0;

  hearthGroup.add(
    hearthBase,
    hearthLedge,
    hearthBack,
    pierL,
    pierR,
    hearthLintel,
    hearthArch,
    hood,
    chimney,
    chimCap,
    chimBand1,
    chimBand2,
    coalBed,
    hearthFire.group,
    flueSmoke.group
  );
  forgeGroup.add(hearthGroup);

  // 4. Animated Oak & Pleated-Leather Blacksmith Bellows (Soufflet de Forge) feeding the hearth
  const bellowsGroup = new THREE.Group();
  bellowsGroup.position.set(-2.38, floorY, hearthZ + 0.35);
  bellowsGroup.rotation.y = 0.22;

  // Timber A-frame stand supporting the heavy blacksmith bellows
  const bLegGeo = new THREE.BoxGeometry(0.11, 1.62, 0.11);
  const bLeg1 = new THREE.Mesh(bLegGeo, forgeOakMat);
  bLeg1.position.set(-0.35, 0.78, -0.32);
  bLeg1.rotation.z = -0.14;
  const bLeg2 = new THREE.Mesh(bLegGeo, forgeOakMat);
  bLeg2.position.set(-0.35, 0.78, 0.32);
  bLeg2.rotation.z = -0.14;
  const bCrossGeo = new THREE.BoxGeometry(0.12, 0.12, 0.86);
  const bCross = new THREE.Mesh(bCrossGeo, forgeOakMat);
  bCross.position.set(-0.28, 1.32, 0);
  bellowsGroup.add(bLeg1, bLeg2, bCross);

  // Teardrop-shaped oak bellows board profile
  const bellowsShape = new THREE.Shape();
  bellowsShape.moveTo(0.82, 0);
  bellowsShape.quadraticCurveTo(0.25, 0.44, -0.45, 0.42);
  bellowsShape.quadraticCurveTo(-0.88, 0.36, -0.88, 0);
  bellowsShape.quadraticCurveTo(-0.88, -0.36, -0.45, -0.42);
  bellowsShape.quadraticCurveTo(0.25, -0.44, 0.82, 0);
  const bellowsBoardGeo = new THREE.ExtrudeGeometry(bellowsShape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  bellowsBoardGeo.rotateX(Math.PI / 2);
  applyWorldBoxUVs(bellowsBoardGeo, 2.5);

  const bellowsChamber = new THREE.Group();
  bellowsChamber.position.set(0.0, 1.42, 0);

  const bellowsBottom = new THREE.Mesh(bellowsBoardGeo, forgeOakMat);
  bellowsBottom.position.y = -0.18;
  bellowsBottom.castShadow = true;

  // Hinged top oak leaf (pivots cleanly around the brass nozzle end x = +0.78!)
  const bellowsTopPivot = new THREE.Group();
  bellowsTopPivot.position.set(0.76, 0.0, 0);
  const bellowsTop = new THREE.Mesh(bellowsBoardGeo, forgeOakMat);
  bellowsTop.position.set(-0.76, 0.24, 0);
  bellowsTop.castShadow = true;
  // Iron pump lever handle extending off the back of the top leaf
  const leverGeo = new THREE.CylinderGeometry(0.025, 0.032, 0.85, 8);
  leverGeo.rotateZ(Math.PI / 2);
  const leverMesh = new THREE.Mesh(leverGeo, forgedIronMat);
  leverMesh.position.set(-1.72, 0.24, 0);
  bellowsTopPivot.add(bellowsTop, leverMesh);

  // Pleated dark leather accordion chamber between top & bottom boards
  const bellowsLeatherGeo = new THREE.ExtrudeGeometry(bellowsShape, {
    depth: 0.36,
    bevelEnabled: false,
  });
  bellowsLeatherGeo.rotateX(Math.PI / 2);
  bellowsLeatherGeo.scale(0.92, 1.0, 0.92);
  const bellowsPleats = new THREE.Mesh(bellowsLeatherGeo, forgeLeatherMat);
  bellowsPleats.position.y = 0.20;
  bellowsPleats.castShadow = true;

  // Forged brass tuyère air nozzle feeding straight into the stone firebox wall
  const tuyereGeo = new THREE.CylinderGeometry(0.055, 0.105, 0.72, 12);
  tuyereGeo.rotateZ(-Math.PI / 2);
  const tuyere = new THREE.Mesh(tuyereGeo, brushedGoldMat);
  tuyere.position.set(1.02, -0.02, 0);
  tuyere.castShadow = true;

  bellowsChamber.add(bellowsBottom, bellowsPleats, bellowsTopPivot, tuyere);
  bellowsGroup.add(bellowsChamber);
  forgeGroup.add(bellowsGroup);

  // 5. Heavy Timber-Framed Open Blacksmith Workshop Shelter (4 Posts + Braces + Pitched Slate Roof)
  const postPlinthGeo = new THREE.BoxGeometry(0.46, 0.34, 0.46);
  applyWorldBoxUVs(postPlinthGeo, 2.8);
  const postGeo = new THREE.BoxGeometry(0.26, 3.45, 0.26);
  applyWorldBoxUVs(postGeo, 3.2);
  const braceGeo = new THREE.BoxGeometry(0.16, 1.15, 0.16);
  applyWorldBoxUVs(braceGeo, 2.6);

  const postCoords: [number, number][] = [
    [-3.15, -2.35],
    [3.15, -2.35],
    [-3.15, 2.35],
    [3.15, 2.35],
  ];
  for (const [px, pz] of postCoords) {
    const plinth = new THREE.Mesh(postPlinthGeo, stoneMat);
    plinth.position.set(px, floorY + 0.17, pz);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    const post = new THREE.Mesh(postGeo, forgeOakMat);
    post.position.set(px, floorY + 0.34 + 1.725, pz);
    post.castShadow = true;
    post.receiveShadow = true;
    forgeGroup.add(plinth, post);

    // Diagonal timber knee-brace along X into header beam
    const braceX = new THREE.Mesh(braceGeo, forgeOakMat);
    const sx = px < 0 ? 1 : -1;
    braceX.position.set(px + sx * 0.42, floorY + 3.32, pz);
    braceX.rotation.z = sx * -0.78;
    braceX.castShadow = true;
    forgeGroup.add(braceX);

    // Diagonal timber knee-brace along Z into side wall plate
    const braceZ = new THREE.Mesh(braceGeo, forgeOakMat);
    const sz = pz < 0 ? 1 : -1;
    braceZ.position.set(px, floorY + 3.32, pz + sz * 0.42);
    braceZ.rotation.x = sz * 0.78;
    braceZ.castShadow = true;
    forgeGroup.add(braceZ);
  }

  // Horizontal heavy oak tie-beams & side wall plates at eave height (eaveY = floorY + 3.76 = 4.20m)
  const eaveY = floorY + 3.76;
  const frontBeamGeo = new THREE.BoxGeometry(6.95, 0.28, 0.28);
  applyWorldBoxUVs(frontBeamGeo, 3.8);
  const sideBeamGeo = new THREE.BoxGeometry(0.28, 0.28, 5.45);
  applyWorldBoxUVs(sideBeamGeo, 3.8);

  const frontBeam = new THREE.Mesh(frontBeamGeo, forgeOakMat);
  frontBeam.position.set(0, eaveY, 2.35);
  frontBeam.castShadow = true;
  const backBeam = new THREE.Mesh(frontBeamGeo, forgeOakMat);
  backBeam.position.set(0, eaveY, -2.35);
  backBeam.castShadow = true;
  const leftBeam = new THREE.Mesh(sideBeamGeo, forgeOakMat);
  leftBeam.position.set(-3.15, eaveY, 0);
  leftBeam.castShadow = true;
  const rightBeam = new THREE.Mesh(sideBeamGeo, forgeOakMat);
  rightBeam.position.set(3.15, eaveY, 0);
  rightBeam.castShadow = true;
  forgeGroup.add(frontBeam, backBeam, leftBeam, rightBeam);

  // Pitched dark-slate gable roof slopes (open front gable with exposed oak king-post truss!)
  const roofSlopeLen = 3.55;
  const roofPitch = 0.44; // ~25° medieval workshop roof pitch
  const roofSlopeGeo = new THREE.BoxGeometry(7.65, 0.16, roofSlopeLen);
  applyWorldBoxUVs(roofSlopeGeo, 4.2);

  const roofFront = new THREE.Mesh(roofSlopeGeo, forgeSlateRoofMat);
  roofFront.position.set(0, eaveY + 0.82, 1.56);
  roofFront.rotation.x = roofPitch;
  roofFront.castShadow = true;
  roofFront.receiveShadow = true;

  const roofBack = new THREE.Mesh(roofSlopeGeo, forgeSlateRoofMat);
  roofBack.position.set(0, eaveY + 0.82, -1.56);
  roofBack.rotation.x = -roofPitch;
  roofBack.castShadow = true;
  roofBack.receiveShadow = true;

  // Iron-capped timber ridge beam & front decorative king-post truss
  const ridgeBeamGeo = new THREE.BoxGeometry(7.78, 0.22, 0.24);
  applyWorldBoxUVs(ridgeBeamGeo, 3.5);
  const ridgeBeam = new THREE.Mesh(ridgeBeamGeo, forgeOakMat);
  ridgeBeam.position.set(0, eaveY + 1.58, 0);
  ridgeBeam.castShadow = true;

  const kingPostGeo = new THREE.BoxGeometry(0.20, 1.48, 0.20);
  applyWorldBoxUVs(kingPostGeo, 2.8);
  const kingPostF = new THREE.Mesh(kingPostGeo, forgeOakMat);
  kingPostF.position.set(0, eaveY + 0.78, 2.35);
  const kingPostB = new THREE.Mesh(kingPostGeo, forgeOakMat);
  kingPostB.position.set(0, eaveY + 0.78, -2.35);
  forgeGroup.add(roofFront, roofBack, ridgeBeam, kingPostF, kingPostB);

  // Exposed dark oak rafters under the slate roof for crisp realistic underside detail
  const rafterGeo = new THREE.BoxGeometry(0.12, 0.14, roofSlopeLen - 0.15);
  for (let r = -3; r <= 3; r++) {
    const rx = r * 1.12;
    const rafF = new THREE.Mesh(rafterGeo, forgeOakMat);
    rafF.position.set(rx, eaveY + 0.72, 1.56);
    rafF.rotation.x = roofPitch;
    const rafB = new THREE.Mesh(rafterGeo, forgeOakMat);
    rafB.position.set(rx, eaveY + 0.72, -1.56);
    rafB.rotation.x = -roofPitch;
    forgeGroup.add(rafF, rafB);
  }

  // 6. True-Scale Hero Anvil Station (Iron-Bound Oak Block + Sculpted London-Pattern Anvil + Hammer + Glowing Sword!)
  const anvilStation = new THREE.Group();
  anvilStation.position.set(0.22, floorY, 0.42);
  anvilStation.rotation.y = -0.26;

  // Heavy split-oak anvil stump resting solidly on the flagstone floor (y = 0 -> 0.74m)
  const stumpGeo = new THREE.CylinderGeometry(0.56, 0.62, 0.74, 20);
  const stumpHoopGeo = new THREE.TorusGeometry(0.59, 0.028, 8, 24);
  stumpHoopGeo.rotateX(Math.PI / 2);
  const stump = new THREE.Mesh(stumpGeo, barkMat);
  stump.position.y = 0.37;
  stump.castShadow = true;
  stump.receiveShadow = true;
  const hoop1 = new THREE.Mesh(stumpHoopGeo, forgedIronMat);
  hoop1.position.y = 0.22;
  const hoop2 = new THREE.Mesh(stumpHoopGeo, forgedIronMat);
  hoop2.position.y = 0.56;
  anvilStation.add(stump, hoop1, hoop2);

  // Sculpted London-Pattern Forged Steel Anvil (realistic waist-high hero proportions: height = 0.66m)
  const anvilBaseY = 0.74;
  const anvilShape = new THREE.Shape();
  anvilShape.moveTo(-0.56, 0);
  anvilShape.lineTo(0.56, 0);
  anvilShape.lineTo(0.42, 0.16);
  anvilShape.lineTo(0.26, 0.38);
  anvilShape.lineTo(0.62, 0.50);
  anvilShape.lineTo(0.58, 0.62);
  anvilShape.lineTo(-0.74, 0.62); // Flat working face & crisp heel
  anvilShape.lineTo(-0.68, 0.44);
  anvilShape.lineTo(-0.28, 0.38);
  anvilShape.lineTo(-0.42, 0.16);
  anvilShape.closePath();

  const anvilGeo = new THREE.ExtrudeGeometry(anvilShape, {
    depth: 0.40,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: 3,
  });
  anvilGeo.translate(0, anvilBaseY, -0.20);
  applyWorldBoxUVs(anvilGeo, 2.2);
  const anvilMesh = new THREE.Mesh(anvilGeo, adamantineSteelMat);
  anvilMesh.castShadow = true;
  anvilMesh.receiveShadow = true;

  // Smooth rounded conical anvil horn (bick) projecting seamlessly from the front table!
  const hornGeo = new THREE.ConeGeometry(0.165, 0.68, 16);
  hornGeo.rotateZ(-Math.PI / 2);
  applyWorldBoxUVs(hornGeo, 2.0);
  const hornMesh = new THREE.Mesh(hornGeo, adamantineSteelMat);
  hornMesh.position.set(0.84, anvilBaseY + 0.50, 0);
  hornMesh.castShadow = true;
  hornMesh.receiveShadow = true;

  // Dark square hardy hole recess cut into the anvil heel
  const hardyGeo = new THREE.BoxGeometry(0.075, 0.02, 0.075);
  const hardyHole = new THREE.Mesh(hardyGeo, coalDarkMat);
  hardyHole.position.set(-0.54, anvilBaseY + 0.652, 0);

  anvilStation.add(anvilMesh, hornMesh, hardyHole);

  // Exact flat working face height: anvilBaseY (0.74) + 0.62 + bevel (0.035) = 1.395m!
  const anvilTopY = 1.395;

  // Sculpted Blacksmith's Cross-Peen Forging Hammer resting 100% FLUSH on the anvil face (ZERO clipping!)
  const hammerGroup = new THREE.Group();
  hammerGroup.position.set(-0.24, anvilTopY, 0.05);
  hammerGroup.rotation.y = 0.52;

  const headBodyGeo = new THREE.CylinderGeometry(0.074, 0.074, 0.24, 8);
  headBodyGeo.rotateZ(Math.PI / 2);
  applyWorldBoxUVs(headBodyGeo, 1.4);
  const headBody = new THREE.Mesh(headBodyGeo, adamantineSteelMat);
  headBody.position.set(0, 0.072, 0);
  headBody.castShadow = true;

  const headFaceGeo = new THREE.CylinderGeometry(0.068, 0.074, 0.045, 8);
  headFaceGeo.rotateZ(Math.PI / 2);
  const headFace = new THREE.Mesh(headFaceGeo, forgedIronMat);
  headFace.position.set(0.135, 0.072, 0);

  const headPeenGeo = new THREE.BoxGeometry(0.065, 0.13, 0.055);
  const headPeen = new THREE.Mesh(headPeenGeo, forgedIronMat);
  headPeen.position.set(-0.14, 0.072, 0);

  const headCollarGeo = new THREE.BoxGeometry(0.08, 0.15, 0.155);
  const headCollar = new THREE.Mesh(headCollarGeo, brushedGoldMat);
  headCollar.position.set(0, 0.074, 0);

  const handlePivot = new THREE.Group();
  handlePivot.position.set(0, 0.072, 0);
  handlePivot.rotation.x = 0.072; // Gentle downward rest angle so pommel kisses the anvil surface

  const handleGeo = new THREE.CylinderGeometry(0.022, 0.028, 0.56, 10);
  handleGeo.rotateX(Math.PI / 2);
  const handleMesh = new THREE.Mesh(handleGeo, forgeOakMat);
  handleMesh.position.set(0, 0, 0.28);
  handleMesh.castShadow = true;

  const gripWrapGeo = new THREE.CylinderGeometry(0.030, 0.031, 0.19, 10);
  gripWrapGeo.rotateX(Math.PI / 2);
  const gripWrap = new THREE.Mesh(gripWrapGeo, forgeLeatherMat);
  gripWrap.position.set(0, 0, 0.45);

  const pommelCapGeo = new THREE.SphereGeometry(0.031, 10, 8);
  const pommelCap = new THREE.Mesh(pommelCapGeo, brushedGoldMat);
  pommelCap.position.set(0, 0, 0.56);

  handlePivot.add(handleMesh, gripWrap, pommelCap);
  hammerGroup.add(headBody, headFace, headPeen, headCollar, handlePivot);
  anvilStation.add(hammerGroup);

  // Glowing Incandescent Half-Forged Adamantine Blade Blank held by Iron Forging Tongs atop the anvil!
  const bladeBlankGeo = new THREE.BoxGeometry(0.76, 0.032, 0.11);
  const bladeTipGeo = new THREE.ConeGeometry(0.078, 0.22, 4);
  bladeTipGeo.rotateY(Math.PI / 4);
  bladeTipGeo.rotateZ(-Math.PI / 2);
  bladeTipGeo.scale(1, 0.29, 1);

  const hotMetalMat = new THREE.MeshStandardMaterial({
    color: 0x421406,
    emissive: 0xff6214,
    emissiveIntensity: 3.4,
    roughness: 0.42,
    metalness: 0.72,
  });
  const hotBladeGroup = new THREE.Group();
  hotBladeGroup.position.set(0.24, anvilTopY + 0.018, -0.06);
  hotBladeGroup.rotation.y = -0.35;
  const bladeBody = new THREE.Mesh(bladeBlankGeo, hotMetalMat);
  const bladeTip = new THREE.Mesh(bladeTipGeo, hotMetalMat);
  bladeTip.position.set(0.49, 0, 0);
  // Iron tongs gripping the cooled tang of the blade
  const tongArmGeo = new THREE.CylinderGeometry(0.013, 0.015, 0.62, 6);
  tongArmGeo.rotateZ(Math.PI / 2);
  const tong1 = new THREE.Mesh(tongArmGeo, forgedIronMat);
  tong1.position.set(-0.56, 0.01, 0.035);
  tong1.rotation.y = 0.11;
  const tong2 = new THREE.Mesh(tongArmGeo, forgedIronMat);
  tong2.position.set(-0.56, 0.01, -0.035);
  tong2.rotation.y = -0.11;
  hotBladeGroup.add(bladeBody, bladeTip, tong1, tong2);
  anvilStation.add(hotBladeGroup);

  forgeGroup.add(anvilStation);

  // 7. Authentic Oak-Staved Quenching Barrel (16 Real Plank Staves + Riveted Iron Hoops + Dark Oil Surface!)
  const barrelGroup = new THREE.Group();
  barrelGroup.position.set(1.92, floorY, 0.35);

  const staveCount = 16;
  const staveGeo = new THREE.BoxGeometry(0.145, 0.88, 0.055);
  applyWorldBoxUVs(staveGeo, 2.2);
  for (let st = 0; st < staveCount; st++) {
    const a = (st / staveCount) * Math.PI * 2;
    const stave = new THREE.Mesh(staveGeo, forgeOakMat);
    stave.position.set(Math.cos(a) * 0.38, 0.44, Math.sin(a) * 0.38);
    stave.rotation.y = -a + Math.PI / 2;
    stave.castShadow = true;
    stave.receiveShadow = true;
    barrelGroup.add(stave);
  }
  const barrelHoopGeo = new THREE.TorusGeometry(0.415, 0.019, 8, 24);
  barrelHoopGeo.rotateX(Math.PI / 2);
  for (const hy of [0.16, 0.46, 0.74]) {
    const bh = new THREE.Mesh(barrelHoopGeo, forgedIronMat);
    bh.position.y = hy;
    barrelGroup.add(bh);
  }
  const quenchWaterGeo = new THREE.CircleGeometry(0.365, 20);
  quenchWaterGeo.rotateX(-Math.PI / 2);
  const quenchWaterMat = new THREE.MeshPhysicalMaterial({
    color: 0x0d2630,
    roughness: 0.08,
    metalness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const qWater = new THREE.Mesh(quenchWaterGeo, quenchWaterMat);
  qWater.position.y = 0.78;
  barrelGroup.add(qWater);
  forgeGroup.add(barrelGroup);

  // 8. Oak & Wrought-Iron Weapon & Tool Rack holding freshly tempered steel swords + sledgehammer
  const rackGroup = new THREE.Group();
  rackGroup.position.set(2.38, floorY, -1.25);
  rackGroup.rotation.y = -0.58;

  const rackPostGeo = new THREE.BoxGeometry(0.09, 1.52, 0.09);
  const rackBarGeo = new THREE.BoxGeometry(1.48, 0.09, 0.12);
  const rackFootGeo = new THREE.BoxGeometry(0.14, 0.10, 0.56);
  const rPostL = new THREE.Mesh(rackPostGeo, forgeOakMat);
  rPostL.position.set(-0.65, 0.76, 0);
  const rPostR = new THREE.Mesh(rackPostGeo, forgeOakMat);
  rPostR.position.set(0.65, 0.76, 0);
  const rFootL = new THREE.Mesh(rackFootGeo, forgeOakMat);
  rFootL.position.set(-0.65, 0.05, 0);
  const rFootR = new THREE.Mesh(rackFootGeo, forgeOakMat);
  rFootR.position.set(0.65, 0.05, 0);
  const rBarTop = new THREE.Mesh(rackBarGeo, forgeOakMat);
  rBarTop.position.set(0, 1.24, 0);
  const rBarLow = new THREE.Mesh(rackBarGeo, forgeOakMat);
  rBarLow.position.set(0, 0.34, 0);
  rackGroup.add(rPostL, rPostR, rFootL, rFootR, rBarTop, rBarLow);

  // Two freshly forged medieval longswords resting upright in the weapon rack
  const swordBladeGeo = new THREE.BoxGeometry(0.065, 1.18, 0.018);
  const swordGuardGeo = new THREE.BoxGeometry(0.32, 0.036, 0.045);
  const swordGripGeo = new THREE.CylinderGeometry(0.022, 0.024, 0.24, 8);
  const swordPommelGeo = new THREE.SphereGeometry(0.036, 8, 8);
  for (let sw = 0; sw < 2; sw++) {
    const sword = new THREE.Group();
    sword.position.set(-0.34 + sw * 0.42, 0.06, 0.08);
    sword.rotation.x = -0.14;
    const b = new THREE.Mesh(swordBladeGeo, adamantineSteelMat);
    b.position.y = 0.62;
    b.castShadow = true;
    const g = new THREE.Mesh(swordGuardGeo, brushedGoldMat);
    g.position.y = 1.22;
    const gr = new THREE.Mesh(swordGripGeo, forgeLeatherMat);
    gr.position.y = 1.35;
    const p = new THREE.Mesh(swordPommelGeo, brushedGoldMat);
    p.position.y = 1.49;
    sword.add(b, g, gr, p);
    rackGroup.add(sword);
  }
  // Heavy two-handed blacksmith sledgehammer leaning beside the swords
  const sledgeHandleGeo = new THREE.CylinderGeometry(0.024, 0.028, 1.18, 8);
  const sledgeHeadGeo = new THREE.BoxGeometry(0.28, 0.14, 0.14);
  const sledge = new THREE.Group();
  sledge.position.set(0.42, 0.04, 0.09);
  sledge.rotation.x = -0.16;
  const slH = new THREE.Mesh(sledgeHandleGeo, forgeOakMat);
  slH.position.y = 0.59;
  const slHd = new THREE.Mesh(sledgeHeadGeo, forgedIronMat);
  slHd.position.y = 1.16;
  sledge.add(slH, slHd);
  rackGroup.add(sledge);
  forgeGroup.add(rackGroup);

  // 9. Wooden Coal Bunker & Stacked Forged Steel/Adamantine Ingots (front-left workshop edge)
  const bunkerGroup = new THREE.Group();
  bunkerGroup.position.set(-2.58, floorY, 1.12);
  bunkerGroup.rotation.y = 0.35;

  const bunkerGeo = new THREE.BoxGeometry(0.96, 0.56, 0.84);
  applyWorldBoxUVs(bunkerGeo, 2.4);
  const bunkerBox = new THREE.Mesh(bunkerGeo, forgeOakMat);
  bunkerBox.position.y = 0.28;
  bunkerBox.castShadow = true;
  bunkerBox.receiveShadow = true;
  const bunkerCoalMound = new THREE.Mesh(coalBedGeo, coalDarkMat);
  bunkerCoalMound.scale.set(0.62, 0.34, 0.54);
  bunkerCoalMound.position.y = 0.58;
  bunkerGroup.add(bunkerBox, bunkerCoalMound);

  // Neat stacked pyramid of raw forged iron & adamantine ingots right next to the coal bunker
  const ingotGeo = new THREE.BoxGeometry(0.32, 0.075, 0.11);
  const ingotOffsets: [number, number, number][] = [
    [0.72, 0.038, -0.10],
    [0.72, 0.038, 0.04],
    [0.72, 0.038, 0.18],
    [0.72, 0.114, -0.03],
    [0.72, 0.114, 0.11],
    [0.72, 0.190, 0.04],
  ];
  for (const [ix, iy, iz] of ingotOffsets) {
    const ing = new THREE.Mesh(ingotGeo, adamantineSteelMat);
    ing.position.set(ix, iy, iz);
    ing.castShadow = true;
    bunkerGroup.add(ing);
  }
  forgeGroup.add(bunkerGroup);

  // 10. Hanging Wrought-Iron Forge Lantern suspended from front oak beam
  const forgeLanternPivot = new THREE.Group();
  forgeLanternPivot.position.set(1.78, eaveY - 0.14, 2.35);
  const fChainGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.62, 6);
  const fChain = new THREE.Mesh(fChainGeo, forgedIronMat);
  fChain.position.y = -0.31;
  const fLantCapGeo = new THREE.ConeGeometry(0.18, 0.16, 6);
  const fLantCap = new THREE.Mesh(fLantCapGeo, forgedIronMat);
  fLantCap.position.y = -0.66;
  const fLantGlassGeo = new THREE.CylinderGeometry(0.125, 0.10, 0.26, 6);
  const fLantGlassMat = new THREE.MeshStandardMaterial({
    color: 0xffd284,
    emissive: 0xff8a24,
    emissiveIntensity: 3.4,
    roughness: 0.25,
  });
  const fLantGlass = new THREE.Mesh(fLantGlassGeo, fLantGlassMat);
  fLantGlass.position.y = -0.84;
  const fLantBotGeo = new THREE.CylinderGeometry(0.11, 0.06, 0.07, 6);
  const fLantBot = new THREE.Mesh(fLantBotGeo, forgedIronMat);
  fLantBot.position.y = -0.99;
  forgeLanternPivot.add(fChain, fLantCap, fLantGlass, fLantBot);
  forgeGroup.add(forgeLanternPivot);

  // 11. 85 Animated Rising Golden Forge Sparks drifting from the roaring hearth & glowing blade
  const sparkCount = 85;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkMeta = new Float32Array(sparkCount * 3);
  for (let i = 0; i < sparkCount; i++) {
    const fromAnvil = i % 3 === 0;
    sparkPos[i * 3] = fromAnvil ? 0.28 + ((i * 17) % 10 - 5) * 0.09 : ((i * 23) % 14 - 7) * 0.11;
    sparkPos[i * 3 + 1] = fromAnvil ? floorY + 1.44 : floorY + 1.48;
    sparkPos[i * 3 + 2] = fromAnvil ? 0.38 + ((i * 13) % 10 - 5) * 0.08 : hearthZ + 0.15 + ((i * 19) % 8 - 4) * 0.09;
    sparkMeta[i * 3] = (i % 17) / 17; // time phase
    sparkMeta[i * 3 + 1] = 0.65 + ((i * 31) % 10) * 0.08; // speed
    sparkMeta[i * 3 + 2] = ((i * 43) % 20 - 10) * 0.06; // horizontal drift
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute('aMeta', new THREE.BufferAttribute(sparkMeta, 3));
  const forgeSparkUniforms = { uTime: { value: 0 } };
  const forgeSparkMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: forgeSparkUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute vec3 aMeta;
      varying float vLife;
      void main() {
        float life = fract(aMeta.x + uTime * 0.42 * aMeta.y);
        vLife = life;
        vec3 p = position;
        p.y += life * (1.85 + aMeta.y * 1.15);
        p.x += sin(uTime * 3.6 + aMeta.x * 24.0) * 0.24 * life + aMeta.z * life;
        p.z += cos(uTime * 2.9 + aMeta.x * 19.0) * 0.22 * life + 0.25 * life;
        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp((30.0 * (1.0 - life * 0.55)) / max(1.0, -mvPos.z), 2.5, 11.0);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vLife;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        float glow = smoothstep(0.5, 0.05, d);
        glow *= glow;
        float fade = smoothstep(0.0, 0.12, vLife) * (1.0 - smoothstep(0.65, 1.0, vLife));
        vec3 col = mix(vec3(1.0, 0.94, 0.58), vec3(1.0, 0.34, 0.04), vLife);
        gl_FragColor = vec4(col * 1.5, glow * fade * 0.95);
      }
    `,
  });
  const forgeSparks = new THREE.Points(sparkGeo, forgeSparkMat);
  forgeGroup.add(forgeSparks);

  // Warm golden-orange blacksmith workshop key light illuminating the anvil, rafters & stonework
  const forgeLight = new VirtualPointLight(0xff7420, 9.6, 28, 1.45);
  forgeLight.position.set(0.0, floorY + 2.55, -0.35);
  forgeGroup.add(forgeLight);

  disposables.push(
    forgeBasaltMat,
    forgeSlateRoofMat,
    forgeOakMat,
    adamantineSteelMat,
    forgeLeatherMat,
    coalDarkMat,
    glowingCoalMat,
    fFoundationGeo,
    fFloorGeo,
    step1Geo,
    step2Geo,
    troughRimGeo,
    troughCapGeo,
    lavaGeo,
    lavaMat,
    grateBarGeo,
    hearthBaseGeo,
    hearthLedgeGeo,
    hearthBackGeo,
    hearthPierGeo,
    hearthLintelGeo,
    hearthArchGeo,
    hoodGeo,
    chimneyGeo,
    chimCapGeo,
    chimBandGeo,
    coalBedGeo,
    coalChunkGeo,
    bLegGeo,
    bCrossGeo,
    bellowsBoardGeo,
    leverGeo,
    bellowsLeatherGeo,
    tuyereGeo,
    postPlinthGeo,
    postGeo,
    braceGeo,
    frontBeamGeo,
    sideBeamGeo,
    roofSlopeGeo,
    ridgeBeamGeo,
    kingPostGeo,
    rafterGeo,
    stumpGeo,
    stumpHoopGeo,
    anvilGeo,
    hornGeo,
    hardyGeo,
    headBodyGeo,
    headFaceGeo,
    headPeenGeo,
    headCollarGeo,
    handleGeo,
    gripWrapGeo,
    pommelCapGeo,
    bladeBlankGeo,
    bladeTipGeo,
    hotMetalMat,
    tongArmGeo,
    staveGeo,
    barrelHoopGeo,
    quenchWaterGeo,
    quenchWaterMat,
    rackPostGeo,
    rackBarGeo,
    rackFootGeo,
    swordBladeGeo,
    swordGuardGeo,
    swordGripGeo,
    swordPommelGeo,
    sledgeHandleGeo,
    sledgeHeadGeo,
    bunkerGeo,
    ingotGeo,
    fChainGeo,
    fLantCapGeo,
    fLantGlassGeo,
    fLantGlassMat,
    fLantBotGeo,
    sparkGeo,
    forgeSparkMat
  );
  registerLandmark('skills', forgeGroup, forgePos, 7.6, 5.4, 7.4, 0xff7b24, forgeLight, 9.6);

  // =========================================================================
  // 04. LE BOSQUET D'ÉMÉRAUDE ('education' / Formation)
  //     Mythic Yggdrasil World Tree: Helically Braided Ancient Trunk, Sprawling
  //     Sinuous Roots over the Sacred Well of Urd, Sweeping Multi-Tiered Boughs,
  //     Billowing Canopy Clouds, Swaying Bioluminescent Willow Tendrils,
  //     Sculpted Mossy Standing Menhirs & Drifting Golden-Emerald Wisps
  // =========================================================================
  const grovePos = new THREE.Vector3(12.2, groundHeightAt(12.2, -76), -76);
  const groveGroup = new THREE.Group();

  // Build bespoke sculptural Yggdrasil World Tree geometry
  const yggdrasil = buildYggdrasilWorldTreeGeometry(61709);

  // Ancient silvered-bronze mythic World Tree bark with rich normal relief
  const yggBarkMat = new THREE.MeshStandardMaterial({
    map: pbr.bark.albedo,
    normalMap: pbr.bark.normal,
    normalScale: new THREE.Vector2(1.85, 1.85),
    roughnessMap: pbr.bark.roughness,
    color: 0xc8bca8,
    roughness: 0.88,
    metalness: 0.04,
  });

  const sacredWoodMesh = new THREE.Mesh(yggdrasil.woodGeo, yggBarkMat);
  sacredWoodMesh.castShadow = true;
  sacredWoodMesh.receiveShadow = true;

  // Billowing sunlit botanical canopy (adapts gracefully to active season!)
  const sacredCanopyMat = new THREE.MeshStandardMaterial({
    map: pbr.oakSprig.albedo,
    normalMap: pbr.oakSprig.normal,
    normalScale: new THREE.Vector2(1.35, 1.35),
    alphaTest: 0.26,
    side: THREE.DoubleSide,
    roughness: 0.62,
    metalness: 0.02,
    vertexColors: true,
    color: initialFinish.sacredOakTintHex,
  });
  const targetSacredOakColor = new THREE.Color(initialFinish.sacredOakTintHex);
  const sacredLeafMesh = new THREE.Mesh(yggdrasil.foliageGeo, sacredCanopyMat);
  sacredLeafMesh.castShadow = true;
  sacredLeafMesh.receiveShadow = true;

  // Luminous spiraling arcane heartwood sap veins woven inside the braided trunk
  const yggVeinsUniforms = {
    uTime: { value: 0 },
    uTint: { value: new THREE.Color(initialFinish.sacredOakTintHex) },
  };
  const yggVeinsMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: yggVeinsUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying float vY;
      void main() {
        vUv = uv;
        vY = position.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uTint;
      varying vec2 vUv;
      varying float vY;
      void main() {
        float flow = 0.55 + 0.45 * sin(vY * 2.1 - uTime * 2.2);
        float shimmer = 0.72 + 0.28 * sin(vY * 5.8 - uTime * 3.8 + vUv.x * 6.28);
        vec3 emeraldGold = mix(vec3(0.28, 0.94, 0.66), vec3(1.0, 0.88, 0.48), flow);
        vec3 col = mix(emeraldGold, uTint * 1.45, 0.22) * (0.85 + 0.55 * flow * shimmer);
        float endFade = smoothstep(0.0, 0.14, vUv.y / 3.0) * (1.0 - smoothstep(0.84, 1.0, vUv.y / 3.0));
        gl_FragColor = vec4(col, 0.62 * endFade * (0.65 + 0.35 * flow));
      }
    `,
  });
  const yggVeinsMesh = new THREE.Mesh(yggdrasil.veinsGeo, yggVeinsMat);

  // Cascading wind-swaying bioluminescent willow/moss tendrils draping beneath the sweeping boughs
  const yggTendrilUniforms = {
    uTime: { value: 0 },
    uTint: { value: new THREE.Color(initialFinish.sacredOakTintHex) },
  };
  const yggTendrilMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: yggTendrilUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute vec3 color;
      varying vec2 vUv;
      varying vec3 vMeta;
      void main() {
        vUv = uv;
        vMeta = color;
        vec3 p = position;
        // Anchor cleanly at uv.y == 0 (branch), sway gracefully toward hanging tip (uv.y == 1)
        float phase = color.r * 6.28318;
        float amp = color.g * 0.24;
        float bend = uv.y * uv.y;
        p.x += sin(uTime * 1.35 + phase + position.z * 0.35) * amp * bend;
        p.z += cos(uTime * 1.12 + phase * 1.3 + position.x * 0.35) * amp * 0.85 * bend;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uTint;
      varying vec2 vUv;
      varying vec3 vMeta;
      void main() {
        // Soft tapered filament mask across ribbon width & length
        float edgeMask = 1.0 - smoothstep(0.18, 0.5, abs(vUv.x - 0.5));
        float topFade = smoothstep(0.0, 0.12, vUv.y);
        float tipFade = 1.0 - smoothstep(0.86, 1.0, vUv.y);
        // Subtle luminous dewdrop beads shimmering down the willow vine
        float bead = 0.65 + 0.35 * sin(vUv.y * 22.0 - uTime * 2.4 + vMeta.r * 12.56);
        vec3 rootMoss = mix(vec3(0.24, 0.56, 0.34), uTint * 0.85, 0.45);
        vec3 tipGlow = mix(vec3(0.68, 1.0, 0.78), vec3(1.0, 0.92, 0.56), smoothstep(0.45, 1.0, vUv.y));
        vec3 col = mix(rootMoss, tipGlow * 1.25, smoothstep(0.12, 0.92, vUv.y)) * (0.78 + 0.32 * bead) * vMeta.b;
        float alpha = edgeMask * topFade * tipFade * mix(0.68, 0.92, vUv.y);
        if (alpha < 0.03) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
  const yggTendrilsMesh = new THREE.Mesh(yggdrasil.tendrilsGeo, yggTendrilMat);

  groveGroup.add(sacredWoodMesh, sacredLeafMesh, yggVeinsMesh, yggTendrilsMesh);
  disposables.push(
    yggdrasil.woodGeo,
    yggdrasil.foliageGeo,
    yggdrasil.veinsGeo,
    yggdrasil.tendrilsGeo,
    yggBarkMat,
    sacredCanopyMat,
    yggVeinsMat,
    yggTendrilMat
  );

  // Sacred Well of Urd (Urðarbrunnr) — serene luminous emerald mirror spring nestled under the roots
  const springGeo = new THREE.CircleGeometry(4.45, 56);
  springGeo.rotateX(-Math.PI / 2);
  const yggSpringUniforms = {
    uTime: { value: 0 },
  };
  const yggSpringMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: yggSpringUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vPos;
      void main() {
        vPos = position.xz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vPos;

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

      void main() {
        float r = length(vPos);
        // Seamless organic shoreline wobble (pure Cartesian noise, zero polar seam!)
        float edgeWobble = (noise2(vPos * 0.75) - 0.5) * 0.65;
        float distNorm = (r + edgeWobble) / 4.25;
        float shoreAlpha = 1.0 - smoothstep(0.68, 1.0, distNorm);
        if (shoreAlpha < 0.01) discard;

        // Subtle rippling emerald-aqua caustics radiating gently from the roots
        vec2 q = vPos * 1.15 + vec2(sin(uTime * 0.35), cos(uTime * 0.28)) * 0.4;
        float c1 = noise2(q + vec2(uTime * 0.18, -uTime * 0.14));
        float c2 = noise2(q * 1.85 - vec2(uTime * 0.15, uTime * 0.21));
        float caustic = smoothstep(0.42, 0.85, (c1 + c2) * 0.5);
        float ripple = 0.5 + 0.5 * sin(r * 5.2 - uTime * 1.65);

        vec3 deepWater = vec3(0.04, 0.20, 0.22);
        vec3 shallowEmerald = vec3(0.16, 0.58, 0.48);
        vec3 goldShimmer = vec3(0.75, 0.98, 0.78);
        vec3 col = mix(deepWater, shallowEmerald, smoothstep(0.18, 0.92, distNorm));
        col += goldShimmer * caustic * 0.34;
        col += vec3(0.32, 0.88, 0.68) * ripple * 0.14 * (1.0 - distNorm);

        gl_FragColor = vec4(col, shoreAlpha * 0.78);
      }
    `,
  });
  const springMesh = new THREE.Mesh(springGeo, yggSpringMat);
  springMesh.position.y = 0.055;
  groveGroup.add(springMesh);
  disposables.push(springGeo, yggSpringMat);

  // Mossy weathered stone material for organic sanctuary boulders & ancient standing menhirs
  const mossyStoneMat = new THREE.MeshStandardMaterial({
    map: pbr.stone.albedo,
    normalMap: pbr.stone.normal,
    normalScale: new THREE.Vector2(1.55, 1.55),
    roughnessMap: pbr.stone.roughness,
    color: 0x9aa996,
    roughness: 0.88,
    metalness: 0.04,
  });
  disposables.push(mossyStoneMat);

  // Helper to sculpt organic smooth river boulders & tapered ancient weathered menhirs (ZERO boxy cylinders!)
  const createOrganicRockGeo = (
    radiusX: number,
    radiusY: number,
    radiusZ: number,
    seed: number,
    detail = 2,
    taperTop = false
  ): THREE.BufferGeometry => {
    const g = new THREE.IcosahedronGeometry(1.0, detail);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Multi-frequency smooth organic displacement
      const n1 = Math.sin(x * 2.4 + seed) * Math.cos(y * 2.1 - seed * 0.7) * Math.sin(z * 2.3 + seed * 1.3);
      const n2 = Math.cos(x * 4.7 - z * 3.9 + seed * 1.7) * 0.45;
      const disp = 1.0 + n1 * 0.18 + n2 * 0.09;

      if (taperTop) {
        // Organic tapered standing menhir contour: grounded wide base -> slender sculpted crest
        const y01 = THREE.MathUtils.clamp((y + 1.0) * 0.5, 0, 1);
        const taper = THREE.MathUtils.lerp(1.18, 0.34, Math.pow(y01, 1.35));
        const gentleBendX = Math.sin(y01 * Math.PI * 0.85) * 0.14 * Math.cos(seed);
        const gentleBendZ = Math.sin(y01 * Math.PI * 0.75) * 0.10 * Math.sin(seed);
        x = x * radiusX * taper * disp + gentleBendX;
        z = z * radiusZ * taper * disp + gentleBendZ;
        y = y01 * radiusY * (0.94 + n1 * 0.06);
      } else {
        // Low pillowy mossy river boulder flattened softly on bottom
        const flatBot = y < 0 ? 0.55 : 1.0;
        x = x * radiusX * disp;
        y = y * radiusY * disp * flatBot;
        z = z * radiusZ * disp;
      }
      pos.setXYZ(i, x, y, z);
    }
    applyWorldBoxUVs(g, 5.2);
    return g;
  };

  // 18 smooth mossy river stones ringing the Well of Urd and clasped organically by Yggdrasil's roots
  const boulderGeos: THREE.BufferGeometry[] = [
    createOrganicRockGeo(0.72, 0.36, 0.54, 1.4, 2, false),
    createOrganicRockGeo(0.55, 0.30, 0.46, 3.8, 2, false),
    createOrganicRockGeo(0.88, 0.42, 0.64, 6.2, 2, false),
  ];
  disposables.push(...boulderGeos);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + (i % 3) * 0.14;
    const rad = 3.55 + (i % 4) * 0.44 + Math.sin(i * 2.7) * 0.28;
    const rock = new THREE.Mesh(boulderGeos[i % boulderGeos.length], mossyStoneMat);
    const s = 0.68 + ((i * 37) % 10) * 0.075;
    rock.position.set(Math.cos(a) * rad, 0.04, Math.sin(a) * rad);
    rock.scale.set(s, s * (0.75 + (i % 3) * 0.18), s);
    rock.rotation.y = a + i * 0.9;
    rock.castShadow = true;
    rock.receiveShadow = true;
    groveGroup.add(rock);
  }

  // 5 organically sculpted ancient weathered standing menhirs with inlaid glowing emerald crystal cores
  const crystalInlayMat = new THREE.MeshStandardMaterial({
    color: 0x7effc8,
    emissive: 0x3ef0a0,
    emissiveIntensity: 2.1,
    roughness: 0.18,
    metalness: 0.15,
  });
  const crystalVeinGeo = new THREE.OctahedronGeometry(0.16, 1);
  crystalVeinGeo.scale(0.65, 2.8, 0.45);
  disposables.push(crystalInlayMat, crystalVeinGeo);

  for (let s = 0; s < 5; s++) {
    const a = (s / 5) * Math.PI * 2 + 0.55;
    const dist = 6.25 + (s % 2) * 0.72;
    const menhirH = 2.45 + (s % 3) * 0.55;
    const menhirGeo = createOrganicRockGeo(0.56, menhirH, 0.42, 11.3 + s * 3.7, 3, true);
    disposables.push(menhirGeo);

    const menhir = new THREE.Mesh(menhirGeo, mossyStoneMat);
    menhir.position.set(Math.cos(a) * dist, -0.14, Math.sin(a) * dist);
    menhir.lookAt(0, menhirH * 0.45, 0);
    // Subtle ancient organic lean so they feel grown over millennia, never rigid!
    menhir.rotateX(-0.08 + (s % 2) * 0.05);
    menhir.rotateZ((s % 2 === 0 ? 1 : -1) * 0.05);
    menhir.castShadow = true;
    menhir.receiveShadow = true;

    // Embedded glowing emerald rune crystal nestled inside the inward face of the menhir
    const crystal = new THREE.Mesh(crystalVeinGeo, crystalInlayMat);
    crystal.position.set(0, menhirH * 0.48, 0.24);
    menhir.add(crystal);

    groveGroup.add(menhir);
  }

  // Ethereal feathered canopy light veil (custom Fresnel & vertical falloff shader — ZERO sharp cone edges!)
  const sunVeilGeo = new THREE.CylinderGeometry(2.6, 5.4, 13.0, 32, 1, true);
  const yggVeilUniforms = {
    uTime: { value: 0 },
  };
  const yggVeilMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: yggVeilUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        // Soft edge fade using view alignment so cylinder silhouette completely disappears
        float viewSoft = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 1.75);
        float vertFade = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.62, 1.0, vUv.y));
        float rays = 0.65 + 0.35 * sin(vUv.x * 37.699 + uTime * 0.35) * cos(vUv.x * 18.849 - uTime * 0.22);
        vec3 col = mix(vec3(0.55, 1.0, 0.78), vec3(1.0, 0.90, 0.56), vUv.y);
        gl_FragColor = vec4(col, viewSoft * vertFade * rays * 0.095);
      }
    `,
  });
  const sunShaft = new THREE.Mesh(sunVeilGeo, yggVeilMat);
  sunShaft.position.set(-0.6, 6.4, -0.4);
  sunShaft.rotation.z = -0.18;
  groveGroup.add(sunShaft);

  // 110 drifting golden-emerald luminous forest wisps spiraling gracefully around Yggdrasil
  const wispCount = 110;
  const wispPos = new Float32Array(wispCount * 3);
  const wispPhase = new Float32Array(wispCount * 3); // (angle0, radius, heightOffset)
  for (let i = 0; i < wispCount; i++) {
    const ang = (i / wispCount) * Math.PI * 2 * 5.0 + (i % 7) * 0.45;
    const rad = 1.45 + ((i * 53) % 100) * 0.056; // 1.45m .. 7.05m
    const h = 0.6 + ((i * 29) % 100) * 0.112; // 0.6m .. 11.8m
    wispPos[i * 3] = Math.cos(ang) * rad;
    wispPos[i * 3 + 1] = h;
    wispPos[i * 3 + 2] = Math.sin(ang) * rad;
    wispPhase[i * 3] = ang;
    wispPhase[i * 3 + 1] = rad;
    wispPhase[i * 3 + 2] = (i % 19) / 19;
  }
  const wispGeo = new THREE.BufferGeometry();
  wispGeo.setAttribute('position', new THREE.BufferAttribute(wispPos, 3));
  wispGeo.setAttribute('aPhase', new THREE.BufferAttribute(wispPhase, 3));
  const yggWispUniforms = {
    uTime: { value: 0 },
  };
  const yggWispMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: yggWispUniforms,
    vertexShader: /* glsl */ `
      uniform float uTime;
      attribute vec3 aPhase;
      varying float vBlink;
      varying float vHue;
      void main() {
        float ang = aPhase.x + uTime * (0.14 + aPhase.z * 0.10);
        float rad = aPhase.y + sin(uTime * 0.65 + aPhase.x) * 0.38;
        float y = mod(position.y + uTime * (0.28 + aPhase.z * 0.22), 11.6) + 0.45;
        vec3 p = vec3(cos(ang) * rad, y, sin(ang) * rad);
        vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
        vBlink = 0.45 + 0.55 * sin(uTime * 2.4 + aPhase.x * 3.1);
        vHue = aPhase.z;
        gl_PointSize = clamp((38.0 + aPhase.z * 26.0) / max(1.0, -mvPos.z), 3.0, 14.0);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vBlink;
      varying float vHue;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        float glow = smoothstep(0.5, 0.04, d);
        glow *= glow;
        vec3 col = mix(vec3(0.45, 1.0, 0.72), vec3(1.0, 0.90, 0.48), vHue);
        gl_FragColor = vec4(col * 1.35, glow * vBlink * 0.85);
      }
    `,
  });
  const yggWisps = new THREE.Points(wispGeo, yggWispMat);
  groveGroup.add(yggWisps);

  // Warm golden heartwood sanctuary light + cool emerald spring bounce light
  const groveLight = new VirtualPointLight(0xffd882, 8.2, 32, 1.4);
  groveLight.position.set(0, 6.2, 0);
  const springLight = new VirtualPointLight(0x4ef0a8, 4.4, 18, 1.6);
  springLight.position.set(0, 1.4, 0);
  groveGroup.add(groveLight, springLight);

  disposables.push(sunVeilGeo, yggVeilMat, wispGeo, yggWispMat);
  registerLandmark('education', groveGroup, grovePos, 11.4, 7.6, 11.2, 0x70e8a6, groveLight, 8.2);

  // =========================================================================
  // 05. SANCTUAIRE DU PRISME ASTRAL ('certifications' / Certifications)
  //     Classical Rotunda Pedestal + Hovering Rotating D20 Relic + 3 Gilded Armillary Rings
  // =========================================================================
  const prismPos = new THREE.Vector3(-10.4, groundHeightAt(-10.4, -102), -102);
  const prismGroup = new THREE.Group();

  // Ornate stepped marble & gold rotunda pedestal (LatheGeometry)
  const pedProfile = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(3.6, 0),
    new THREE.Vector2(3.5, 0.34),
    new THREE.Vector2(2.9, 0.42),
    new THREE.Vector2(2.75, 0.82),
    new THREE.Vector2(2.2, 0.94),
    new THREE.Vector2(2.05, 1.55),
    new THREE.Vector2(2.35, 1.72),
    new THREE.Vector2(2.25, 1.92),
    new THREE.Vector2(0, 1.92),
  ];
  const pedGeo = new THREE.LatheGeometry(pedProfile, 36);
  const pedMesh = new THREE.Mesh(pedGeo, stoneMat);
  pedMesh.castShadow = true;
  pedMesh.receiveShadow = true;
  prismGroup.add(pedMesh);

  // Gilded inlay ring on pedestal crown
  const pedGoldGeo = new THREE.TorusGeometry(2.15, 0.08, 12, 42);
  pedGoldGeo.rotateX(Math.PI / 2);
  const pedGold = new THREE.Mesh(pedGoldGeo, brushedGoldMat);
  pedGold.position.y = 1.94;
  prismGroup.add(pedGold);

  // Hovering Runic Astral Prism (Authentic D&D 20-Sided Die with Engraved 1–20 Numerals)
  const relicGroup = new THREE.Group();
  relicGroup.position.y = 4.65;

  const d20Rig = new THREE.Group();
  const rawD20Geo = new THREE.IcosahedronGeometry(1.26, 0);
  const d20Geo = rawD20Geo.index ? rawD20Geo.toNonIndexed() : rawD20Geo;
  if (rawD20Geo.index) rawD20Geo.dispose();

  // Compute outward face normals & pair opposite faces so opposite D20 sides sum to 21
  const d20Pos = d20Geo.attributes.position as THREE.BufferAttribute;
  const faceCount = Math.floor(d20Pos.count / 3); // 20 equilateral faces
  const faceNormals: THREE.Vector3[] = [];
  const faceCentroids: THREE.Vector3[] = [];
  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();

  for (let f = 0; f < faceCount; f++) {
    vA.fromBufferAttribute(d20Pos, f * 3);
    vB.fromBufferAttribute(d20Pos, f * 3 + 1);
    vC.fromBufferAttribute(d20Pos, f * 3 + 2);
    const centroid = new THREE.Vector3().add(vA).add(vB).add(vC).multiplyScalar(1 / 3);
    e1.subVectors(vB, vA);
    e2.subVectors(vC, vA);
    const normal = new THREE.Vector3().crossVectors(e1, e2).normalize();
    faceNormals.push(normal);
    faceCentroids.push(centroid);
  }

  // Assign authentic D&D opposite pairs (20<->1, 19<->2, ..., 11<->10)
  const faceNumbers = new Array<number>(faceCount).fill(0);
  let nextHigh = 20;
  for (let f = 0; f < faceCount; f++) {
    if (faceNumbers[f] !== 0) continue;
    faceNumbers[f] = nextHigh;
    let opp = -1;
    let minDot = 1;
    for (let g = f + 1; g < faceCount; g++) {
      if (faceNumbers[g] !== 0) continue;
      const d = faceNormals[f].dot(faceNormals[g]);
      if (d < minDot) {
        minDot = d;
        opp = g;
      }
    }
    if (opp !== -1) {
      faceNumbers[opp] = 21 - nextHigh;
    }
    nextHigh--;
  }

  // Map each equilateral face cleanly into its exact 4x5 atlas cell (never mirrored!)
  const d20Uvs = new Float32Array(d20Pos.count * 2);
  const atlasCols = 4;
  const atlasRows = 5;
  for (let f = 0; f < faceCount; f++) {
    const num = Math.max(1, Math.min(20, faceNumbers[f] || f + 1));
    const cellIdx = num - 1;
    const col = cellIdx % atlasCols;
    const row = Math.floor(cellIdx / atlasCols);
    const uBase = col / atlasCols;
    const uSpan = 1 / atlasCols;
    const vBase = (atlasRows - 1 - row) / atlasRows;
    const vSpan = 1 / atlasRows;

    const uTop = uBase + 0.5 * uSpan;
    const vTop = vBase + 0.8821 * vSpan;
    const uLeft = uBase + 0.06 * uSpan;
    const uRight = uBase + 0.94 * uSpan;
    const vBot = vBase + 0.12 * vSpan;

    const isOutwardCcw = faceNormals[f].dot(faceCentroids[f]) >= 0;
    const baseIdx = f * 6;
    d20Uvs[baseIdx] = uTop;
    d20Uvs[baseIdx + 1] = vTop;
    if (isOutwardCcw) {
      d20Uvs[baseIdx + 2] = uLeft;
      d20Uvs[baseIdx + 3] = vBot;
      d20Uvs[baseIdx + 4] = uRight;
      d20Uvs[baseIdx + 5] = vBot;
    } else {
      d20Uvs[baseIdx + 2] = uRight;
      d20Uvs[baseIdx + 3] = vBot;
      d20Uvs[baseIdx + 4] = uLeft;
      d20Uvs[baseIdx + 5] = vBot;
    }
  }
  d20Geo.setAttribute('uv', new THREE.BufferAttribute(d20Uvs, 2));
  d20Geo.computeVertexNormals();

  const d20Mat = new THREE.MeshPhysicalMaterial({
    map: pbr.d20Albedo,
    normalMap: pbr.metal.normal,
    normalScale: new THREE.Vector2(0.42, 0.42),
    metalness: 0.84,
    roughness: 0.28,
    clearcoat: 0.65,
    emissive: 0xffc65c,
    emissiveMap: pbr.d20Emissive,
    emissiveIntensity: 1.55,
  });
  const d20Mesh = new THREE.Mesh(d20Geo, d20Mat);
  d20Mesh.castShadow = true;
  d20Rig.add(d20Mesh);

  const d20EdgesGeo = new THREE.EdgesGeometry(d20Geo);
  const d20EdgesMat = new THREE.LineBasicMaterial({
    color: 0xffe084,
    transparent: true,
    opacity: 0.95,
  });
  const d20Edges = new THREE.LineSegments(d20EdgesGeo, d20EdgesMat);
  d20Edges.scale.setScalar(1.008);
  d20Rig.add(d20Edges);
  relicGroup.add(d20Rig);

  // 3 counter-rotating gilded filigree Armillary Rings
  const ring1Geo = new THREE.TorusGeometry(1.98, 0.065, 14, 56);
  const ring2Geo = new THREE.TorusGeometry(2.44, 0.055, 14, 60);
  const ring3Geo = new THREE.TorusGeometry(2.90, 0.048, 14, 64);
  const armRing1 = new THREE.Mesh(ring1Geo, brushedGoldMat);
  const armRing2 = new THREE.Mesh(ring2Geo, brushedGoldMat);
  const armRing3 = new THREE.Mesh(ring3Geo, brushedGoldMat);
  armRing1.rotation.x = 0.65;
  armRing2.rotation.y = 0.9;
  armRing3.rotation.z = 0.45;
  relicGroup.add(armRing1, armRing2, armRing3);

  prismGroup.add(relicGroup);

  // 4 Classical fluted stone columns framing the sanctuary behind the pedestal
  const colGeo = new THREE.CylinderGeometry(0.32, 0.36, 5.6, 18);
  const capGeo = new THREE.BoxGeometry(0.95, 0.32, 0.95);
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * 0.72 + (i / 3) * Math.PI * 0.85;
    const col = new THREE.Mesh(colGeo, stoneMat);
    col.position.set(Math.cos(a) * 4.5, 2.8, Math.sin(a) * 4.5);
    col.castShadow = true;
    col.receiveShadow = true;
    const cap = new THREE.Mesh(capGeo, stoneMat);
    cap.position.y = 2.92;
    col.add(cap);
    prismGroup.add(col);
  }

  const prismLight = new VirtualPointLight(0xffd470, 8.0, 26, 1.5);
  prismLight.position.set(0, 4.7, 0);
  prismGroup.add(prismLight);

  disposables.push(pedGeo, pedGoldGeo, d20Geo, d20Mat, d20EdgesGeo, d20EdgesMat, ring1Geo, ring2Geo, ring3Geo, colGeo, capGeo);
  registerLandmark('projects', prismGroup, prismPos, 8.0, 4.8, 7.6, 0xffd470, prismLight, 8.0);

  // =========================================================================
  // 06. LE PONT AUX LANTERNES ('languages' / Langues)
  //     Monumental 34m Humpback 3-Arch Medieval Cut-Stone Bridge Spanning
  //     Bank-to-Bank Across the River with Cutwater Piers, Carved Arch Voussoirs,
  //     Coped Stone Parapets & Ornate Wrought-Iron Hanging Lanterns!
  // =========================================================================
  const bridgeZ = BRIDGE_Z;
  const bridgeX = riverCenterX(bridgeZ);
  const bridgePos = new THREE.Vector3(bridgeX, 0.0, bridgeZ);
  const bridgeGroup = new THREE.Group();

  const bridgeHalfSpan = BRIDGE_HALF_SPAN; // 35m total span — merges flush into BOTH mossy riverbanks!
  const bridgeWidth = BRIDGE_WIDTH;
  const deckYAt = (x: number): number => bridgeDeckYAt(x);

  // 1. Main Arched Cut-Stone Bridge Masonry Body with 3 Graceful Semicircular Arches
  const bShape = new THREE.Shape();
  bShape.moveTo(-bridgeHalfSpan, -3.4);
  bShape.lineTo(-bridgeHalfSpan, deckYAt(-bridgeHalfSpan));
  const deckSteps = 32;
  for (let i = 1; i <= deckSteps; i++) {
    const x = THREE.MathUtils.lerp(-bridgeHalfSpan, bridgeHalfSpan, i / deckSteps);
    bShape.lineTo(x, deckYAt(x));
  }
  bShape.lineTo(bridgeHalfSpan, -3.4);

  // Carve 3 classic Romanesque-Gothic stone arches (right, wide central river span, left)
  const bridgeArches = [
    { cx: 7.4, springY: 0.12, r: 2.35 },
    { cx: 0.0, springY: -0.05, r: 3.35 },
    { cx: -7.4, springY: 0.12, r: 2.35 },
  ];
  for (const arch of bridgeArches) {
    bShape.lineTo(arch.cx + arch.r, -3.4);
    bShape.lineTo(arch.cx + arch.r, arch.springY);
    bShape.absarc(arch.cx, arch.springY, arch.r, 0, Math.PI, false);
    bShape.lineTo(arch.cx - arch.r, -3.4);
  }
  bShape.closePath();

  const bridgeBodyGeo = new THREE.ExtrudeGeometry(bShape, {
    depth: bridgeWidth,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2,
    curveSegments: 24,
  });
  bridgeBodyGeo.translate(0, 0, -bridgeWidth / 2);
  applyWorldBoxUVs(bridgeBodyGeo, 7.6);
  const bridgeBody = new THREE.Mesh(bridgeBodyGeo, stoneMat);
  bridgeBody.castShadow = true;
  bridgeBody.receiveShadow = true;
  bridgeGroup.add(bridgeBody);

  // 2. Carved Projecting Stone Arch Voussoir Rings & Sculpted Central Keystones (both sides)
  const keystoneMat = darkStoneMat;
  for (const arch of bridgeArches) {
    const vShape = new THREE.Shape();
    const outerR = arch.r + 0.42;
    const innerR = arch.r - 0.03;
    vShape.absarc(arch.cx, arch.springY, outerR, 0, Math.PI, false);
    vShape.absarc(arch.cx, arch.springY, innerR, Math.PI, 0, true);
    vShape.closePath();

    const vGeo = new THREE.ExtrudeGeometry(vShape, {
      depth: bridgeWidth + 0.34,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 2,
      curveSegments: 24,
    });
    vGeo.translate(0, 0, -(bridgeWidth + 0.34) / 2);
    applyWorldBoxUVs(vGeo, 6.2);
    const vMesh = new THREE.Mesh(vGeo, keystoneMat);
    vMesh.castShadow = true;
    vMesh.receiveShadow = true;
    bridgeGroup.add(vMesh);

    // Proud wedge-shaped stone keystone crowning each arch on both facades
    const ksGeo = new THREE.BoxGeometry(0.46, 0.62, bridgeWidth + 0.48);
    applyWorldBoxUVs(ksGeo, 5.2);
    const ksMesh = new THREE.Mesh(ksGeo, keystoneMat);
    ksMesh.position.set(arch.cx, arch.springY + arch.r + 0.24, 0);
    ksMesh.castShadow = true;
    bridgeGroup.add(ksMesh);
    disposables.push(vGeo, ksGeo);
  }

  // 3. Triangular Cutwater Stone Buttress Piers (Avant-becs) projecting into the river
  const cutwaterXs = [-11.0, -4.15, 4.15, 11.0];
  const cutShape = new THREE.Shape();
  cutShape.moveTo(-0.78, 0);
  cutShape.lineTo(0.78, 0);
  cutShape.lineTo(0, 1.38);
  cutShape.closePath();
  const cutBaseGeo = new THREE.ExtrudeGeometry(cutShape, {
    depth: 4.5,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2,
  });
  cutBaseGeo.rotateX(-Math.PI / 2);
  applyWorldBoxUVs(cutBaseGeo, 6.4);

  const cutCapGeo = new THREE.ConeGeometry(1.06, 0.92, 3);
  applyWorldBoxUVs(cutCapGeo, 5.2);

  for (const cx of cutwaterXs) {
    const topY = Math.min(deckYAt(cx) - 0.55, 2.55);
    for (const side of [-1, 1]) {
      const cw = new THREE.Mesh(cutBaseGeo, stoneMat);
      cw.position.set(cx, topY - 4.45, side * (bridgeWidth / 2 - 0.08));
      cw.rotation.y = side > 0 ? 0 : Math.PI;
      cw.castShadow = true;
      cw.receiveShadow = true;
      bridgeGroup.add(cw);

      const cap = new THREE.Mesh(cutCapGeo, keystoneMat);
      cap.position.set(cx, topY + 0.46, side * (bridgeWidth / 2 + 0.44));
      cap.rotation.y = side > 0 ? Math.PI : 0;
      cap.castShadow = true;
      bridgeGroup.add(cap);
    }
  }
  disposables.push(cutBaseGeo, cutCapGeo);

  // 4. Curved Cobblestone Roadway + Projecting Stone Stringcourse Cornice + Sloped Parapet Walls
  const buildCurvedRibbon = (
    yOffsetBottom: number,
    yOffsetTop: number,
    thicknessZ: number,
    zCenter: number,
    mat: THREE.Material
  ) => {
    const rShape = new THREE.Shape();
    rShape.moveTo(-bridgeHalfSpan, deckYAt(-bridgeHalfSpan) + yOffsetBottom);
    for (let i = 1; i <= deckSteps; i++) {
      const x = THREE.MathUtils.lerp(-bridgeHalfSpan, bridgeHalfSpan, i / deckSteps);
      rShape.lineTo(x, deckYAt(x) + yOffsetBottom);
    }
    for (let i = deckSteps; i >= 0; i--) {
      const x = THREE.MathUtils.lerp(-bridgeHalfSpan, bridgeHalfSpan, i / deckSteps);
      rShape.lineTo(x, deckYAt(x) + yOffsetTop);
    }
    rShape.closePath();

    const rGeo = new THREE.ExtrudeGeometry(rShape, {
      depth: thicknessZ,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    rGeo.translate(0, 0, zCenter - thicknessZ / 2);
    applyWorldBoxUVs(rGeo, 6.8);
    const mesh = new THREE.Mesh(rGeo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    bridgeGroup.add(mesh);
    disposables.push(rGeo);
  };

  // Recessed darker cobblestone road surface following the humpback curve
  buildCurvedRibbon(-0.08, 0.08, bridgeWidth - 0.72, 0, darkStoneMat);
  // Projecting horizontal cornice molding band below both parapets
  buildCurvedRibbon(-0.22, 0.04, bridgeWidth + 0.36, 0, keystoneMat);

  // Left & Right Stone Parapet Walls + Overhanging Coping Capstones
  for (const side of [-1, 1]) {
    const pz = side * (bridgeWidth / 2 - 0.18);
    buildCurvedRibbon(0.0, 0.92, 0.40, pz, stoneMat);
    buildCurvedRibbon(0.90, 1.06, 0.54, pz, keystoneMat);
  }

  // 5. Sturdy Square Stone Balustrade Piers + 8 Ornate Wrought-Iron Gothic Hanging Lanterns!
  const pierColGeo = new THREE.BoxGeometry(0.76, 1.24, 0.72);
  applyWorldBoxUVs(pierColGeo, 5.4);
  const pierCapGeo = new THREE.BoxGeometry(0.92, 0.16, 0.88);
  applyWorldBoxUVs(pierCapGeo, 5.4);

  const lanternGlassMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: 0xff8c24,
    emissiveIntensity: 3.4,
    roughness: 0.18,
    metalness: 0.05,
  });

  // Stone entry bollards at both riverbanks + 4 lantern pier pairs across the span
  const allPierXs = [-16.0, -10.8, -4.15, 4.15, 10.8, 16.0];
  for (const px of allPierXs) {
    const py = deckYAt(px);
    const hasLantern = Math.abs(px) < 13.0;
    for (const side of [-1, 1]) {
      const pz = side * (bridgeWidth / 2 - 0.16);
      const pierCol = new THREE.Mesh(pierColGeo, stoneMat);
      pierCol.position.set(px, py + 0.62, pz);
      pierCol.castShadow = true;
      pierCol.receiveShadow = true;
      bridgeGroup.add(pierCol);

      const pierCap = new THREE.Mesh(pierCapGeo, keystoneMat);
      pierCap.position.set(px, py + 1.30, pz);
      pierCap.castShadow = true;
      bridgeGroup.add(pierCap);

      if (hasLantern) {
        const lantern = createGothicBridgeLantern(
          forgedIronMat,
          brushedGoldMat,
          lanternGlassMat,
          -side,
          disposables
        );
        lantern.position.set(px, py + 1.38, pz);
        bridgeGroup.add(lantern);
      }
    }
  }

  // Warm flickering bridge lantern illumination bathing the cobblestones and river arches
  const bridgeLight = new VirtualPointLight(0xffa442, 7.6, 36, 1.35);
  bridgeLight.position.set(0, deckYAt(0) + 3.4, 2.2);
  bridgeGroup.add(bridgeLight);

  disposables.push(bridgeBodyGeo, pierColGeo, pierCapGeo, lanternGlassMat);
  // Keep rune ring subtly flat on the central cobblestone roadway (NEVER clipping through water!)
  registerLandmark(
    'languages',
    bridgeGroup,
    bridgePos,
    8.2,
    7.6,
    7.6,
    0xffaa44,
    bridgeLight,
    7.6,
    deckYAt(0) + 0.12,
    0.58
  );

  // =========================================================================
  // 07. BELVÉDÈRE DE LA HAUTE CITADELLE ('hobbies' / Passions)
  //     Monumental 29m Gothic Cathedral-Keep Belvedere with Grand Staircase,
  //     Multi-Order Carved Stone Portal, Twin Studded Oak Double Doors with
  //     Forged Iron Hinges & Gold Knockers, King's Gallery Arcade, Soaring
  //     Stained-Glass Rose Window, Side Lancet Wings & Twin 16-Sided Bell Towers!
  // =========================================================================
  const citPos = new THREE.Vector3(10.6, groundHeightAt(10.6, -156), -156);
  const citGroup = new THREE.Group();
  citGroup.rotation.y = -0.48;

  const terraceTopY = 2.1;

  // 1. Monumental Flagstone Bastion Terrace + Perimeter Parapets + Grand 7-Step Staircase
  const terraceGeo = new THREE.BoxGeometry(20.6, 4.6, 16.8);
  applyWorldBoxUVs(terraceGeo, 7.6);
  const terrace = new THREE.Mesh(terraceGeo, stoneMat);
  terrace.position.set(0, terraceTopY - 2.3, -0.4);
  terrace.castShadow = true;
  terrace.receiveShadow = true;
  citGroup.add(terrace);

  const terraceTrimGeo = new THREE.BoxGeometry(21.1, 0.34, 17.3);
  applyWorldBoxUVs(terraceTrimGeo, 7.0);
  const terraceTrim = new THREE.Mesh(terraceTrimGeo, darkStoneMat);
  terraceTrim.position.set(0, terraceTopY - 0.14, -0.4);
  terraceTrim.receiveShadow = true;
  citGroup.add(terraceTrim);

  // Front terrace stone parapet walls flanking the sweeping central staircase opening
  const frontParapetGeo = new THREE.BoxGeometry(6.2, 1.05, 0.56);
  applyWorldBoxUVs(frontParapetGeo, 5.5);
  const frontParapetCapGeo = new THREE.BoxGeometry(6.4, 0.18, 0.74);
  applyWorldBoxUVs(frontParapetCapGeo, 5.5);
  const sideParapetGeo = new THREE.BoxGeometry(0.56, 1.05, 16.4);
  applyWorldBoxUVs(sideParapetGeo, 6.5);
  const cornerPostGeo = new THREE.BoxGeometry(1.05, 1.65, 1.05);
  applyWorldBoxUVs(cornerPostGeo, 5.0);
  for (const side of [-1, 1]) {
    const fp = new THREE.Mesh(frontParapetGeo, stoneMat);
    fp.position.set(side * 7.1, terraceTopY + 0.52, 7.75);
    fp.castShadow = true;
    fp.receiveShadow = true;
    citGroup.add(fp);

    const fpc = new THREE.Mesh(frontParapetCapGeo, darkStoneMat);
    fpc.position.set(side * 7.1, terraceTopY + 1.12, 7.75);
    citGroup.add(fpc);

    const sp = new THREE.Mesh(sideParapetGeo, stoneMat);
    sp.position.set(side * 10.05, terraceTopY + 0.52, -0.4);
    sp.castShadow = true;
    citGroup.add(sp);

    for (const px of [side * 4.05, side * 10.05]) {
      const post = new THREE.Mesh(cornerPostGeo, darkStoneMat);
      post.position.set(px, terraceTopY + 0.82, 7.75);
      post.castShadow = true;
      citGroup.add(post);
    }
  }

  // Sweeping 7-Step Grand Entrance Staircase + Stepped Cheek Balustrades
  const grandStepCount = 7;
  for (let s = 0; s < grandStepCount; s++) {
    const frac = s / grandStepCount;
    const stepW = 7.4 + s * 0.24;
    const stepH = 0.34;
    const stepD = 0.62;
    const stGeo = new THREE.BoxGeometry(stepW, stepH + 0.4, stepD);
    applyWorldBoxUVs(stGeo, 5.8);
    const stMesh = new THREE.Mesh(stGeo, s % 2 === 0 ? stoneMat : darkStoneMat);
    stMesh.position.set(0, terraceTopY - stepH * (s + 0.5) - 0.2, 8.2 + s * 0.56);
    stMesh.castShadow = true;
    stMesh.receiveShadow = true;
    citGroup.add(stMesh);
    disposables.push(stGeo);

    // Cheek balustrade blocks stepping smoothly down each side of the staircase
    if (s % 2 === 0) {
      const ckGeo = new THREE.BoxGeometry(0.68, 1.15, 1.25);
      applyWorldBoxUVs(ckGeo, 4.8);
      for (const side of [-1, 1]) {
        const ck = new THREE.Mesh(ckGeo, darkStoneMat);
        ck.position.set(side * (stepW * 0.5 + 0.32), terraceTopY - frac * 1.9 + 0.22, 8.35 + s * 0.56);
        ck.castShadow = true;
        citGroup.add(ck);
      }
      disposables.push(ckGeo);
    }
  }

  // 2. Towering Gothic Cathedral Nave + Steep Dark Slate Roof + Roof Flèche Spirelet
  const naveFrontZ = 0.6;
  const naveDepth = 10.2;
  const facadeShape = new THREE.Shape();
  facadeShape.moveTo(-5.9, 0);
  facadeShape.lineTo(5.9, 0);
  facadeShape.lineTo(5.9, 11.6);
  facadeShape.lineTo(0, 17.2);
  facadeShape.lineTo(-5.9, 11.6);
  facadeShape.closePath();

  const facadeGeo = new THREE.ExtrudeGeometry(facadeShape, {
    depth: naveDepth,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.12,
    bevelSegments: 3,
  });
  facadeGeo.translate(0, terraceTopY - 0.05, naveFrontZ - naveDepth);
  applyWorldBoxUVs(facadeGeo, 8.2);
  const facadeMesh = new THREE.Mesh(facadeGeo, stoneMat);
  facadeMesh.castShadow = true;
  facadeMesh.receiveShadow = true;
  citGroup.add(facadeMesh);

  // Steep pitched dark slate roof overhanging behind the stone gable + gilded ridge crest
  const slateRoofMat = new THREE.MeshStandardMaterial({
    map: pbr.stone.albedo,
    normalMap: pbr.stone.normal,
    normalScale: new THREE.Vector2(1.2, 1.2),
    color: 0x353c48,
    roughness: 0.72,
    metalness: 0.18,
  });
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-6.35, 11.2);
  roofShape.lineTo(0, 17.45);
  roofShape.lineTo(6.35, 11.2);
  roofShape.lineTo(5.95, 10.85);
  roofShape.lineTo(0, 16.65);
  roofShape.lineTo(-5.95, 10.85);
  roofShape.closePath();
  const citRoofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: naveDepth - 0.4, bevelEnabled: false });
  citRoofGeo.translate(0, terraceTopY - 0.05, naveFrontZ - naveDepth + 0.12);
  applyWorldBoxUVs(citRoofGeo, 6.5);
  const citRoofMesh = new THREE.Mesh(citRoofGeo, slateRoofMat);
  citRoofMesh.castShadow = true;
  citGroup.add(citRoofMesh);

  // Ornate gilded gable finial & slender central roof flèche spirelet
  const ridgeFinialGeo = new THREE.CylinderGeometry(0.06, 0.14, 2.6, 8);
  const gableFinial = new THREE.Mesh(ridgeFinialGeo, brushedGoldMat);
  gableFinial.position.set(0, terraceTopY + 18.2, naveFrontZ - 0.1);
  citGroup.add(gableFinial);

  const flecheShaftGeo = new THREE.CylinderGeometry(0.32, 0.46, 3.4, 8);
  const flecheSpireGeo = new THREE.ConeGeometry(0.42, 4.2, 8);
  const flecheShaft = new THREE.Mesh(flecheShaftGeo, darkStoneMat);
  flecheShaft.position.set(0, terraceTopY + 18.0, -4.5);
  const flecheSpire = new THREE.Mesh(flecheSpireGeo, slateRoofMat);
  flecheSpire.position.set(0, terraceTopY + 21.7, -4.5);
  citGroup.add(flecheShaft, flecheSpire);

  // 3. Flanking Crenellated Side Aisle Wings with Glowing Gothic Lancet Stained-Glass Windows
  const wingGeo = new THREE.BoxGeometry(3.8, 9.2, 7.8);
  applyWorldBoxUVs(wingGeo, 7.2);
  const merlonGeo = new THREE.BoxGeometry(0.75, 0.72, 0.56);
  applyWorldBoxUVs(merlonGeo, 4.0);

  const lancetGlassMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: 0xffa638,
    emissiveIntensity: 1.55,
    roughness: 0.24,
    metalness: 0.1,
  });
  const lancetShape = new THREE.Shape();
  lancetShape.moveTo(-0.54, 0);
  lancetShape.lineTo(-0.54, 2.95);
  lancetShape.quadraticCurveTo(-0.46, 3.85, 0, 4.35);
  lancetShape.quadraticCurveTo(0.46, 3.85, 0.54, 2.95);
  lancetShape.lineTo(0.54, 0);
  lancetShape.closePath();
  const lancetGlassGeo = new THREE.ShapeGeometry(lancetShape, 16);

  const lancetFrameShape = new THREE.Shape();
  lancetFrameShape.moveTo(-0.74, -0.14);
  lancetFrameShape.lineTo(-0.74, 3.0);
  lancetFrameShape.quadraticCurveTo(-0.62, 4.05, 0, 4.62);
  lancetFrameShape.quadraticCurveTo(0.62, 4.05, 0.74, 3.0);
  lancetFrameShape.lineTo(0.74, -0.14);
  lancetFrameShape.closePath();
  lancetFrameShape.holes.push(lancetShape);
  const lancetFrameGeo = new THREE.ExtrudeGeometry(lancetFrameShape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  applyWorldBoxUVs(lancetFrameGeo, 4.5);

  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(wingGeo, stoneMat);
    wing.position.set(side * 7.6, terraceTopY + 4.55, -3.7);
    wing.castShadow = true;
    wing.receiveShadow = true;
    citGroup.add(wing);

    for (let m = 0; m < 3; m++) {
      const merl = new THREE.Mesh(merlonGeo, darkStoneMat);
      merl.position.set(side * (6.4 + m * 1.2), terraceTopY + 9.48, 0.0);
      citGroup.add(merl);
    }

    const lg = new THREE.Mesh(lancetGlassGeo, lancetGlassMat);
    lg.position.set(side * 7.6, terraceTopY + 2.5, 0.24);
    citGroup.add(lg);

    const lf = new THREE.Mesh(lancetFrameGeo, darkStoneMat);
    lf.position.set(side * 7.6, terraceTopY + 2.5, 0.08);
    citGroup.add(lf);
  }

  // 4. Four Multi-Stepped Gothic Stone Buttresses with Drip Ledges & Spire Pinnacles
  const buttressMainGeo = new THREE.BoxGeometry(0.96, 12.2, 1.38);
  applyWorldBoxUVs(buttressMainGeo, 6.4);
  const buttressLedgeGeo = new THREE.BoxGeometry(1.18, 0.34, 1.62);
  applyWorldBoxUVs(buttressLedgeGeo, 5.2);
  const buttressCapGeo = new THREE.ConeGeometry(0.74, 2.35, 4);
  buttressCapGeo.rotateY(Math.PI / 4);
  applyWorldBoxUVs(buttressCapGeo, 5.0);
  const pinFinialGeo = new THREE.SphereGeometry(0.11, 8, 8);

  for (const bx of [-5.85, -3.62, 3.62, 5.85]) {
    const isInner = Math.abs(bx) < 4.5;
    const hScale = isInner ? 1.06 : 0.94;
    const bz = isInner ? naveFrontZ + 0.36 : naveFrontZ + 0.16;
    const bMesh = new THREE.Mesh(buttressMainGeo, darkStoneMat);
    bMesh.position.set(bx, terraceTopY + 6.0 * hScale, bz);
    bMesh.scale.y = hScale;
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    citGroup.add(bMesh);

    for (const ly of [4.8, 8.6, 12.0 * hScale]) {
      const ledge = new THREE.Mesh(buttressLedgeGeo, stoneMat);
      ledge.position.set(bx, terraceTopY + ly, bz + 0.04);
      citGroup.add(ledge);
    }

    const bCap = new THREE.Mesh(buttressCapGeo, darkStoneMat);
    bCap.position.set(bx, terraceTopY + 12.1 * hScale + 1.18, bz);
    bCap.castShadow = true;
    citGroup.add(bCap);

    const pf = new THREE.Mesh(pinFinialGeo, brushedGoldMat);
    pf.position.set(bx, terraceTopY + 12.1 * hScale + 2.42, bz);
    citGroup.add(pf);
  }

  // 5. ULTRA-DETAILED PHOTOREALISTIC GOTHIC ENTRANCE PORTAL
  //    3-Step Carved Stoop + 3-Order Recessed Pointed Archivolts + 6 Fluted Jamb Colonnettes +
  //    Carved Stone Gablet (Wimperg) + Tympanum Sunburst Medallion + Central Trumeau Pillar +
  //    Twin Solid Oak Double Doors (PBR planks/panels) + 6 Forged-Iron Fleur-de-Lis Strap Hinges +
  //    Twin Brushed-Gold Ring Knockers + Twin Hanging Wrought-Iron Wall Sconce Lanterns!
  const portalBaseY = terraceTopY + 0.54;

  // 3-step stone entrance stoop elevating the cathedral doors above the main bastion deck
  for (let ps = 0; ps < 3; ps++) {
    const pStepGeo = new THREE.BoxGeometry(7.0 - ps * 0.65, 0.20, 2.3 - ps * 0.42);
    applyWorldBoxUVs(pStepGeo, 5.4);
    const pStep = new THREE.Mesh(pStepGeo, ps === 2 ? darkStoneMat : stoneMat);
    pStep.position.set(0, terraceTopY + 0.09 + ps * 0.18, naveFrontZ + 1.35 - ps * 0.22);
    pStep.castShadow = true;
    pStep.receiveShadow = true;
    citGroup.add(pStep);
    disposables.push(pStepGeo);
  }

  // Helper to create a carved pointed Gothic arch molding band (outer contour - inner contour)
  const buildPointedArchivolt = (
    outerW: number,
    innerW: number,
    springH: number,
    outerApexH: number,
    innerApexH: number,
    depth: number,
    zStart: number,
    mat: THREE.Material
  ) => {
    const sh = new THREE.Shape();
    sh.moveTo(-outerW, 0);
    sh.lineTo(-outerW, springH);
    sh.quadraticCurveTo(-outerW * 0.88, outerApexH * 0.86, 0, outerApexH);
    sh.quadraticCurveTo(outerW * 0.88, outerApexH * 0.86, outerW, springH);
    sh.lineTo(outerW, 0);
    sh.lineTo(innerW, 0);
    sh.lineTo(innerW, springH - 0.06);
    sh.quadraticCurveTo(innerW * 0.88, innerApexH * 0.86, 0, innerApexH);
    sh.quadraticCurveTo(-innerW * 0.88, innerApexH * 0.86, -innerW, springH - 0.06);
    sh.lineTo(-innerW, 0);
    sh.closePath();

    const geo = new THREE.ExtrudeGeometry(sh, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.045,
      bevelSegments: 2,
      curveSegments: 24,
    });
    geo.translate(0, portalBaseY, zStart);
    applyWorldBoxUVs(geo, 5.2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    citGroup.add(mesh);
    disposables.push(geo);
  };

  // 3 stepped concentric Gothic stone archivolts creating deep architectural shadow relief
  buildPointedArchivolt(3.05, 2.54, 3.72, 6.55, 6.02, 0.56, naveFrontZ + 0.92, stoneMat);
  buildPointedArchivolt(2.58, 2.12, 3.68, 6.06, 5.56, 0.54, naveFrontZ + 0.50, darkStoneMat);
  buildPointedArchivolt(2.16, 1.72, 3.62, 5.60, 5.14, 0.48, naveFrontZ + 0.14, stoneMat);

  // 6 Fluted Carved Jamb Colonnettes (3 per side stepping inward with plinths & capitals)
  const jambColGeo = new THREE.CylinderGeometry(0.115, 0.135, 3.45, 12);
  const jambCapGeo = new THREE.BoxGeometry(0.32, 0.24, 0.32);
  const jambPlinthGeo = new THREE.BoxGeometry(0.36, 0.34, 0.36);
  const jambSteps = [
    { x: 2.74, z: naveFrontZ + 1.24 },
    { x: 2.32, z: naveFrontZ + 0.84 },
    { x: 1.90, z: naveFrontZ + 0.46 },
  ];
  for (const side of [-1, 1]) {
    for (const js of jambSteps) {
      const col = new THREE.Mesh(jambColGeo, darkStoneMat);
      col.position.set(side * js.x, portalBaseY + 1.85, js.z);
      col.castShadow = true;
      citGroup.add(col);

      const plinth = new THREE.Mesh(jambPlinthGeo, stoneMat);
      plinth.position.set(side * js.x, portalBaseY + 0.17, js.z);
      citGroup.add(plinth);

      const cap = new THREE.Mesh(jambCapGeo, stoneMat);
      cap.position.set(side * js.x, portalBaseY + 3.62, js.z);
      citGroup.add(cap);
    }
  }

  // Carved Triangular Stone Gablet (Wimperg) crowning the portal arch + sculpted gold crest
  const gabletShape = new THREE.Shape();
  gabletShape.moveTo(-3.26, 3.65);
  gabletShape.lineTo(0, 7.65);
  gabletShape.lineTo(3.26, 3.65);
  gabletShape.lineTo(2.85, 3.65);
  gabletShape.lineTo(0, 7.12);
  gabletShape.lineTo(-2.85, 3.65);
  gabletShape.closePath();
  const gabletGeo = new THREE.ExtrudeGeometry(gabletShape, {
    depth: 0.38,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.04,
    bevelSegments: 2,
  });
  gabletGeo.translate(0, portalBaseY, naveFrontZ + 1.22);
  applyWorldBoxUVs(gabletGeo, 5.0);
  const gabletMesh = new THREE.Mesh(gabletGeo, darkStoneMat);
  gabletMesh.castShadow = true;
  citGroup.add(gabletMesh);

  const gabletFinial = new THREE.Mesh(pinFinialGeo, brushedGoldMat);
  gabletFinial.scale.setScalar(1.45);
  gabletFinial.position.set(0, portalBaseY + 7.82, naveFrontZ + 1.40);
  citGroup.add(gabletFinial);

  // Heavy Carved Stone Lintel Beam + Recessed Tympanum Arch + Gilded Sunburst Medallion
  const lintelGeo = new THREE.BoxGeometry(3.85, 0.36, 0.52);
  applyWorldBoxUVs(lintelGeo, 4.6);
  const lintel = new THREE.Mesh(lintelGeo, darkStoneMat);
  lintel.position.set(0, portalBaseY + 3.66, naveFrontZ + 0.34);
  lintel.castShadow = true;
  citGroup.add(lintel);

  const tympShape = new THREE.Shape();
  tympShape.moveTo(-1.76, 3.74);
  tympShape.quadraticCurveTo(-1.54, 4.62, 0, 5.18);
  tympShape.quadraticCurveTo(1.54, 4.62, 1.76, 3.74);
  tympShape.closePath();
  const tympGeo = new THREE.ExtrudeGeometry(tympShape, { depth: 0.24, bevelEnabled: false });
  tympGeo.translate(0, portalBaseY, naveFrontZ + 0.06);
  applyWorldBoxUVs(tympGeo, 4.4);
  const tympMesh = new THREE.Mesh(tympGeo, darkStoneMat);
  citGroup.add(tympMesh);

  // Ornate Gilded Gothic Quatrefoil / Sunburst Relief Medallion set into the stone tympanum
  const tympRingGeo = new THREE.TorusGeometry(0.46, 0.055, 10, 28);
  const tympRing = new THREE.Mesh(tympRingGeo, brushedGoldMat);
  tympRing.position.set(0, portalBaseY + 4.38, naveFrontZ + 0.33);
  citGroup.add(tympRing);

  const tympCoreGeo = new THREE.OctahedronGeometry(0.18, 0);
  const tympCore = new THREE.Mesh(tympCoreGeo, brushedGoldMat);
  tympCore.position.set(0, portalBaseY + 4.38, naveFrontZ + 0.35);
  citGroup.add(tympCore);

  const tympRayGeo = new THREE.BoxGeometry(0.05, 0.86, 0.05);
  for (let r = 0; r < 4; r++) {
    const ray = new THREE.Mesh(tympRayGeo, brushedGoldMat);
    ray.position.set(0, portalBaseY + 4.38, naveFrontZ + 0.33);
    ray.rotation.z = (r / 4) * Math.PI;
    citGroup.add(ray);
  }

  // Central Carved Stone Trumeau Pillar dividing the twin oak cathedral doors
  const trumeauGeo = new THREE.BoxGeometry(0.30, 3.55, 0.42);
  applyWorldBoxUVs(trumeauGeo, 4.2);
  const trumeau = new THREE.Mesh(trumeauGeo, darkStoneMat);
  trumeau.position.set(0, portalBaseY + 1.78, naveFrontZ + 0.34);
  trumeau.castShadow = true;
  citGroup.add(trumeau);

  const trumeauCapGeo = new THREE.BoxGeometry(0.46, 0.24, 0.54);
  const trumeauCap = new THREE.Mesh(trumeauCapGeo, stoneMat);
  trumeauCap.position.set(0, portalBaseY + 3.44, naveFrontZ + 0.35);
  citGroup.add(trumeauCap);

  // TWIN SOLID CARVED OAK CATHEDRAL DOUBLE DOORS (Photorealistic PBR Planks + Recessed Panels)
  const oakDoorMat = new THREE.MeshStandardMaterial({
    map: pbr.cathedralDoor.albedo,
    normalMap: pbr.cathedralDoor.normal,
    normalScale: new THREE.Vector2(1.85, 1.85),
    roughnessMap: pbr.cathedralDoor.roughness,
    roughness: 0.78,
    metalness: 0.08,
  });

  const doorLeafGeo = new THREE.BoxGeometry(1.54, 3.56, 0.22);
  const doorStileVGeo = new THREE.BoxGeometry(0.11, 3.56, 0.06);
  const strapMainGeo = new THREE.BoxGeometry(1.24, 0.10, 0.045);
  const strapTipGeo = new THREE.BoxGeometry(0.22, 0.22, 0.045);
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.24, 8);
  const studGeo = new THREE.SphereGeometry(0.026, 8, 6);
  const knockerPlateGeo = new THREE.CylinderGeometry(0.15, 0.17, 0.045, 16);
  knockerPlateGeo.rotateX(Math.PI / 2);
  const knockerRingGeo = new THREE.TorusGeometry(0.115, 0.024, 10, 22);

  for (const side of [-1, 1]) {
    const leafX = side * 0.92;
    const leafZ = naveFrontZ + 0.20;

    const leaf = new THREE.Mesh(doorLeafGeo, oakDoorMat);
    leaf.position.set(leafX, portalBaseY + 1.78, leafZ);
    leaf.castShadow = true;
    leaf.receiveShadow = true;
    citGroup.add(leaf);

    // 3D raised oak meeting stile molding along inner & outer vertical edges
    for (const edgeSide of [-1, 1]) {
      const stile = new THREE.Mesh(doorStileVGeo, leatherMat);
      stile.position.set(leafX + edgeSide * 0.71, portalBaseY + 1.78, leafZ + 0.11);
      citGroup.add(stile);
    }

    // 3 Ornate Forged-Iron Strap Hinges per door leaf with fleur-de-lis diamond tips & iron rivets
    const hingeYs = [0.62, 1.78, 2.94];
    for (const hy of hingeYs) {
      const strap = new THREE.Mesh(strapMainGeo, forgedIronMat);
      strap.position.set(leafX + side * 0.11, portalBaseY + hy, leafZ + 0.13);
      strap.castShadow = true;
      citGroup.add(strap);

      const tip = new THREE.Mesh(strapTipGeo, forgedIronMat);
      tip.position.set(leafX - side * 0.50, portalBaseY + hy, leafZ + 0.135);
      tip.rotation.z = Math.PI / 4;
      citGroup.add(tip);

      const barrel = new THREE.Mesh(hingeBarrelGeo, forgedIronMat);
      barrel.position.set(leafX + side * 0.73, portalBaseY + hy, leafZ + 0.14);
      citGroup.add(barrel);

      for (let st = 0; st < 4; st++) {
        const stud = new THREE.Mesh(studGeo, brushedGoldMat);
        stud.position.set(leafX + side * (0.58 - st * 0.34), portalBaseY + hy, leafZ + 0.155);
        citGroup.add(stud);
      }
    }

    // Sculpted Forged-Iron Rosette Backplate + Heavy Brushed-Gold Ring Knocker
    const knockerX = leafX - side * 0.44;
    const knockerY = portalBaseY + 1.44;
    const kPlate = new THREE.Mesh(knockerPlateGeo, forgedIronMat);
    kPlate.position.set(knockerX, knockerY, leafZ + 0.13);
    citGroup.add(kPlate);

    const kRing = new THREE.Mesh(knockerRingGeo, brushedGoldMat);
    kRing.position.set(knockerX, knockerY - 0.11, leafZ + 0.17);
    kRing.rotation.x = 0.22;
    citGroup.add(kRing);
  }

  // Twin Hanging Wrought-Iron Wall Sconce Lanterns framing the cathedral portal
  const sconceBracketGeo = new THREE.BoxGeometry(0.10, 0.10, 0.65);
  const sconceCageGeo = new THREE.CylinderGeometry(0.18, 0.13, 0.44, 6, 1, true);
  const sconceCoreGeo = new THREE.CylinderGeometry(0.12, 0.09, 0.34, 8);
  const sconceCapGeo = new THREE.ConeGeometry(0.24, 0.24, 6);
  for (const side of [-1, 1]) {
    const sx = side * 3.36;
    const sy = portalBaseY + 3.05;
    const sz = naveFrontZ + 1.52;
    const bracket = new THREE.Mesh(sconceBracketGeo, forgedIronMat);
    bracket.position.set(sx, sy + 0.26, sz - 0.22);
    citGroup.add(bracket);

    const sCap = new THREE.Mesh(sconceCapGeo, forgedIronMat);
    sCap.position.set(sx, sy + 0.18, sz + 0.08);
    citGroup.add(sCap);

    const sCage = new THREE.Mesh(sconceCageGeo, forgedIronMat);
    sCage.position.set(sx, sy - 0.12, sz + 0.08);
    citGroup.add(sCage);

    const sCore = new THREE.Mesh(sconceCoreGeo, lanternGlassMat);
    sCore.position.set(sx, sy - 0.12, sz + 0.08);
    citGroup.add(sCore);
  }

  // Dedicated warm golden candlelight bathing the carved entrance portal & oak doors
  const portalDoorLight = new VirtualPointLight(0xffaa44, 6.4, 18, 1.6);
  portalDoorLight.position.set(0, portalBaseY + 2.8, naveFrontZ + 2.6);
  citGroup.add(portalDoorLight);

  // 6. King's Gallery Blind Arcade spanning horizontally between the Portal & Rose Window
  const galleryLedgeGeo = new THREE.BoxGeometry(11.6, 0.30, 0.62);
  applyWorldBoxUVs(galleryLedgeGeo, 6.2);
  const galleryLower = new THREE.Mesh(galleryLedgeGeo, darkStoneMat);
  galleryLower.position.set(0, terraceTopY + 8.35, naveFrontZ + 0.26);
  const galleryUpper = new THREE.Mesh(galleryLedgeGeo, darkStoneMat);
  galleryUpper.position.set(0, terraceTopY + 9.68, naveFrontZ + 0.26);
  citGroup.add(galleryLower, galleryUpper);

  const galleryColGeo = new THREE.CylinderGeometry(0.085, 0.095, 1.25, 10);
  for (let gc = -4; gc <= 4; gc++) {
    if (Math.abs(gc) <= 1) continue; // Keep clear for the proud carved portal gablet apex
    const col = new THREE.Mesh(galleryColGeo, stoneMat);
    col.position.set(gc * 1.18, terraceTopY + 9.02, naveFrontZ + 0.32);
    citGroup.add(col);
  }

  // 7. Monumental Glowing Stained-Glass Rose Window recessed in carved stone tracery ring
  const roseY = terraceTopY + 12.15;
  const roseGeo = new THREE.CircleGeometry(2.48, 42);
  const roseMat = new THREE.MeshStandardMaterial({
    map: pbr.roseWindow,
    emissiveMap: pbr.roseWindow,
    emissive: 0xffb84d,
    emissiveIntensity: 1.65,
    roughness: 0.28,
  });
  const roseMesh = new THREE.Mesh(roseGeo, roseMat);
  roseMesh.position.set(0, roseY, naveFrontZ + 0.14);
  citGroup.add(roseMesh);

  const roseFrameGeo = new THREE.TorusGeometry(2.58, 0.28, 14, 42);
  const roseFrame = new THREE.Mesh(roseFrameGeo, darkStoneMat);
  roseFrame.position.set(0, roseY, naveFrontZ + 0.12);
  citGroup.add(roseFrame);

  const roseOuterRingGeo = new THREE.TorusGeometry(2.86, 0.14, 12, 42);
  const roseOuterRing = new THREE.Mesh(roseOuterRingGeo, stoneMat);
  roseOuterRing.position.set(0, roseY, naveFrontZ + 0.22);
  citGroup.add(roseOuterRing);

  // 8. Twin Soaring 16-Sided Gothic Bell Towers (29m Total Height!) with Belfry Windows & Slate Spires
  const towerPlinthGeo = new THREE.BoxGeometry(4.1, 4.8, 4.1);
  applyWorldBoxUVs(towerPlinthGeo, 6.8);
  const towerGeo = new THREE.CylinderGeometry(1.62, 1.92, 15.2, 16);
  applyWorldBoxUVs(towerGeo, 7.6);
  const towerBandGeo = new THREE.TorusGeometry(1.82, 0.18, 10, 24);
  towerBandGeo.rotateX(Math.PI / 2);
  const towerCrownGeo = new THREE.CylinderGeometry(2.04, 1.72, 0.85, 16);
  applyWorldBoxUVs(towerCrownGeo, 6.0);
  const spireGeo = new THREE.ConeGeometry(1.94, 8.2, 16);
  applyWorldBoxUVs(spireGeo, 6.5);
  const belfryWinGeo = new THREE.BoxGeometry(0.62, 2.15, 0.14);

  for (const side of [-1, 1]) {
    const tx = side * 7.15;
    const tz = -1.65;

    const plinth = new THREE.Mesh(towerPlinthGeo, darkStoneMat);
    plinth.position.set(tx, terraceTopY + 2.35, tz);
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    citGroup.add(plinth);

    const tw = new THREE.Mesh(towerGeo, stoneMat);
    tw.position.set(tx, terraceTopY + 11.4, tz);
    tw.castShadow = true;
    tw.receiveShadow = true;
    citGroup.add(tw);

    for (const bandY of [5.2, 10.0, 14.8, 18.6]) {
      const band = new THREE.Mesh(towerBandGeo, darkStoneMat);
      band.position.set(tx, terraceTopY + bandY, tz);
      citGroup.add(band);
    }

    const crown = new THREE.Mesh(towerCrownGeo, darkStoneMat);
    crown.position.set(tx, terraceTopY + 19.1, tz);
    crown.castShadow = true;
    citGroup.add(crown);

    // Warm illuminated Gothic belfry lancet slots ringing the upper bell chamber
    for (let bw = 0; bw < 4; bw++) {
      const ba = (bw / 4) * Math.PI * 2;
      const bWin = new THREE.Mesh(belfryWinGeo, lancetGlassMat);
      bWin.position.set(
        tx + Math.sin(ba) * 1.66,
        terraceTopY + 16.8,
        tz + Math.cos(ba) * 1.66
      );
      bWin.rotation.y = ba;
      citGroup.add(bWin);
    }

    const sp = new THREE.Mesh(spireGeo, slateRoofMat);
    sp.position.set(tx, terraceTopY + 23.5, tz);
    sp.castShadow = true;
    citGroup.add(sp);

    const spFin = new THREE.Mesh(ridgeFinialGeo, brushedGoldMat);
    spFin.scale.setScalar(0.85);
    spFin.position.set(tx, terraceTopY + 28.4, tz);
    citGroup.add(spFin);
  }

  // 9. Four Blazing Gothic Iron Braziers framing the Grand Staircase & Terrace Overlook
  const citBraz1 = createIronBrazier(forgedIronMat, 1.15, 8.1, fireMaterials, smokeMaterials, disposables);
  citBraz1.group.position.set(-4.05, terraceTopY + 1.62, 7.75);
  const citBraz2 = createIronBrazier(forgedIronMat, 1.15, 11.4, fireMaterials, smokeMaterials, disposables);
  citBraz2.group.position.set(4.05, terraceTopY + 1.62, 7.75);
  const citBraz3 = createIronBrazier(forgedIronMat, 1.0, 14.7, fireMaterials, smokeMaterials, disposables);
  citBraz3.group.position.set(-10.05, terraceTopY + 1.62, 7.75);
  const citBraz4 = createIronBrazier(forgedIronMat, 1.0, 17.2, fireMaterials, smokeMaterials, disposables);
  citBraz4.group.position.set(10.05, terraceTopY + 1.62, 7.75);
  citGroup.add(citBraz1.group, citBraz2.group, citBraz3.group, citBraz4.group);

  const citLight = new VirtualPointLight(0xffbe5c, 9.6, 44, 1.35);
  citLight.position.set(0, terraceTopY + 10.5, 4.8);
  citGroup.add(citLight);

  disposables.push(
    terraceGeo,
    terraceTrimGeo,
    frontParapetGeo,
    frontParapetCapGeo,
    sideParapetGeo,
    cornerPostGeo,
    facadeGeo,
    slateRoofMat,
    citRoofGeo,
    ridgeFinialGeo,
    flecheShaftGeo,
    flecheSpireGeo,
    wingGeo,
    merlonGeo,
    lancetGlassMat,
    lancetGlassGeo,
    lancetFrameGeo,
    buttressMainGeo,
    buttressLedgeGeo,
    buttressCapGeo,
    pinFinialGeo,
    jambColGeo,
    jambCapGeo,
    jambPlinthGeo,
    gabletGeo,
    lintelGeo,
    tympGeo,
    tympRingGeo,
    tympCoreGeo,
    tympRayGeo,
    trumeauGeo,
    trumeauCapGeo,
    oakDoorMat,
    doorLeafGeo,
    doorStileVGeo,
    strapMainGeo,
    strapTipGeo,
    hingeBarrelGeo,
    studGeo,
    knockerPlateGeo,
    knockerRingGeo,
    sconceBracketGeo,
    sconceCageGeo,
    sconceCoreGeo,
    sconceCapGeo,
    galleryLedgeGeo,
    galleryColGeo,
    roseGeo,
    roseMat,
    roseFrameGeo,
    roseOuterRingGeo,
    towerPlinthGeo,
    towerGeo,
    towerBandGeo,
    towerCrownGeo,
    spireGeo,
    belfryWinGeo
  );
  registerLandmark('hobbies', citGroup, citPos, 22.0, 10.5, 22.0, 0xffbe5c, citLight, 9.6, terraceTopY + 0.08, 0.92);

  // =========================================================================
  // 8 CINEMATIC 3D CAMERA KEYFRAMES ALONG THE RIVER VALLEY SPLINE
  // =========================================================================
  const cameraKeyframes: CameraKeyframe[] = [
    {
      // 00: Overview — Grand Establishing Vista Overlooking Sparkling River, Camp & Winding Valley
      chapterId: 'overview',
      progress: JOURNEY_STOPS[0].progress,
      position: new THREE.Vector3(4.8, 6.8, 14.2),
      lookAt: new THREE.Vector3(-2.6, 1.9, -11.5),
    },
    {
      // 01: Profile — Warm Cozy Framing Right Into the Furnished Pavilion, Rug, Campfire & Greatsword
      chapterId: 'me',
      progress: JOURNEY_STOPS[1].progress,
      position: new THREE.Vector3(0.4, 3.25, 2.35),
      lookAt: campPos.clone().add(new THREE.Vector3(-0.35, 1.55, -0.35)),
    },
    {
      // 02: Experiences — Dramatic Approach to the Swirling Ancient Rune Portal
      chapterId: 'experiences',
      progress: JOURNEY_STOPS[2].progress,
      position: new THREE.Vector3(1.2, 4.4, -17.5),
      lookAt: portalPos.clone().add(new THREE.Vector3(0, 3.4, 0)),
    },
    {
      // 03: Skills — Warm Heroic Framing Into the Open Timber-Framed Blacksmith Forge, Stone Hearth, Bellows & Anvil
      chapterId: 'skills',
      progress: JOURNEY_STOPS[3].progress,
      position: new THREE.Vector3(0.2, 4.35, -40.8),
      lookAt: forgePos.clone().add(new THREE.Vector3(0.0, 2.55, 0.0)),
    },
    {
      // 04: Education — Unobstructed Open-River Vista Framing the Full Yggdrasil World Tree & Sacred Well of Urd
      chapterId: 'education',
      progress: JOURNEY_STOPS[4].progress,
      position: new THREE.Vector3(-2.8, 6.2, -62.0),
      lookAt: grovePos.clone().add(new THREE.Vector3(0.0, 5.8, 0.0)),
    },
    {
      // 05: Projects — Elevated Orbital View of the Hovering Astral Prism D20
      chapterId: 'projects',
      progress: JOURNEY_STOPS[5].progress,
      position: new THREE.Vector3(1.8, 5.8, -89.5),
      lookAt: prismPos.clone().add(new THREE.Vector3(0, 4.5, 0)),
    },
    {
      // 06: Languages — Sweeping 3/4 River Vista of the Bank-to-Bank 3-Arch Lantern Bridge
      chapterId: 'languages',
      progress: JOURNEY_STOPS[6].progress,
      position: new THREE.Vector3(bridgeX - 8.2, 5.2, -108.5),
      lookAt: bridgePos.clone().add(new THREE.Vector3(1.2, 2.8, 0)),
    },
    {
      // 07: Hobbies — Heroic Finale Ascent Framing the Grand Belvedere, Carved Entrance Portal & Soaring Bell Towers
      chapterId: 'hobbies',
      progress: JOURNEY_STOPS[7].progress,
      position: new THREE.Vector3(-6.4, 10.6, -132.5),
      lookAt: citPos.clone().add(new THREE.Vector3(0.4, 9.2, -0.4)),
    },
  ];

  // =========================================================================
  // PHYSICAL SOLID COLLIDERS FOR ALL 7 HERO LANDMARKS (ZERO CLIPPING)
  // =========================================================================
  const colliders: WorldCollider[] = [];

  // 01. River Camp: Commander's Pavilion tent footprint, stone campfire ring & greatsword boulder
  colliders.push(
    createLocalCircleCollider(campPos.x, campPos.z, 0, -1.55, -1.15, 2.55), // Pavilion tent
    createLocalCircleCollider(campPos.x, campPos.z, 0, 1.45, 0.95, 1.15),   // Campfire + tripod cauldron
    createLocalCircleCollider(campPos.x, campPos.z, 0, 2.55, -1.25, 0.95)   // Greatsword boulder & supply crates
  );

  // 02. Ancient Rune Portal: Twin carved stone archway monolith piers (walkable center gap!)
  colliders.push(
    createLocalCircleCollider(portalPos.x, portalPos.z, -0.62, -2.55, 0, 1.2),
    createLocalCircleCollider(portalPos.x, portalPos.z, -0.62, 2.55, 0, 1.2),
    createLocalCircleCollider(portalPos.x, portalPos.z, -0.62, -4.4, 1.3, 0.72),
    createLocalCircleCollider(portalPos.x, portalPos.z, -0.62, 4.4, 1.3, 0.72)
  );

  // 03. Adamantine Blacksmith Forge: Stone hearth furnace, bellows, anvil stump, barrel, coal & corner posts
  colliders.push(
    createLocalObbCollider(forgePos.x, forgePos.z, 0.78, 0, -2.25, 1.85, 1.15),   // Stone hearth & chimney
    createLocalCircleCollider(forgePos.x, forgePos.z, 0.78, -2.38, -1.9, 1.05),   // Bellows frame
    createLocalCircleCollider(forgePos.x, forgePos.z, 0.78, 0.22, 0.42, 0.85),    // Anvil & oak stump
    createLocalCircleCollider(forgePos.x, forgePos.z, 0.78, 2.25, -0.55, 0.65),   // Quenching barrel
    createLocalObbCollider(forgePos.x, forgePos.z, 0.78, 2.55, -2.15, 0.85, 0.75),// Coal bunker
    createLocalObbCollider(forgePos.x, forgePos.z, 0.78, -3.1, 0.65, 0.55, 1.15), // Weapon rack
    createLocalCircleCollider(forgePos.x, forgePos.z, 0.78, -3.6, -2.8, 0.36),    // Timber corner posts
    createLocalCircleCollider(forgePos.x, forgePos.z, 0.78, 3.6, -2.8, 0.36),
    createLocalCircleCollider(forgePos.x, forgePos.z, 0.78, -3.6, 2.5, 0.36),
    createLocalCircleCollider(forgePos.x, forgePos.z, 0.78, 3.6, 2.5, 0.36)
  );

  // 04. Emerald Grove (Yggdrasil): Massive braided World Tree trunk, Well of Urd & 5 standing menhirs
  colliders.push(
    { type: 'circle', x: grovePos.x, z: grovePos.z, radius: 1.95 }, // Yggdrasil braided trunk
    { type: 'circle', x: grovePos.x - 3.3, z: grovePos.z + 3.2, radius: 1.75 } // Sacred Well of Urd
  );
  for (let s = 0; s < 5; s++) {
    const a = (s / 5) * Math.PI * 2 + 0.38;
    const dist = 5.5 + (s % 2) * 0.9;
    colliders.push({
      type: 'circle',
      x: grovePos.x + Math.cos(a) * dist,
      z: grovePos.z + Math.sin(a) * dist,
      radius: 0.68,
    });
  }

  // 05. Astral Prism D20 Sanctuary: Central carved pedestal & 4 flanking stone columns
  colliders.push({ type: 'circle', x: prismPos.x, z: prismPos.z, radius: 1.65 });
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * 0.72 + (i / 3) * Math.PI * 0.85;
    colliders.push({
      type: 'circle',
      x: prismPos.x + Math.cos(a) * 4.5,
      z: prismPos.z + Math.sin(a) * 4.5,
      radius: 0.64,
    });
  }

  // 06. Lantern Bridge: Solid North & South stone parapets keeping walkers safely on the wide arched deck
  colliders.push(
    { type: 'obb', cx: bridgePos.x, cz: bridgePos.z - (bridgeWidth * 0.5 - 0.16), hx: bridgeHalfSpan - 0.15, hz: 0.22, rotY: 0 },
    { type: 'obb', cx: bridgePos.x, cz: bridgePos.z + (bridgeWidth * 0.5 - 0.16), hx: bridgeHalfSpan - 0.15, hz: 0.22, rotY: 0 }
  );

  // 07. High Citadel Belvedere: Cathedral nave + twin bell towers + terrace parapets + stair cheek walls
  // (Leaving the 7-step Grand Entrance Staircase and elevated flagstone terrace 100% walkable!)
  colliders.push(
    createLocalObbCollider(citPos.x, citPos.z, -0.48, 0, -4.5, 9.6, 5.2),      // Cathedral nave & twin towers
    createLocalObbCollider(citPos.x, citPos.z, -0.48, -7.1, 7.75, 3.3, 0.42),  // Front-left parapet
    createLocalObbCollider(citPos.x, citPos.z, -0.48, 7.1, 7.75, 3.3, 0.42),   // Front-right parapet
    createLocalObbCollider(citPos.x, citPos.z, -0.48, -10.15, -0.4, 0.42, 8.5),// West side parapet
    createLocalObbCollider(citPos.x, citPos.z, -0.48, 10.15, -0.4, 0.42, 8.5), // East side parapet
    createLocalObbCollider(citPos.x, citPos.z, -0.48, -4.55, 10.2, 0.45, 2.3), // Left staircase cheek wall
    createLocalObbCollider(citPos.x, citPos.z, -0.48, 4.55, 10.2, 0.45, 2.3)   // Right staircase cheek wall
  );

  // Collect all virtual landmark lights once & cache static world positions,
  // then drive a fixed 5-light GPU pool with the nearest active sources each frame.
  group.updateMatrixWorld(true);
  const virtualLights: VirtualPointLight[] = [];
  group.traverse((obj) => {
    if (obj instanceof VirtualPointLight && obj.intensity > 0) {
      obj.getWorldPosition(obj.worldPos);
      virtualLights.push(obj);
    }
  });

  const LIGHT_POOL_SIZE = 5;
  const pooledLights: THREE.PointLight[] = [];
  for (let i = 0; i < LIGHT_POOL_SIZE; i++) {
    const pl = new THREE.PointLight(0xffaa44, 0, 30, 1.5);
    group.add(pl);
    pooledLights.push(pl);
  }
  const topLights: (VirtualPointLight | null)[] = new Array(LIGHT_POOL_SIZE).fill(null);
  const topScores = new Float32Array(LIGHT_POOL_SIZE);

  let pulseEnergy = 0;

  return {
    group,
    landmarks,
    hitProxies,
    colliders,
    cameraKeyframes,

    applyFinish(finish: FinishConfig) {
      targetSacredOakColor.setHex(finish.sacredOakTintHex);
    },

    triggerPulse() {
      pulseEnergy = 1.0;
    },

    update({ elapsed, delta, cameraPos, hoveredId, activeId, magicIntensity, reducedMotion }) {
      const t = reducedMotion ? elapsed * 0.18 : elapsed;
      pulseEnergy = THREE.MathUtils.damp(pulseEnergy, 0, 3.0, delta);

      // Smoothly adapt Yggdrasil World Tree canopy & bioluminescent tendrils to current season
      const seasonLerp = 1 - Math.exp(-3.2 * delta);
      sacredCanopyMat.color.lerp(targetSacredOakColor, seasonLerp);
      yggVeinsUniforms.uTime.value = t;
      yggVeinsUniforms.uTint.value.copy(sacredCanopyMat.color);
      yggTendrilUniforms.uTime.value = t;
      yggTendrilUniforms.uTint.value.copy(sacredCanopyMat.color);
      yggSpringUniforms.uTime.value = t;
      yggVeilUniforms.uTime.value = t;
      yggWispUniforms.uTime.value = t;

      // Gently wave the Commander's Pavilion pennant banner & subtle lantern sway
      pennantMesh.rotation.y = -0.35 + Math.sin(t * 2.4) * 0.14;
      hangLantern.rotation.z = Math.sin(t * 1.35) * 0.045;
      hangLantern.rotation.x = Math.cos(t * 1.1) * 0.03;
      tentInteriorLight.intensity = 4.9 + Math.sin(t * 6.4) * 0.35 + Math.cos(t * 11.2) * 0.18;

      // Animate all live 3D burning flames & rising smoke plumes
      for (const fm of fireMaterials) {
        fm.uniforms.uTime.value = t;
        fm.uniforms.uIntensity.value = 0.95 + magicIntensity * 0.35 + pulseEnergy * 0.3;
      }
      for (const sm of smokeMaterials) {
        sm.uniforms.uTime.value = t;
      }

      // Animate swirling Rune Portal vortex & hovering glyph ring
      portalVortexUniforms.uTime.value = t;
      portalVortexUniforms.uMagic.value = magicIntensity;
      portalRuneRing.rotation.z = t * 0.38;

      // Animate living Adamantine Blacksmith Forge: crucible flow, breathing leather bellows, glowing coals, sparks & lantern
      lavaUniforms.uTime.value = t;
      forgeSparkUniforms.uTime.value = t;
      const bellowsCycle = 0.5 + 0.5 * Math.sin(t * 1.45);
      bellowsTopPivot.rotation.z = -0.16 + bellowsCycle * 0.14;
      bellowsPleats.scale.y = 0.62 + bellowsCycle * 0.42;
      glowingCoalMat.emissiveIntensity = 2.65 + bellowsCycle * 1.15 + Math.sin(t * 7.2) * 0.25;
      hotMetalMat.emissiveIntensity = 2.95 + Math.sin(t * 3.1) * 0.45;
      forgeLanternPivot.rotation.z = Math.sin(t * 1.55) * 0.055;
      forgeLanternPivot.rotation.x = Math.cos(t * 1.2) * 0.035;

      // Animate floating D&D Numbered D20 & 3 counter-rotating gilded armillary rings
      relicGroup.position.y = 4.65 + Math.sin(t * 1.45) * 0.24;
      d20Rig.rotation.y = t * 0.42;
      d20Rig.rotation.x = Math.sin(t * 0.55) * 0.52;
      d20Rig.rotation.z = Math.cos(t * 0.36) * 0.26;
      armRing1.rotation.y = t * 0.62;
      armRing1.rotation.z = Math.sin(t * 0.4) * 0.35;
      armRing2.rotation.x = -t * 0.48;
      armRing2.rotation.z = t * 0.25;
      armRing3.rotation.y = -t * 0.34;
      armRing3.rotation.x = Math.cos(t * 0.35) * 0.42;

      // Animate each landmark's FLAT ground rune halo (rotation.y!) & dynamic flickering point light
      for (let i = 0; i < landmarks.length; i++) {
        const lm = landmarks[i];
        const isHot = lm.id === hoveredId || lm.id === activeId;
        lm.auraMesh.rotation.y = t * (isHot ? 0.45 : 0.14);
        const targetOpacity = lm.id === activeId ? 0.42 : lm.id === hoveredId ? 0.32 : 0.08;
        lm.auraMat.opacity = THREE.MathUtils.damp(lm.auraMat.opacity, targetOpacity, 6.0, delta);

        const flicker =
          0.88 +
          Math.sin(t * 7.8 + i * 1.7) * 0.08 +
          Math.cos(t * 14.5 + i * 2.3) * 0.05;
        const boost = (isHot ? 1.35 : 1.0) + magicIntensity * 0.28 + pulseEnergy * 0.45;
        lm.accentLight.intensity = lm.baseLightIntensity * flicker * boost;
      }

      // Select top 5 closest/strongest virtual lights to the camera with zero allocations
      for (let k = 0; k < LIGHT_POOL_SIZE; k++) {
        topLights[k] = null;
        topScores[k] = Infinity;
      }
      const cx = cameraPos.x;
      const cy = cameraPos.y;
      const cz = cameraPos.z;
      for (let i = 0; i < virtualLights.length; i++) {
        const vl = virtualLights[i];
        const dx = vl.worldPos.x - cx;
        const dy = vl.worldPos.y - cy;
        const dz = vl.worldPos.z - cz;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const score = dist - vl.distance * 0.4;
        if (score < topScores[LIGHT_POOL_SIZE - 1]) {
          let pos = LIGHT_POOL_SIZE - 1;
          while (pos > 0 && score < topScores[pos - 1]) {
            topScores[pos] = topScores[pos - 1];
            topLights[pos] = topLights[pos - 1];
            pos--;
          }
          topScores[pos] = score;
          topLights[pos] = vl;
        }
      }

      for (let k = 0; k < LIGHT_POOL_SIZE; k++) {
        const pl = pooledLights[k];
        const vl = topLights[k];
        if (vl) {
          pl.position.copy(vl.worldPos);
          pl.color.copy(vl.color);
          pl.distance = vl.distance;
          pl.decay = vl.decay;
          pl.intensity = vl.intensity;
        } else {
          pl.intensity = 0;
        }
      }
    },

    dispose() {
      for (const d of disposables) d.dispose();
    },
  };
}
