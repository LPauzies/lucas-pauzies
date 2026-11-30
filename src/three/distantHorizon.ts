import * as THREE from 'three';
import type { FinishConfig } from '../data/portfolio';

export interface DistantHorizonRig {
  group: THREE.Group;
  triggerPulse: () => void;
  update: (
    elapsed: number,
    delta: number,
    travelVelocity: number,
    reducedMotion: boolean
  ) => void;
  applyFinish: (finish: FinishConfig) => void;
  dispose: () => void;
}

const _dummy = new THREE.Object3D();

/**
 * Grand Distant Horizon & Celestial Observatory Vista:
 * Surrounds the liquid-obsidian sea with refined architectural & poetic depth:
 * 1. A 360° sculpted volcanic-obsidian mountain & ridge range (radius 25 -> 64)
 *    with subtle metallic crest shimmer catching the studio rim lighting.
 * 2. Three monumental celestial observatory arches spanning the distant horizon
 *    with fine brushed-gold meridian inlays.
 * 3. Minimalist stepped obsidian sea-terraces with hairline gold waterline inlays,
 *    ethereal volumetric horizon light veils (GLSL), and graceful sweeping
 *    golden celestial light-trails arcing across the valleys.
 * 4. An immense inclined celestial armillary ring & ringed twilight moons high
 *    in the upper sky vault for monumental scale and parallax.
 * 5. 320 drifting mid-to-far golden atmospheric dust motes creating deep 3D parallax.
 */
export function createDistantHorizon(finish: FinishConfig): DistantHorizonRig {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // =========================================================================
  // 1. 360° SCULPTED OBSIDIAN MOUNTAIN & ARCHIPELAGO RIDGE RING (r = 25 -> 64)
  // =========================================================================
  const radialSegs = 180;
  const ringSegs = 22;
  const innerR = 25;
  const outerR = 64;

  const vertCount = (radialSegs + 1) * (ringSegs + 1);
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices: number[] = [];

  const ridgeHeight = (angle: number, t: number): number => {
    // Smooth radial envelope: rises gracefully from sea level at innerR, peaks mid-horizon, tapers gently at outerR
    const radialEnvelope = Math.sin(t * Math.PI) * Math.pow(t, 0.55);

    // Multi-octave architectural ridge harmonics (faceted alpine peaks + sweeping saddles)
    const h1 = Math.abs(Math.sin(angle * 3.0 + 0.4)) * 6.8;
    const h2 = Math.abs(Math.cos(angle * 5.0 - 1.1 + t * 1.4)) * 4.2;
    const h3 = Math.sin(angle * 9.0 + t * 2.8) * 1.65;
    const h4 = Math.cos(angle * 15.0 - t * 3.2) * 0.85;
    const sharpCrest = Math.pow(Math.max(0, Math.sin(angle * 4.0 + 1.7)), 3) * 4.8;

    return -2.45 + radialEnvelope * (2.6 + h1 + h2 + h3 + h4 + sharpCrest);
  };

  let vIdx = 0;
  for (let r = 0; r <= ringSegs; r++) {
    const t = r / ringSegs;
    const radius = THREE.MathUtils.lerp(innerR, outerR, t);
    for (let a = 0; a <= radialSegs; a++) {
      const u = a / radialSegs;
      const angle = u * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = ridgeHeight(angle, t);

      positions[vIdx * 3] = x;
      positions[vIdx * 3 + 1] = y;
      positions[vIdx * 3 + 2] = z;
      uvs[vIdx * 2] = u;
      uvs[vIdx * 2 + 1] = t;
      vIdx++;
    }
  }

  for (let r = 0; r < ringSegs; r++) {
    for (let a = 0; a < radialSegs; a++) {
      const rowA = r * (radialSegs + 1) + a;
      const rowB = (r + 1) * (radialSegs + 1) + a;
      indices.push(rowA, rowB, rowA + 1);
      indices.push(rowB, rowB + 1, rowA + 1);
    }
  }

  const mountainGeo = track(new THREE.BufferGeometry());
  mountainGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  mountainGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  mountainGeo.setIndex(indices);
  mountainGeo.computeVertexNormals();

  const mountainUniforms = {
    uAccentColor: { value: new THREE.Color(finish.accentHex) },
    uPulse: { value: 0 },
  };

  const mountainMat = track(
    new THREE.MeshStandardMaterial({
      color: finish.darkChassisHex,
      roughness: 0.62,
      metalness: 0.42,
      flatShading: true,
    })
  );

  mountainMat.onBeforeCompile = (shader) => {
    shader.uniforms.uAccentColor = mountainUniforms.uAccentColor;
    shader.uniforms.uPulse = mountainUniforms.uPulse;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying float vElev;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vElev = position.y;`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform vec3 uAccentColor;
         uniform float uPulse;
         varying float vElev;`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         // Subtle champagne-gold contour veins and alpine peak rim catch
         float peakGlow = smoothstep(2.0, 9.5, vElev);
         float strataLine = smoothstep(0.94, 0.995, abs(sin(vElev * 2.2)));
         totalEmissiveRadiance += uAccentColor * (peakGlow * (0.09 + uPulse * 0.14) + strataLine * 0.045);`
      );
  };
  mountainMat.customProgramCacheKey = () => 'horizon-obsidian-peaks-v1';

  const mountainMesh = new THREE.Mesh(mountainGeo, mountainMat);
  group.add(mountainMesh);

  // =========================================================================
  // 2. THREE MONUMENTAL CELESTIAL OBSERVATORY ARCHES (Spanning the Horizon)
  // =========================================================================
  const archObsidianMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.darkChassisHex,
      roughness: 0.34,
      metalness: 0.72,
      clearcoat: 0.6,
      clearcoatRoughness: 0.22,
    })
  );
  const archGoldMat = track(
    new THREE.MeshStandardMaterial({
      color: finish.accentHex,
      emissive: finish.accentHex,
      emissiveIntensity: 0.65,
      metalness: 0.9,
      roughness: 0.2,
    })
  );

  const archConfigs = [
    { angle: -1.02, dist: 33, radius: 12.5, tube: 0.25, tiltZ: 0.14, yOffset: -2.6 },
    { angle: -2.32, dist: 35, radius: 14.0, tube: 0.27, tiltZ: -0.16, yOffset: -2.7 },
    { angle: 1.48, dist: 33, radius: 13.5, tube: 0.26, tiltZ: 0.12, yOffset: -2.6 },
  ];

  const archGroups: THREE.Group[] = [];
  archConfigs.forEach((cfg) => {
    const ag = new THREE.Group();
    ag.position.set(
      Math.cos(cfg.angle) * cfg.dist,
      cfg.yOffset,
      Math.sin(cfg.angle) * cfg.dist
    );
    ag.rotation.y = -cfg.angle + Math.PI / 2;
    ag.rotation.z = cfg.tiltZ;

    // Outer architectural obsidian arch
    const outerGeo = track(
      new THREE.TorusGeometry(cfg.radius, cfg.tube, 14, 72, Math.PI)
    );
    const outerMesh = new THREE.Mesh(outerGeo, archObsidianMat);
    ag.add(outerMesh);

    // Fine luminous inner gold meridian track
    const innerGeo = track(
      new THREE.TorusGeometry(cfg.radius - 0.55, 0.045, 10, 72, Math.PI)
    );
    const innerMesh = new THREE.Mesh(innerGeo, archGoldMat);
    ag.add(innerMesh);

    group.add(ag);
    archGroups.push(ag);
  });

  // =========================================================================
  // 3A. MINIMALIST STEPPED OBSIDIAN SEA-TERRACES (Calm Architectural Reefs)
  // =========================================================================
  const terraceCount = 10;
  const terraceBaseGeo = track(new THREE.CylinderGeometry(1.0, 1.18, 0.24, 48));
  const terraceTopGeo = track(new THREE.CylinderGeometry(0.68, 0.78, 0.16, 48));
  const terraceSeamGeo = track(new THREE.TorusGeometry(0.76, 0.014, 10, 64));
  terraceSeamGeo.rotateX(Math.PI / 2);

  const terraceMat = track(
    new THREE.MeshPhysicalMaterial({
      color: finish.darkChassisHex,
      roughness: 0.28,
      metalness: 0.65,
      clearcoat: 0.78,
      clearcoatRoughness: 0.18,
    })
  );
  const terraceSeamMat = track(
    new THREE.MeshStandardMaterial({
      color: finish.accentHex,
      emissive: finish.accentHex,
      emissiveIntensity: 0.68,
      metalness: 0.92,
      roughness: 0.18,
    })
  );

  const terraceBaseMesh = new THREE.InstancedMesh(
    terraceBaseGeo,
    terraceMat,
    terraceCount
  );
  const terraceTopMesh = new THREE.InstancedMesh(
    terraceTopGeo,
    terraceMat,
    terraceCount
  );
  const terraceSeamMesh = new THREE.InstancedMesh(
    terraceSeamGeo,
    terraceSeamMat,
    terraceCount
  );

  for (let i = 0; i < terraceCount; i++) {
    const angle = (i / terraceCount) * Math.PI * 2 + 0.28;
    const dist = 18.5 + (i % 3) * 3.6;
    const sx = 1.65 + (i % 4) * 0.42;
    const sz = sx * (0.68 + (i % 2) * 0.25);
    const x = Math.cos(angle) * dist;
    const z = Math.sin(angle) * dist;
    const yWater = -2.22;

    _dummy.position.set(x, yWater + 0.05, z);
    _dummy.rotation.set(0, -angle + 0.4, 0);
    _dummy.scale.set(sx, 1, sz);
    _dummy.updateMatrix();
    terraceBaseMesh.setMatrixAt(i, _dummy.matrix);

    _dummy.position.set(x, yWater + 0.23, z);
    _dummy.scale.set(sx * 0.95, 1, sz * 0.95);
    _dummy.updateMatrix();
    terraceTopMesh.setMatrixAt(i, _dummy.matrix);

    _dummy.position.set(x, yWater + 0.175, z);
    _dummy.scale.set(sx, 1, sz);
    _dummy.updateMatrix();
    terraceSeamMesh.setMatrixAt(i, _dummy.matrix);
  }
  terraceBaseMesh.instanceMatrix.needsUpdate = true;
  terraceTopMesh.instanceMatrix.needsUpdate = true;
  terraceSeamMesh.instanceMatrix.needsUpdate = true;
  group.add(terraceBaseMesh, terraceTopMesh, terraceSeamMesh);

  // =========================================================================
  // 3B. ETHEREAL VOLUMETRIC HORIZON LIGHT VEILS (Soft Atmospheric Curtains)
  // =========================================================================
  const veilUniforms = {
    uTime: { value: 0 },
    uAccentColor: { value: new THREE.Color(finish.accentHex) },
    uSecondaryColor: { value: new THREE.Color(finish.secondaryHex) },
    uPulse: { value: 0 },
  };

  const veilMat = track(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      fog: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: veilUniforms,
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          // Gentle silk sway high in the upper atmosphere
          p.z += sin(uv.x * 4.2 + uTime * 0.38) * 1.15 * uv.y;
          p.x += cos(uv.y * 2.6 - uTime * 0.26) * 0.45 * uv.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uAccentColor;
        uniform vec3 uSecondaryColor;
        uniform float uPulse;
        varying vec2 vUv;

        void main() {
          // Whisper-soft horizontal & vertical feathering (zero hard borders)
          float horizFade = pow(sin(vUv.x * 3.14159265), 2.4);
          float vertFade = smoothstep(0.0, 0.26, vUv.y) * (1.0 - smoothstep(0.32, 1.0, vUv.y));

          // Delicate vertical aurora drapery folds shimmering slowly
          float folds = 0.55 + 0.45 * sin(vUv.x * 16.0 + uTime * 0.42 + sin(vUv.y * 3.2 - uTime * 0.25));
          float fineFold = 0.65 + 0.35 * cos(vUv.x * 29.0 - uTime * 0.31);
          float alpha = horizFade * vertFade * folds * fineFold * (0.14 + uPulse * 0.11);

          vec3 col = mix(uAccentColor, uSecondaryColor, smoothstep(0.15, 0.85, vUv.y));
          gl_FragColor = vec4(col, alpha);
        }
      `,
    })
  );

  const veilConfigs = [
    { angle: -1.65, dist: 38, width: 28, height: 17 },
    { angle: -0.45, dist: 41, width: 26, height: 15 },
    { angle: -2.65, dist: 40, width: 24, height: 16 },
    { angle: 0.78, dist: 39, width: 25, height: 15 },
    { angle: 2.15, dist: 41, width: 28, height: 16 },
  ];

  veilConfigs.forEach((cfg) => {
    const geo = track(new THREE.PlaneGeometry(cfg.width, cfg.height, 28, 12));
    // Subtly curve each veil into a graceful amphitheater arc
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      const normX = px / (cfg.width * 0.5);
      posAttr.setZ(i, -normX * normX * 3.2);
    }
    posAttr.needsUpdate = true;

    const veilMesh = new THREE.Mesh(geo, veilMat);
    veilMesh.position.set(
      Math.cos(cfg.angle) * cfg.dist,
      cfg.height * 0.5 - 2.4,
      Math.sin(cfg.angle) * cfg.dist
    );
    veilMesh.lookAt(0, cfg.height * 0.42, 0);
    group.add(veilMesh);
  });

  // =========================================================================
  // 3C. SWEEPING GOLDEN CELESTIAL LIGHT-RIBBONS (Long-Exposure Star Trails)
  // =========================================================================
  const ribbonUniforms = {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(finish.accentHex) },
    uSecondaryColor: { value: new THREE.Color(finish.secondaryHex) },
    uEnergy: { value: 0 },
  };

  const ribbonMat = track(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
      uniforms: ribbonUniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        uniform vec3 uSecondaryColor;
        uniform float uEnergy;
        varying vec2 vUv;

        void main() {
          // Taper gracefully at both ends of each sweeping sky arc
          float endFade = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.86, 1.0, vUv.x));
          // Luminous comet-like pulse gliding serenely along the hairline ribbon
          float streamA = pow(0.5 + 0.5 * sin(vUv.x * 12.566 - uTime * 1.15), 5.0);
          float streamB = pow(0.5 + 0.5 * sin(vUv.x * 6.283 + uTime * 0.65), 3.0);
          float intensity = (0.18 + streamA * 0.65 + streamB * 0.25 + uEnergy * 0.35) * endFade;
          vec3 col = mix(uSecondaryColor, uColor, 0.45 + streamA * 0.55);
          gl_FragColor = vec4(col, clamp(intensity, 0.0, 0.92));
        }
      `,
    })
  );

  const ribbonSpecs = [
    { startAngle: -2.4, span: 1.9, radius: 29, peakY: 11.5, baseY: 1.5 },
    { startAngle: -0.9, span: 2.1, radius: 33, peakY: 14.0, baseY: 2.2 },
    { startAngle: 1.1, span: 2.0, radius: 31, peakY: 12.2, baseY: 1.8 },
    { startAngle: 2.7, span: 1.8, radius: 28, peakY: 10.5, baseY: 1.2 },
  ];

  ribbonSpecs.forEach((spec) => {
    const pts: THREE.Vector3[] = [];
    const steps = 16;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const a = spec.startAngle + t * spec.span;
      const r = spec.radius + Math.sin(t * Math.PI * 2) * 2.2;
      const y = spec.baseY + Math.sin(t * Math.PI) * (spec.peakY - spec.baseY);
      pts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tubeGeo = track(new THREE.TubeGeometry(curve, 96, 0.036, 6, false));
    const tubeMesh = new THREE.Mesh(tubeGeo, ribbonMat);
    group.add(tubeMesh);
  });

  // =========================================================================
  // 4. COLOSSAL SKY ASTROLABE RINGS & RINGED TWILIGHT MOON (Monumental Depth)
  // =========================================================================
  const celestialGroup = new THREE.Group();

  const grandRingAMat = track(
    new THREE.MeshBasicMaterial({
      color: finish.accentHex,
      transparent: true,
      opacity: 0.22,
      fog: false,
      depthWrite: false,
    })
  );
  const grandRingBMat = track(
    new THREE.MeshBasicMaterial({
      color: finish.secondaryHex,
      transparent: true,
      opacity: 0.16,
      fog: false,
      depthWrite: false,
    })
  );

  const grandRingAGeo = track(new THREE.TorusGeometry(46, 0.065, 8, 160));
  const grandRingA = new THREE.Mesh(grandRingAGeo, grandRingAMat);
  grandRingA.rotation.set(Math.PI * 0.34, 0.25, 0.18);
  celestialGroup.add(grandRingA);

  const grandRingBGeo = track(new THREE.TorusGeometry(54, 0.055, 8, 160));
  const grandRingB = new THREE.Mesh(grandRingBGeo, grandRingBMat);
  grandRingB.rotation.set(-Math.PI * 0.28, -0.4, 0.32);
  celestialGroup.add(grandRingB);

  // Distant Sculpted Twilight Moon with Delicate Planetary Ring
  const moonPivot = new THREE.Group();
  moonPivot.position.set(-16, 13.2, -48);

  const moonGeo = track(new THREE.SphereGeometry(3.8, 48, 36));
  const moonUniforms = {
    uAccentColor: { value: new THREE.Color(finish.accentHex) },
    uSecondaryColor: { value: new THREE.Color(finish.secondaryHex) },
    uBaseColor: { value: new THREE.Color(0x0c111d) },
    uLightDir: { value: new THREE.Vector3(0.55, 0.45, 0.7).normalize() },
  };
  const moonMat = track(
    new THREE.ShaderMaterial({
      uniforms: moonUniforms,
      fog: false,
      vertexShader: `
        varying vec3 vNormalW;
        varying vec3 vViewDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uAccentColor;
        uniform vec3 uSecondaryColor;
        uniform vec3 uBaseColor;
        uniform vec3 uLightDir;
        varying vec3 vNormalW;
        varying vec3 vViewDir;
        void main() {
          vec3 N = normalize(vNormalW);
          vec3 V = normalize(vViewDir);
          float ndl = max(dot(N, normalize(uLightDir)), 0.0);
          float crescent = smoothstep(0.08, 0.65, ndl);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);

          vec3 col = uBaseColor;
          col += mix(uSecondaryColor, uAccentColor, 0.65) * crescent * 0.48;
          col += uAccentColor * fresnel * 0.85;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  );
  const moonMesh = new THREE.Mesh(moonGeo, moonMat);
  moonPivot.add(moonMesh);

  const moonRingGeo = track(new THREE.RingGeometry(5.2, 7.2, 96));
  moonRingGeo.rotateX(Math.PI * 0.42);
  moonRingGeo.rotateY(0.28);
  const moonRingMat = track(
    new THREE.MeshBasicMaterial({
      color: finish.accentHex,
      transparent: true,
      opacity: 0.26,
      side: THREE.DoubleSide,
      fog: false,
      depthWrite: false,
    })
  );
  const moonRing = new THREE.Mesh(moonRingGeo, moonRingMat);
  moonPivot.add(moonRing);

  // Secondary smaller horizon moon on the opposite quadrant for 360° visual balance
  const moonB = new THREE.Mesh(
    track(new THREE.SphereGeometry(2.1, 32, 24)),
    moonMat
  );
  moonB.position.set(28, 11.5, 42);
  celestialGroup.add(moonPivot, moonB);

  group.add(celestialGroup);

  // =========================================================================
  // 5. 320 DRIFTING GOLDEN ATMOSPHERIC DUST MOTES (Mid-to-Far 3D Parallax)
  // =========================================================================
  const moteCount = 320;
  const motePos = new Float32Array(moteCount * 3);
  const motePhase = new Float32Array(moteCount);
  const moteScale = new Float32Array(moteCount);

  for (let i = 0; i < moteCount; i++) {
    const angle = ((i * 0.61803398875) % 1) * Math.PI * 2;
    const dist = 8.5 + ((i * 0.38196601125) % 1) * 28.0;
    const height = -1.2 + ((i * 0.754877666) % 1) * 14.5;
    motePos[i * 3] = Math.cos(angle) * dist;
    motePos[i * 3 + 1] = height;
    motePos[i * 3 + 2] = Math.sin(angle) * dist;
    motePhase[i] = i * 1.13;
    moteScale[i] = 1.2 + (i % 5) * 0.45;
  }

  const moteGeo = track(new THREE.BufferGeometry());
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  moteGeo.setAttribute('aPhase', new THREE.BufferAttribute(motePhase, 1));
  moteGeo.setAttribute('aScale', new THREE.BufferAttribute(moteScale, 1));

  const moteUniforms = {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(finish.accentHex) },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    uEnergy: { value: 0 },
  };

  const moteMat = track(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      fog: false,
      blending: THREE.AdditiveBlending,
      uniforms: moteUniforms,
      vertexShader: `
        attribute float aPhase;
        attribute float aScale;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform float uEnergy;
        varying float vAlpha;

        void main() {
          vec3 p = position;
          p.y += sin(uTime * 0.55 + aPhase) * 0.65;
          p.x += cos(uTime * 0.32 + aPhase * 1.3) * 0.45;
          p.z += sin(uTime * 0.28 + aPhase * 0.9) * 0.45;

          vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
          float shimmer = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.4 + aPhase * 2.1));
          vAlpha = shimmer * (0.52 + uEnergy * 0.35);

          float size = aScale * (70.0 / max(6.0, -mvPos.z)) * uPixelRatio;
          gl_PointSize = clamp(size, 1.5, 11.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vAlpha;
        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;
          float glow = exp(-d * d * 18.0);
          gl_FragColor = vec4(uColor, glow * vAlpha);
        }
      `,
    })
  );
  const motePoints = new THREE.Points(moteGeo, moteMat);
  motePoints.frustumCulled = false;
  group.add(motePoints);

  let pulseEnergy = 0;

  return {
    group,
    triggerPulse() {
      pulseEnergy = 1.0;
    },
    update(
      elapsed: number,
      delta: number,
      travelVelocity: number,
      reducedMotion: boolean
    ) {
      pulseEnergy = THREE.MathUtils.damp(pulseEnergy, 0, 2.2, delta);
      mountainUniforms.uPulse.value = pulseEnergy;

      moteUniforms.uTime.value = reducedMotion ? 0 : elapsed;
      moteUniforms.uEnergy.value = THREE.MathUtils.damp(
        moteUniforms.uEnergy.value,
        Math.max(travelVelocity, pulseEnergy),
        4.5,
        delta
      );

      veilUniforms.uTime.value = reducedMotion ? 0 : elapsed;
      veilUniforms.uPulse.value = pulseEnergy;

      ribbonUniforms.uTime.value = reducedMotion ? 0 : elapsed;
      ribbonUniforms.uEnergy.value = THREE.MathUtils.damp(
        ribbonUniforms.uEnergy.value,
        Math.max(travelVelocity, pulseEnergy),
        4.5,
        delta
      );

      if (!reducedMotion) {
        // Majestic slow celestial rotation for sky astrolabe rings & dust motes
        grandRingA.rotation.z = 0.18 + elapsed * 0.018;
        grandRingB.rotation.z = 0.32 - elapsed * 0.014;
        moonRing.rotation.z = elapsed * 0.04;
        motePoints.rotation.y = elapsed * 0.02;

        // Subtle pulse breathing on the observatory arch & terrace gold inlays
        archGoldMat.emissiveIntensity =
          0.55 + Math.sin(elapsed * 1.1) * 0.12 + pulseEnergy * 0.5;
        terraceSeamMat.emissiveIntensity =
          0.62 + Math.sin(elapsed * 1.3) * 0.14 + pulseEnergy * 0.55;
      }
    },
    applyFinish(next: FinishConfig) {
      mountainMat.color.setHex(next.darkChassisHex);
      mountainUniforms.uAccentColor.value.setHex(next.accentHex);
      archObsidianMat.color.setHex(next.darkChassisHex);
      archGoldMat.color.setHex(next.accentHex);
      archGoldMat.emissive.setHex(next.accentHex);
      terraceMat.color.setHex(next.darkChassisHex);
      terraceSeamMat.color.setHex(next.accentHex);
      terraceSeamMat.emissive.setHex(next.accentHex);
      veilUniforms.uAccentColor.value.setHex(next.accentHex);
      veilUniforms.uSecondaryColor.value.setHex(next.secondaryHex);
      ribbonUniforms.uColor.value.setHex(next.accentHex);
      ribbonUniforms.uSecondaryColor.value.setHex(next.secondaryHex);
      grandRingAMat.color.setHex(next.accentHex);
      grandRingBMat.color.setHex(next.secondaryHex);
      moonUniforms.uAccentColor.value.setHex(next.accentHex);
      moonUniforms.uSecondaryColor.value.setHex(next.secondaryHex);
      moonRingMat.color.setHex(next.accentHex);
      moteUniforms.uColor.value.setHex(next.accentHex);
    },
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}
