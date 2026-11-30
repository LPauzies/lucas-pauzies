import * as THREE from 'three';
import { JOURNEY_STOPS, type ChapterId, type NodeChapterId } from '../data/portfolio';
import type { FantasyPbrLibrary } from './pbrAssets';
import { groundHeightAt, riverCenterX } from './valleyWorld';
import { buildBroadleafTreeArchetype } from './realisticTrees';

export interface CameraKeyframe {
  chapterId: ChapterId;
  progress: number;
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
}

export interface LandmarkRecord {
  id: NodeChapterId;
  group: THREE.Group;
  anchorWorld: THREE.Vector3;
  labelWorld: THREE.Vector3;
  hitProxy: THREE.Mesh;
  auraMesh: THREE.Mesh;
  auraMat: THREE.MeshBasicMaterial;
  accentLight: THREE.PointLight;
  baseLightIntensity: number;
  baseAccentColor: THREE.Color;
}

export interface FantasyLandmarksRig {
  group: THREE.Group;
  landmarks: LandmarkRecord[];
  hitProxies: THREE.Object3D[];
  cameraKeyframes: CameraKeyframe[];
  triggerPulse: () => void;
  update: (params: {
    elapsed: number;
    delta: number;
    hoveredId: NodeChapterId | null;
    activeId: NodeChapterId | null;
    magicIntensity: number;
    reducedMotion: boolean;
  }) => void;
  dispose: () => void;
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
): { group: THREE.Group; light: THREE.PointLight } {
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

  const light = new THREE.PointLight(0xff8e36, 5.5 * scale, 22 * scale, 1.6);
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
): { group: THREE.Group; light: THREE.PointLight } {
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

export function createFantasyLandmarks(pbr: FantasyPbrLibrary): FantasyLandmarksRig {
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
    accentLight: THREE.PointLight,
    baseLightIntensity: number
  ) => {
    lmGroup.position.copy(pos);
    group.add(lmGroup);

    const auraGeo = new THREE.PlaneGeometry(hitRadius * 2.1, hitRadius * 2.1);
    auraGeo.rotateX(-Math.PI / 2);
    const auraMat = new THREE.MeshBasicMaterial({
      map: pbr.runeCircle,
      color: accentHex,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const auraMesh = new THREE.Mesh(auraGeo, auraMat);
    auraMesh.position.y = 0.08;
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
  //     Draped Crimson Pavilion Tent + Live 3D Campfire + Forged Greatsword in Mossy Rock
  // =========================================================================
  const campPos = new THREE.Vector3(-7.8, groundHeightAt(-7.8, -6), -6);
  const campGroup = new THREE.Group();

  // Smooth scalloped medieval Commander's Pavilion Tent (LatheGeometry)
  const tentProfile = [
    new THREE.Vector2(0.02, 4.95),
    new THREE.Vector2(0.12, 4.5),
    new THREE.Vector2(0.85, 3.65),
    new THREE.Vector2(2.25, 2.55),
    new THREE.Vector2(2.62, 2.28),
    new THREE.Vector2(2.58, 2.08),
    new THREE.Vector2(2.45, 0.0),
  ];
  const tentGeo = new THREE.LatheGeometry(tentProfile, 28, 0.45, Math.PI * 1.72);
  const tentMesh = new THREE.Mesh(tentGeo, crimsonClothMat);
  tentMesh.position.set(-1.7, 0, -1.2);
  tentMesh.rotation.y = 0.4;
  tentMesh.castShadow = true;
  tentMesh.receiveShadow = true;
  campGroup.add(tentMesh);

  // Gold embroidered roof trim ring & brass spire finial
  const trimGeo = new THREE.TorusGeometry(2.54, 0.06, 12, 36);
  trimGeo.rotateX(Math.PI / 2);
  const trimMesh = new THREE.Mesh(trimGeo, brushedGoldMat);
  trimMesh.position.set(-1.7, 2.24, -1.2);
  campGroup.add(trimMesh);

  const finialGeo = new THREE.ConeGeometry(0.14, 0.65, 16);
  const finial = new THREE.Mesh(finialGeo, brushedGoldMat);
  finial.position.set(-1.7, 5.15, -1.2);
  campGroup.add(finial);

  // Central wooden tent mast + hanging glowing brass camp lantern
  const poleGeo = new THREE.CylinderGeometry(0.08, 0.1, 4.9, 12);
  const pole = new THREE.Mesh(poleGeo, barkMat);
  pole.position.set(-1.7, 2.45, -1.2);
  campGroup.add(pole);

  const campLanternGeo = new THREE.SphereGeometry(0.16, 14, 14);
  const campLanternMat = new THREE.MeshStandardMaterial({
    color: 0xffd278,
    emissive: 0xff9428,
    emissiveIntensity: 3.0,
  });
  const campLantern = new THREE.Mesh(campLanternGeo, campLanternMat);
  campLantern.position.set(-0.2, 2.05, 0.45);
  campGroup.add(campLantern);

  // Blazing 3D Campfire with smooth displaced river stones & crossed charred logs
  const stoneRingGeo = new THREE.DodecahedronGeometry(0.32, 1);
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2;
    const st = new THREE.Mesh(stoneRingGeo, stoneMat);
    st.position.set(1.3 + Math.cos(a) * 1.08, 0.14, 1.15 + Math.sin(a) * 1.08);
    st.scale.set(1.15, 0.68, 0.95);
    st.rotation.set(i * 0.5, a, i * 0.3);
    st.castShadow = true;
    st.receiveShadow = true;
    campGroup.add(st);
  }

  const logGeo = new THREE.CylinderGeometry(0.11, 0.13, 1.55, 10);
  for (let i = 0; i < 4; i++) {
    const lg = new THREE.Mesh(logGeo, barkMat);
    const a = (i / 4) * Math.PI + 0.3;
    lg.position.set(1.3 + Math.cos(a) * 0.14, 0.24, 1.15 + Math.sin(a) * 0.14);
    lg.rotation.set(Math.PI / 2 - 0.32, a, 0.22);
    campGroup.add(lg);
  }

  const campFire = create3DBurningFire(1.08, 1.2, fireMaterials, smokeMaterials, disposables);
  campFire.group.position.set(1.3, 0.16, 1.15);
  campGroup.add(campFire.group);

  // Heroic Forged Greatsword planted into a smooth mossy riverbank boulder
  const swordRockGeo = new THREE.IcosahedronGeometry(0.95, 2);
  const swordRock = new THREE.Mesh(swordRockGeo, stoneMat);
  swordRock.position.set(2.85, 0.35, -0.45);
  swordRock.scale.set(1.2, 0.72, 1.05);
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

  swordGroup.position.set(2.85, 0.45, -0.45);
  swordGroup.rotation.set(0.08, -0.55, -0.14);
  campGroup.add(swordGroup);

  disposables.push(
    tentGeo,
    trimGeo,
    finialGeo,
    poleGeo,
    campLanternGeo,
    campLanternMat,
    stoneRingGeo,
    logGeo,
    swordRockGeo,
    bladeGeo,
    guardGeo,
    gripGeo,
    pommelGeo
  );

  registerLandmark('me', campGroup, campPos, 5.8, 4.8, 5.2, 0xffa642, campFire.light, 6.2);

  // =========================================================================
  // 02. PORTAIL RUNIQUE ANCIEN ('experiences' / Expériences)
  //     Sculpted Pointed Gothic Stone Archway + True 3D Swirling Cyan Vortex + Pillars
  // =========================================================================
  const portalPos = new THREE.Vector3(11.4, groundHeightAt(11.4, -28), -28);
  const portalGroup = new THREE.Group();
  portalGroup.rotation.y = -0.62;

  // Stepped mossy stone dais
  const dais1Geo = new THREE.CylinderGeometry(3.8, 4.15, 0.42, 28);
  const dais2Geo = new THREE.CylinderGeometry(3.15, 3.45, 0.36, 28);
  const dais1 = new THREE.Mesh(dais1Geo, stoneMat);
  dais1.position.y = 0.21;
  dais1.receiveShadow = true;
  const dais2 = new THREE.Mesh(dais2Geo, stoneMat);
  dais2.position.y = 0.58;
  dais2.receiveShadow = true;
  portalGroup.add(dais1, dais2);

  // Carved pointed Gothic archway (ExtrudeGeometry with clean bevels & hollow inner arch)
  const archShape = new THREE.Shape();
  archShape.moveTo(-2.35, 0);
  archShape.lineTo(-2.35, 3.2);
  archShape.quadraticCurveTo(-2.25, 5.45, 0, 6.45);
  archShape.quadraticCurveTo(2.25, 5.45, 2.35, 3.2);
  archShape.lineTo(2.35, 0);
  archShape.lineTo(1.48, 0);
  archShape.lineTo(1.48, 3.05);
  archShape.quadraticCurveTo(1.42, 4.7, 0, 5.48);
  archShape.quadraticCurveTo(-1.42, 4.7, -1.48, 3.05);
  archShape.lineTo(-1.48, 0);
  archShape.closePath();

  const archGeo = new THREE.ExtrudeGeometry(archShape, {
    depth: 0.92,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.12,
    bevelSegments: 4,
    curveSegments: 24,
  });
  archGeo.translate(0, 0.72, -0.46);
  const archMesh = new THREE.Mesh(archGeo, stoneMat);
  archMesh.castShadow = true;
  archMesh.receiveShadow = true;
  portalGroup.add(archMesh);

  // True 3D Swirling Arcane Vortex filling the exact inner pointed arch!
  const vortexShape = new THREE.Shape();
  vortexShape.moveTo(-1.52, 0);
  vortexShape.lineTo(-1.52, 3.08);
  vortexShape.quadraticCurveTo(-1.44, 4.76, 0, 5.54);
  vortexShape.quadraticCurveTo(1.44, 4.76, 1.52, 3.08);
  vortexShape.lineTo(1.52, 0);
  vortexShape.closePath();
  const vortexGeo = new THREE.ShapeGeometry(vortexShape, 24);
  vortexGeo.translate(0, 0.72, 0);

  const portalVortexUniforms = { uTime: { value: 0 }, uMagic: { value: 0.3 } };
  const vortexMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: portalVortexUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vLocal;
      void main() {
        vLocal = position.xy - vec2(0.0, 3.25);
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
          v += a * noise(p); p = p * 2.02 + vec2(1.3, 4.1); a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = vLocal * vec2(0.68, 0.36);
        float r = length(p);
        float ang = atan(p.y, p.x);
        float swirl = fbm(vec2(ang * 2.2 + r * 5.4 - uTime * 1.35, r * 4.2 - uTime * 0.75));
        float mist = fbm(vec2(p.x * 3.5 + uTime * 0.4, p.y * 3.5 - uTime * 0.55));
        float core = exp(-r * r * 2.8);

        vec3 deep = vec3(0.08, 0.24, 0.38);
        vec3 cyan = vec3(0.38, 0.86, 1.0);
        vec3 white = vec3(0.92, 0.98, 1.0);
        vec3 col = mix(deep, cyan, smoothstep(0.25, 0.78, swirl));
        col = mix(col, white, core * 0.65 + smoothstep(0.62, 0.92, mist * swirl) * 0.55);

        float alpha = clamp(0.74 + swirl * 0.22 + uMagic * 0.1, 0.0, 0.96);
        gl_FragColor = vec4(col * (1.1 + uMagic * 0.35), alpha);
      }
    `,
  });
  const vortexMesh = new THREE.Mesh(vortexGeo, vortexMat);
  portalGroup.add(vortexMesh);

  // Orbiting glowing cyan runic ring hovering in front of the portal
  const portalRuneGeo = new THREE.RingGeometry(1.72, 2.25, 48);
  const portalRuneMat = new THREE.MeshBasicMaterial({
    map: pbr.runeCircle,
    color: 0x62dcff,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const portalRuneRing = new THREE.Mesh(portalRuneGeo, portalRuneMat);
  portalRuneRing.position.set(0, 3.4, 0.56);
  portalGroup.add(portalRuneRing);

  // Flanking weathered fluted stone pillars
  const pillarGeo = new THREE.CylinderGeometry(0.32, 0.38, 3.2, 16);
  for (const side of [-1, 1]) {
    const pil = new THREE.Mesh(pillarGeo, stoneMat);
    pil.position.set(side * 2.85, 1.6, 1.15);
    pil.scale.y = side < 0 ? 1.0 : 0.72;
    pil.castShadow = true;
    pil.receiveShadow = true;
    portalGroup.add(pil);
  }

  const portalLight = new THREE.PointLight(0x52d4ff, 7.5, 24, 1.5);
  portalLight.position.set(0, 3.4, 1.6);
  portalGroup.add(portalLight);

  disposables.push(dais1Geo, dais2Geo, archGeo, vortexGeo, vortexMat, portalRuneGeo, portalRuneMat, pillarGeo);
  registerLandmark('experiences', portalGroup, portalPos, 7.6, 4.4, 7.2, 0x5ad4ff, portalLight, 7.5);

  // =========================================================================
  // 03. LA FORGE D'ADAMANTINE ('skills' / Compétences)
  //     Stepped Obsidian Dais + Flowing Molten Lava Trench + Sculpted Runic Anvil + Twin Braziers
  // =========================================================================
  const forgePos = new THREE.Vector3(-10.8, groundHeightAt(-10.8, -52), -52);
  const forgeGroup = new THREE.Group();
  forgeGroup.rotation.y = 0.45;

  // Stepped dark masonry forge platform
  const fBaseGeo = new THREE.CylinderGeometry(4.4, 4.85, 0.55, 28);
  const fInnerGeo = new THREE.CylinderGeometry(2.35, 2.6, 0.95, 24);
  const fBase = new THREE.Mesh(fBaseGeo, darkStoneMat);
  fBase.position.y = 0.275;
  fBase.receiveShadow = true;
  const fInner = new THREE.Mesh(fInnerGeo, darkStoneMat);
  fInner.position.y = 0.92;
  fInner.castShadow = true;
  fInner.receiveShadow = true;
  forgeGroup.add(fBase, fInner);

  // Flowing Molten Lava Ring Trench around the anvil!
  const lavaGeo = new THREE.RingGeometry(2.55, 3.9, 48);
  lavaGeo.rotateX(-Math.PI / 2);
  const lavaUniforms = { uTime: { value: 0 } };
  const lavaMat = new THREE.ShaderMaterial({
    uniforms: lavaUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        vUv = uv; vPos = position;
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
        for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.04; a *= 0.5; }
        return v;
      }
      void main() {
        float ang = atan(vPos.z, vPos.x);
        float r = length(vPos.xz);
        float flow = fbm(vec2(ang * 3.5 - uTime * 0.45, r * 2.6 + sin(uTime * 0.6) * 0.4));
        float crust = smoothstep(0.32, 0.78, flow);
        vec3 darkRock = vec3(0.16, 0.05, 0.02);
        vec3 magma = vec3(1.0, 0.36, 0.03);
        vec3 goldHot = vec3(1.0, 0.88, 0.42);
        vec3 col = mix(darkRock, magma, crust);
        col = mix(col, goldHot, smoothstep(0.66, 0.94, flow));
        gl_FragColor = vec4(col * 1.45, 1.0);
      }
    `,
  });
  const lavaRing = new THREE.Mesh(lavaGeo, lavaMat);
  lavaRing.position.y = 0.58;
  forgeGroup.add(lavaRing);

  // Sculpted Adamantine Anvil (ExtrudeGeometry silhouette with crisp bevels)
  const anvilShape = new THREE.Shape();
  anvilShape.moveTo(-1.15, 0);
  anvilShape.lineTo(1.15, 0);
  anvilShape.lineTo(0.82, 0.42);
  anvilShape.lineTo(0.55, 0.92);
  anvilShape.lineTo(1.75, 1.32); // Tapered horn
  anvilShape.lineTo(1.75, 1.46);
  anvilShape.lineTo(0.75, 1.56);
  anvilShape.lineTo(-1.35, 1.56); // Heel
  anvilShape.lineTo(-1.22, 1.15);
  anvilShape.lineTo(-0.58, 0.92);
  anvilShape.lineTo(-0.85, 0.42);
  anvilShape.closePath();

  const anvilGeo = new THREE.ExtrudeGeometry(anvilShape, {
    depth: 0.92,
    bevelEnabled: true,
    bevelThickness: 0.09,
    bevelSize: 0.08,
    bevelSegments: 4,
  });
  anvilGeo.translate(0, 1.38, -0.46);
  const anvilMesh = new THREE.Mesh(anvilGeo, forgedIronMat);
  anvilMesh.castShadow = true;
  anvilMesh.receiveShadow = true;
  forgeGroup.add(anvilMesh);

  // Forged War Hammer resting diagonally atop the anvil
  const hammerGroup = new THREE.Group();
  const handleGeo = new THREE.CylinderGeometry(0.055, 0.068, 1.65, 12);
  const handleMesh = new THREE.Mesh(handleGeo, barkMat);
  const headGeo = new THREE.BoxGeometry(0.56, 0.34, 0.34);
  const headMesh = new THREE.Mesh(headGeo, brushedGoldMat);
  headMesh.position.y = 0.65;
  hammerGroup.add(handleMesh, headMesh);
  hammerGroup.position.set(-0.25, 3.12, 0.15);
  hammerGroup.rotation.set(0.32, 0.4, Math.PI / 2 - 0.18);
  forgeGroup.add(hammerGroup);

  // Twin roaring iron braziers framing the forge
  const braz1 = createIronBrazier(forgedIronMat, 1.15, 3.4, fireMaterials, smokeMaterials, disposables);
  braz1.group.position.set(-3.3, 0.52, 2.2);
  const braz2 = createIronBrazier(forgedIronMat, 1.15, 6.8, fireMaterials, smokeMaterials, disposables);
  braz2.group.position.set(3.3, 0.52, 2.2);
  forgeGroup.add(braz1.group, braz2.group);

  const forgeLight = new THREE.PointLight(0xff6b1c, 8.5, 28, 1.5);
  forgeLight.position.set(0, 3.2, 0.5);
  forgeGroup.add(forgeLight);

  disposables.push(fBaseGeo, fInnerGeo, lavaGeo, lavaMat, anvilGeo, handleGeo, headGeo);
  registerLandmark('skills', forgeGroup, forgePos, 5.2, 5.0, 5.0, 0xff7b24, forgeLight, 8.5);

  // =========================================================================
  // 04. LE BOSQUET D'ÉMÉRAUDE ('education' / Formation)
  //     Monumental Sculpted Ancient Sacred Oak (TubeGeometry Roots & Branches) +
  //     Golden-Emerald Canopy + Circle of Glowing Druidic Standing Stones
  // =========================================================================
  const grovePos = new THREE.Vector3(12.2, groundHeightAt(12.2, -76), -76);
  const groveGroup = new THREE.Group();

  // Monumental SpeedTree-grade Ancient Sacred Oak (sprawling gnarled roots + multi-level
  // branching limbs + airy sunlit golden-emerald botanical oak branch sprigs, ZERO spheres!)
  const sacredOakArch = buildBroadleafTreeArchetype(61709, {
    trunkHeight: 4.9,
    trunkRadius: 0.72,
    crownSpread: 5.4,
    primaryLimbs: 7,
    sprigScale: 1.32,
    sprawlRoots: 6,
  });

  const sacredWoodMesh = new THREE.Mesh(sacredOakArch.woodGeo, barkMat);
  sacredWoodMesh.castShadow = true;
  sacredWoodMesh.receiveShadow = true;

  const sacredCanopyMat = new THREE.MeshStandardMaterial({
    map: pbr.oakSprig.albedo,
    normalMap: pbr.oakSprig.normal,
    normalScale: new THREE.Vector2(1.3, 1.3),
    alphaTest: 0.4,
    side: THREE.DoubleSide,
    roughness: 0.65,
    metalness: 0.02,
    vertexColors: true,
    color: 0xffe49c,
  });
  const sacredLeafMesh = new THREE.Mesh(sacredOakArch.foliageGeo, sacredCanopyMat);
  sacredLeafMesh.castShadow = true;
  sacredLeafMesh.receiveShadow = true;

  groveGroup.add(sacredWoodMesh, sacredLeafMesh);
  disposables.push(sacredOakArch.woodGeo, sacredOakArch.foliageGeo, sacredCanopyMat);

  // Circle of 5 weathered Druidic standing monoliths with glowing emerald glyphs
  const monolithGeo = new THREE.CylinderGeometry(0.36, 0.58, 2.9, 8);
  const glyphGeo = new THREE.PlaneGeometry(0.55, 1.45);
  const glyphMat = new THREE.MeshBasicMaterial({
    map: pbr.runeCircle,
    color: 0x5ce8a2,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  for (let s = 0; s < 5; s++) {
    const a = (s / 5) * Math.PI * 2 + 0.5;
    const st = new THREE.Mesh(monolithGeo, stoneMat);
    const hScale = 0.78 + (s % 3) * 0.22;
    st.position.set(Math.cos(a) * 4.5, 1.3 * hScale, Math.sin(a) * 4.5);
    st.scale.set(1, hScale, 0.72);
    st.lookAt(0, 1.3 * hScale, 0);
    st.castShadow = true;
    st.receiveShadow = true;
    groveGroup.add(st);

    const gl = new THREE.Mesh(glyphGeo, glyphMat);
    gl.position.set(0, 0.2, 0.44);
    st.add(gl);
  }

  // Warm diagonal volumetric sunbeam cone piercing through the sacred oak canopy
  const shaftGeo = new THREE.ConeGeometry(4.2, 11.5, 24, 1, true);
  const shaftMat = new THREE.MeshBasicMaterial({
    color: 0xffe08a,
    transparent: true,
    opacity: 0.085,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const sunShaft = new THREE.Mesh(shaftGeo, shaftMat);
  sunShaft.position.set(-1.2, 5.4, -0.8);
  sunShaft.rotation.z = -0.32;
  groveGroup.add(sunShaft);

  const groveLight = new THREE.PointLight(0xffd274, 6.8, 26, 1.5);
  groveLight.position.set(0, 5.2, 0);
  groveGroup.add(groveLight);

  disposables.push(monolithGeo, glyphGeo, glyphMat, shaftGeo, shaftMat);
  registerLandmark('education', groveGroup, grovePos, 9.2, 5.2, 8.6, 0x70e8a6, groveLight, 6.8);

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

  // Hovering Runic Astral Prism (Icosahedron / D20) + glowing wireframe runes
  const relicGroup = new THREE.Group();
  relicGroup.position.y = 4.65;

  const d20Geo = new THREE.IcosahedronGeometry(1.18, 0);
  const d20Mat = new THREE.MeshPhysicalMaterial({
    map: pbr.metal.albedo,
    normalMap: pbr.metal.normal,
    color: 0x2a2420,
    metalness: 0.94,
    roughness: 0.24,
    clearcoat: 0.65,
    emissive: 0xffb83d,
    emissiveIntensity: 0.32,
  });
  const d20Mesh = new THREE.Mesh(d20Geo, d20Mat);
  d20Mesh.castShadow = true;
  relicGroup.add(d20Mesh);

  const d20EdgesGeo = new THREE.EdgesGeometry(d20Geo);
  const d20EdgesMat = new THREE.LineBasicMaterial({
    color: 0xffe084,
    transparent: true,
    opacity: 0.95,
  });
  const d20Edges = new THREE.LineSegments(d20EdgesGeo, d20EdgesMat);
  d20Edges.scale.setScalar(1.015);
  relicGroup.add(d20Edges);

  // 3 counter-rotating gilded filigree Armillary Rings
  const ring1Geo = new THREE.TorusGeometry(1.92, 0.065, 14, 56);
  const ring2Geo = new THREE.TorusGeometry(2.38, 0.055, 14, 60);
  const ring3Geo = new THREE.TorusGeometry(2.85, 0.048, 14, 64);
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

  const prismLight = new THREE.PointLight(0xffd470, 8.0, 26, 1.5);
  prismLight.position.set(0, 4.7, 0);
  prismGroup.add(prismLight);

  disposables.push(pedGeo, pedGoldGeo, d20Geo, d20Mat, d20EdgesGeo, d20EdgesMat, ring1Geo, ring2Geo, ring3Geo, colGeo, capGeo);
  registerLandmark('certifications', prismGroup, prismPos, 8.0, 4.8, 7.6, 0xffd470, prismLight, 8.0);

  // =========================================================================
  // 06. LE PONT AUX LANTERNES ('languages' / Langues)
  //     Graceful 3-Arch Medieval Stone Bridge Spanning RIGHT ACROSS the 3D River!
  // =========================================================================
  const bridgeZ = -128;
  const bridgeX = riverCenterX(bridgeZ);
  const bridgePos = new THREE.Vector3(bridgeX, -0.42, bridgeZ);
  const bridgeGroup = new THREE.Group();

  // Extruded 3-Arch stone bridge deck & piers planted into the riverbed
  const bridgeLen = 19.6;
  const bridgeDeckY = 4.4;
  const bShape = new THREE.Shape();
  bShape.moveTo(-bridgeLen / 2, -2.2);
  bShape.lineTo(-bridgeLen / 2, bridgeDeckY);
  bShape.lineTo(bridgeLen / 2, bridgeDeckY);
  bShape.lineTo(bridgeLen / 2, -2.2);

  // Carve 3 graceful semicircular stone arches underneath (right to left)
  const archCenters = [5.4, 0.0, -5.4];
  const archRadius = 2.15;
  for (const ac of archCenters) {
    bShape.lineTo(ac + archRadius, -2.2);
    bShape.lineTo(ac + archRadius, 1.25);
    bShape.absarc(ac, 1.25, archRadius, 0, Math.PI, false);
    bShape.lineTo(ac - archRadius, -2.2);
  }
  bShape.closePath();

  const bridgeBodyGeo = new THREE.ExtrudeGeometry(bShape, {
    depth: 3.6,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.1,
    bevelSegments: 3,
    curveSegments: 20,
  });
  bridgeBodyGeo.translate(0, 0, -1.8);
  const bridgeBody = new THREE.Mesh(bridgeBodyGeo, stoneMat);
  bridgeBody.castShadow = true;
  bridgeBody.receiveShadow = true;
  bridgeGroup.add(bridgeBody);

  // Stone parapet walls along both edges of the bridge road
  const paraGeo = new THREE.BoxGeometry(bridgeLen, 0.82, 0.34);
  for (const side of [-1, 1]) {
    const para = new THREE.Mesh(paraGeo, stoneMat);
    para.position.set(0, bridgeDeckY + 0.42, side * 1.72);
    para.castShadow = true;
    para.receiveShadow = true;
    bridgeGroup.add(para);
  }

  // 6 Ornate wrought-iron bridge lamp posts with glowing golden lanterns
  const lampPostGeo = new THREE.CylinderGeometry(0.055, 0.085, 2.3, 10);
  const lampHeadGeo = new THREE.OctahedronGeometry(0.24, 1);
  const lampGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a0,
    emissive: 0xff9a2e,
    emissiveIntensity: 3.6,
    roughness: 0.2,
  });

  const lanternPositionsX = [-5.4, 0, 5.4];
  for (const lx of lanternPositionsX) {
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(lampPostGeo, forgedIronMat);
      post.position.set(lx, bridgeDeckY + 1.8, side * 1.72);
      bridgeGroup.add(post);

      const head = new THREE.Mesh(lampHeadGeo, lampGlowMat);
      head.position.set(lx, bridgeDeckY + 3.05, side * 1.72);
      bridgeGroup.add(head);
    }
  }

  const bridgeLight = new THREE.PointLight(0xffaa44, 8.8, 32, 1.4);
  bridgeLight.position.set(0, bridgeDeckY + 3.2, 2.4);
  bridgeGroup.add(bridgeLight);

  disposables.push(bridgeBodyGeo, paraGeo, lampPostGeo, lampHeadGeo, lampGlowMat);
  registerLandmark('languages', bridgeGroup, bridgePos, 8.4, 7.2, 7.6, 0xffaa44, bridgeLight, 8.8);

  // =========================================================================
  // 07. LA CITADELLE DES CIMES ('hobbies' / Passions)
  //     Gothic Cathedral Overlook Terrace + Glowing Stained-Glass Rose Window +
  //     Twin Pointed Bell-Tower Spires + Blazing Terrace Braziers
  // =========================================================================
  const citPos = new THREE.Vector3(10.6, groundHeightAt(10.6, -156), -156);
  const citGroup = new THREE.Group();
  citGroup.rotation.y = -0.48;

  // Elevated flagstone overlook terrace
  const terraceGeo = new THREE.BoxGeometry(10.4, 1.4, 8.4);
  const terrace = new THREE.Mesh(terraceGeo, stoneMat);
  terrace.position.set(0, 0.7, 0.6);
  terrace.castShadow = true;
  terrace.receiveShadow = true;
  citGroup.add(terrace);

  // Gothic Cathedral Nave Facade with pointed gable
  const facadeShape = new THREE.Shape();
  facadeShape.moveTo(-4.4, 0);
  facadeShape.lineTo(4.4, 0);
  facadeShape.lineTo(4.4, 6.2);
  facadeShape.lineTo(0, 9.6);
  facadeShape.lineTo(-4.4, 6.2);
  facadeShape.closePath();

  const facadeGeo = new THREE.ExtrudeGeometry(facadeShape, {
    depth: 3.4,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.12,
    bevelSegments: 3,
  });
  facadeGeo.translate(0, 1.35, -3.6);
  const facadeMesh = new THREE.Mesh(facadeGeo, stoneMat);
  facadeMesh.castShadow = true;
  facadeMesh.receiveShadow = true;
  citGroup.add(facadeMesh);

  // Luminous Golden Gothic Stained-Glass Rose Window!
  const roseGeo = new THREE.CircleGeometry(1.78, 36);
  const roseMat = new THREE.MeshStandardMaterial({
    map: pbr.roseWindow,
    emissiveMap: pbr.roseWindow,
    emissive: 0xffb84d,
    emissiveIntensity: 1.65,
    roughness: 0.3,
  });
  const roseMesh = new THREE.Mesh(roseGeo, roseMat);
  roseMesh.position.set(0, 6.2, -0.02);
  citGroup.add(roseMesh);

  const roseFrameGeo = new THREE.TorusGeometry(1.84, 0.16, 12, 36);
  const roseFrame = new THREE.Mesh(roseFrameGeo, darkStoneMat);
  roseFrame.position.set(0, 6.2, -0.02);
  citGroup.add(roseFrame);

  // Twin Gothic Bell Towers & Pointed Spires flanking the cathedral facade
  const towerGeo = new THREE.CylinderGeometry(1.15, 1.35, 9.5, 8);
  const spireGeo = new THREE.ConeGeometry(1.28, 4.4, 8);
  for (const side of [-1, 1]) {
    const tw = new THREE.Mesh(towerGeo, stoneMat);
    tw.position.set(side * 4.5, 5.8, -1.8);
    tw.castShadow = true;
    tw.receiveShadow = true;
    citGroup.add(tw);

    const sp = new THREE.Mesh(spireGeo, darkStoneMat);
    sp.position.set(side * 4.5, 12.6, -1.8);
    sp.castShadow = true;
    citGroup.add(sp);
  }

  // Twin blazing gothic terrace braziers
  const citBraz1 = createIronBrazier(forgedIronMat, 1.05, 8.1, fireMaterials, smokeMaterials, disposables);
  citBraz1.group.position.set(-3.2, 1.4, 3.6);
  const citBraz2 = createIronBrazier(forgedIronMat, 1.05, 11.4, fireMaterials, smokeMaterials, disposables);
  citBraz2.group.position.set(3.2, 1.4, 3.6);
  citGroup.add(citBraz1.group, citBraz2.group);

  const citLight = new THREE.PointLight(0xffbe5c, 8.2, 32, 1.4);
  citLight.position.set(0, 6.2, 2.2);
  citGroup.add(citLight);

  disposables.push(terraceGeo, facadeGeo, roseGeo, roseMat, roseFrameGeo, towerGeo, spireGeo);
  registerLandmark('hobbies', citGroup, citPos, 13.8, 6.4, 12.5, 0xffbe5c, citLight, 8.2);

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
      // 01: Profile — Intimate Angle on Campfire, Pavilion & Greatsword
      chapterId: 'me',
      progress: JOURNEY_STOPS[1].progress,
      position: new THREE.Vector3(1.6, 3.6, 2.6),
      lookAt: campPos.clone().add(new THREE.Vector3(0.4, 2.0, 0)),
    },
    {
      // 02: Experiences — Dramatic Approach to the Swirling Ancient Rune Portal
      chapterId: 'experiences',
      progress: JOURNEY_STOPS[2].progress,
      position: new THREE.Vector3(1.2, 4.4, -17.5),
      lookAt: portalPos.clone().add(new THREE.Vector3(0, 3.4, 0)),
    },
    {
      // 03: Skills — Forged Low-Angle Framing the Molten Trench & Adamantine Anvil
      chapterId: 'skills',
      progress: JOURNEY_STOPS[3].progress,
      position: new THREE.Vector3(0.6, 4.8, -40.5),
      lookAt: forgePos.clone().add(new THREE.Vector3(0, 2.2, 0)),
    },
    {
      // 04: Education — Sweeping View of the Sunlit Emerald Grove Sacred Oak
      chapterId: 'education',
      progress: JOURNEY_STOPS[4].progress,
      position: new THREE.Vector3(0.4, 5.2, -62.5),
      lookAt: grovePos.clone().add(new THREE.Vector3(0, 4.0, 0)),
    },
    {
      // 05: Certifications — Elevated Orbital View of the Hovering Astral Prism D20
      chapterId: 'certifications',
      progress: JOURNEY_STOPS[5].progress,
      position: new THREE.Vector3(1.8, 5.8, -89.5),
      lookAt: prismPos.clone().add(new THREE.Vector3(0, 4.5, 0)),
    },
    {
      // 06: Languages — Cinematic Low-River Approach to the Glowing 3-Arch Lantern Bridge
      chapterId: 'languages',
      progress: JOURNEY_STOPS[6].progress,
      position: new THREE.Vector3(bridgeX - 7.5, 4.6, -112.5),
      lookAt: bridgePos.clone().add(new THREE.Vector3(0, 4.2, 0)),
    },
    {
      // 07: Hobbies — Heroic Finale Ascent to the Gothic Citadel Overlook & Rose Window
      chapterId: 'hobbies',
      progress: JOURNEY_STOPS[7].progress,
      position: new THREE.Vector3(-2.5, 9.2, -138.0),
      lookAt: citPos.clone().add(new THREE.Vector3(0, 6.2, -1.0)),
    },
  ];

  let pulseEnergy = 0;

  return {
    group,
    landmarks,
    hitProxies,
    cameraKeyframes,

    triggerPulse() {
      pulseEnergy = 1.0;
    },

    update({ elapsed, delta, hoveredId, activeId, magicIntensity, reducedMotion }) {
      const t = reducedMotion ? elapsed * 0.18 : elapsed;
      pulseEnergy = THREE.MathUtils.damp(pulseEnergy, 0, 3.0, delta);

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

      // Animate flowing molten lava trench in the Adamantine Forge
      lavaUniforms.uTime.value = t;

      // Animate floating Astral Prism D20 & 3 counter-rotating gilded armillary rings
      relicGroup.position.y = 4.65 + Math.sin(t * 1.45) * 0.24;
      d20Mesh.rotation.y = t * 0.45;
      d20Mesh.rotation.x = Math.sin(t * 0.65) * 0.28;
      d20Edges.rotation.copy(d20Mesh.rotation);
      armRing1.rotation.y = t * 0.62;
      armRing1.rotation.z = Math.sin(t * 0.4) * 0.35;
      armRing2.rotation.x = -t * 0.48;
      armRing2.rotation.z = t * 0.25;
      armRing3.rotation.y = -t * 0.34;
      armRing3.rotation.x = Math.cos(t * 0.35) * 0.42;

      // Animate each landmark's rune halo & dynamic flickering point light
      for (let i = 0; i < landmarks.length; i++) {
        const lm = landmarks[i];
        const isHot = lm.id === hoveredId || lm.id === activeId;
        lm.auraMesh.rotation.z = t * (isHot ? 0.55 : 0.18);
        const targetOpacity = lm.id === activeId ? 0.72 : lm.id === hoveredId ? 0.54 : 0.18;
        lm.auraMat.opacity = THREE.MathUtils.damp(lm.auraMat.opacity, targetOpacity, 6.0, delta);

        const flicker =
          0.88 +
          Math.sin(t * 7.8 + i * 1.7) * 0.08 +
          Math.cos(t * 14.5 + i * 2.3) * 0.05;
        const boost = (isHot ? 1.35 : 1.0) + magicIntensity * 0.28 + pulseEnergy * 0.45;
        lm.accentLight.intensity = lm.baseLightIntensity * flicker * boost;
      }
    },

    dispose() {
      for (const d of disposables) d.dispose();
    },
  };
}
