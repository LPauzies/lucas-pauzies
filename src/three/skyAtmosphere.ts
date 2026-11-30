import * as THREE from 'three';
import type { FinishConfig } from '../data/portfolio';

export interface SkyAtmosphereRig {
  group: THREE.Group;
  update: (
    elapsed: number,
    delta: number,
    pointerX: number,
    pointerY: number,
    travelVelocity: number,
    reducedMotion: boolean
  ) => void;
  applyFinish: (finish: FinishConfig) => void;
  dispose: () => void;
}

interface ShootingStar {
  line: THREE.Line;
  mat: THREE.LineBasicMaterial;
  origin: THREE.Vector3;
  dir: THREE.Vector3;
  age: number;
  duration: number;
  cooldown: number;
}

const _tmpStart = new THREE.Vector3();
const _tmpEnd = new THREE.Vector3();

/**
 * Living Celestial Sky Atmosphere:
 * 1. Procedural atmospheric twilight dome with slow volumetric aurora silk currents (GLSL)
 * 2. 1,400 multi-depth twinkling stars with soft circular bloom, orbital drift,
 *    pointer parallax, and dynamic acceleration during camera flight
 * 3. Periodic graceful shooting stars streaking across the upper celestial vault
 */
export function createSkyAtmosphere(finish: FinishConfig): SkyAtmosphereRig {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  // =========================================================================
  // 1. VOLUMETRIC AURORA SKY DOME (BackSide ShaderMaterial)
  // =========================================================================
  const domeGeo = track(new THREE.SphereGeometry(125, 48, 32));
  const domeUniforms = {
    uTime: { value: 0 },
    uZenithColor: { value: new THREE.Color(0x05070d) },
    uHorizonColor: { value: new THREE.Color(0x131927) },
    uAccentColor: { value: new THREE.Color(finish.accentHex) },
    uSecondaryColor: { value: new THREE.Color(finish.secondaryHex) },
    uPointer: { value: new THREE.Vector2(0, 0) },
  };

  const domeMat = track(
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: domeUniforms,
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uZenithColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uAccentColor;
        uniform vec3 uSecondaryColor;
        uniform vec2 uPointer;
        varying vec3 vWorldDir;

        float silkNoise(vec3 p) {
          float n = sin(p.x * 2.3 + uTime * 0.14) * cos(p.z * 2.1 - uTime * 0.11);
          n += 0.55 * sin(p.y * 3.4 - p.x * 1.9 + uTime * 0.19);
          n += 0.35 * cos(p.z * 4.2 + p.y * 2.7 - uTime * 0.15);
          return n * 0.5 + 0.5;
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float elev = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

          // Rich twilight sky gradient (deep zenith to soft architectural mist at horizon)
          float horizonBand = smoothstep(0.32, 0.54, elev) * (1.0 - smoothstep(0.54, 0.92, elev));
          vec3 baseSky = mix(uHorizonColor, uZenithColor, smoothstep(0.46, 0.88, elev));

          // Flowing silky celestial veil / nebula currents in the upper sky
          vec3 sampleDir = dir + vec3(uPointer.x * 0.08, uPointer.y * 0.05, 0.0);
          float veilA = silkNoise(sampleDir * 2.2);
          float veilB = silkNoise(sampleDir * 3.8 + vec3(1.7, -0.9, 2.3));
          float ribbon = smoothstep(0.52, 0.96, veilA * 0.65 + veilB * 0.35);

          float upperMask = smoothstep(0.47, 0.68, elev) * (1.0 - smoothstep(0.84, 0.98, elev));
          vec3 auroraTint = mix(uSecondaryColor, uAccentColor, smoothstep(0.25, 0.8, veilB));

          vec3 col = baseSky;
          col += auroraTint * ribbon * upperMask * 0.24;
          col += uAccentColor * horizonBand * 0.08;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  );
  const domeMesh = new THREE.Mesh(domeGeo, domeMat);
  domeMesh.renderOrder = -10;
  group.add(domeMesh);

  // =========================================================================
  // 2. 1,400 INTERACTIVE TWINKLING MULTI-DEPTH STARS (Custom Points Shader)
  // =========================================================================
  const starCount = 1400;
  const positions = new Float32Array(starCount * 3);
  const scales = new Float32Array(starCount);
  const phases = new Float32Array(starCount);
  const colors = new Float32Array(starCount * 3);

  const cWarm = new THREE.Color(finish.accentHex).lerp(new THREE.Color(0xffffff), 0.45);
  const cCool = new THREE.Color(finish.secondaryHex).lerp(new THREE.Color(0xffffff), 0.5);
  const cPure = new THREE.Color(0xf4f7fc);
  const cTmp = new THREE.Color();

  for (let i = 0; i < starCount; i++) {
    // Distribute stars across the upper & mid celestial hemisphere with depth parallax
    const u = ((i * 0.61803398875) % 1);
    const v = ((i * 0.38196601125 + 0.17) % 1);
    const theta = u * Math.PI * 2;
    const phi = Math.acos(1 - v * 0.88); // Upper dome & above horizon
    const radius = 38 + (i % 29) * 2.1;

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi) - 1.5;
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

    // Subtle varied brightness & size
    const isBright = i % 19 === 0;
    scales[i] = isBright ? 2.4 + (i % 5) * 0.4 : 0.75 + (i % 7) * 0.18;
    phases[i] = (i * 1.37) % (Math.PI * 2);

    if (i % 5 === 0) cTmp.copy(cWarm);
    else if (i % 3 === 0) cTmp.copy(cCool);
    else cTmp.copy(cPure);

    colors[i * 3] = cTmp.r;
    colors[i * 3 + 1] = cTmp.g;
    colors[i * 3 + 2] = cTmp.b;
  }

  const starGeo = track(new THREE.BufferGeometry());
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  starGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  starGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

  const starUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    uEnergy: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
  };

  const starMat = track(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: starUniforms,
      vertexShader: `
        attribute float aScale;
        attribute float aPhase;
        attribute vec3 aColor;
        uniform float uTime;
        uniform float uPixelRatio;
        uniform float uEnergy;
        uniform vec2 uPointer;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vec3 pos = position;

          // Subtle organic floating drift + gentle pointer field response
          float drift = sin(uTime * 0.45 + aPhase) * 0.35;
          pos.y += drift;
          pos.x += uPointer.x * (0.4 + 0.15 * sin(aPhase));
          pos.z += uPointer.y * (0.4 + 0.15 * cos(aPhase));

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          float twinkle = 0.55 + 0.45 * sin(uTime * (1.8 + mod(aPhase, 2.2)) + aPhase * 3.0);
          vAlpha = clamp(twinkle + uEnergy * 0.35, 0.15, 1.0);
          vColor = aColor;

          float distScale = 195.0 / max(12.0, -mvPosition.z);
          gl_PointSize = clamp(aScale * distScale * uPixelRatio * (1.0 + uEnergy * 0.3), 1.5, 14.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;

          // Crisp radiant star core with soft halo falloff
          float core = exp(-d * d * 26.0);
          float halo = smoothstep(0.5, 0.0, d) * 0.45;
          float intensity = core + halo;

          gl_FragColor = vec4(vColor, intensity * vAlpha);
        }
      `,
    })
  );

  const starPoints = new THREE.Points(starGeo, starMat);
  starPoints.frustumCulled = false;
  group.add(starPoints);

  // =========================================================================
  // 3. PERIODIC GRACEFUL SHOOTING STARS (4 tapered celestial streaks)
  // =========================================================================
  const shootingStars: ShootingStar[] = [];
  for (let i = 0; i < 4; i++) {
    const lineGeo = track(new THREE.BufferGeometry());
    const pts = new Float32Array(6);
    lineGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const lineMat = track(
      new THREE.LineBasicMaterial({
        color: finish.accentHex,
        transparent: true,
        opacity: 0,
        fog: false,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const line = new THREE.Line(lineGeo, lineMat);
    line.frustumCulled = false;
    group.add(line);

    const angle = (i / 4) * Math.PI * 2 + 0.5;
    const origin = new THREE.Vector3(
      Math.cos(angle) * 58,
      20 + i * 4.5,
      Math.sin(angle) * 58
    );
    const dir = new THREE.Vector3(
      -Math.sin(angle) * 0.9,
      -0.32,
      Math.cos(angle) * 0.9
    ).normalize();

    shootingStars.push({
      line,
      mat: lineMat,
      origin,
      dir,
      age: 0,
      duration: 1.15 + i * 0.2,
      cooldown: 1.8 + i * 2.7,
    });
  }

  let cumulativeSpin = 0;

  return {
    group,
    update(
      elapsed: number,
      delta: number,
      pointerX: number,
      pointerY: number,
      travelVelocity: number,
      reducedMotion: boolean
    ) {
      domeUniforms.uTime.value = reducedMotion ? 0 : elapsed;
      domeUniforms.uPointer.value.x = THREE.MathUtils.damp(
        domeUniforms.uPointer.value.x,
        pointerX,
        3.5,
        delta
      );
      domeUniforms.uPointer.value.y = THREE.MathUtils.damp(
        domeUniforms.uPointer.value.y,
        pointerY,
        3.5,
        delta
      );

      starUniforms.uTime.value = reducedMotion ? 0 : elapsed;
      starUniforms.uEnergy.value = THREE.MathUtils.damp(
        starUniforms.uEnergy.value,
        travelVelocity,
        5,
        delta
      );
      starUniforms.uPointer.value.copy(domeUniforms.uPointer.value);

      if (!reducedMotion) {
        // Noticeable graceful celestial rotation that accelerates gently during chapter flight
        cumulativeSpin += delta * (0.045 + travelVelocity * 0.24);
        starPoints.rotation.y = cumulativeSpin;
        starPoints.rotation.x = Math.sin(elapsed * 0.08) * 0.06;

        // Animate shooting stars periodically across the high sky
        shootingStars.forEach((s, idx) => {
          if (s.cooldown > 0) {
            s.cooldown -= delta;
            s.mat.opacity = 0;
            return;
          }
          s.age += delta;
          const t = s.age / s.duration;
          if (t >= 1) {
            s.age = 0;
            s.cooldown = 3.5 + ((idx * 2.3 + elapsed) % 4.5);
            const nextAngle = elapsed * 0.7 + idx * 1.9;
            s.origin.set(
              Math.cos(nextAngle) * 58,
              18 + ((idx * 4.7) % 12),
              Math.sin(nextAngle) * 58
            );
            s.dir
              .set(-Math.sin(nextAngle) * 0.92, -0.28, Math.cos(nextAngle) * 0.92)
              .normalize();
            s.mat.opacity = 0;
            return;
          }

          const headDist = t * 28;
          const tailDist = Math.max(0, headDist - 4.2);
          _tmpStart.copy(s.origin).addScaledVector(s.dir, tailDist);
          _tmpEnd.copy(s.origin).addScaledVector(s.dir, headDist);

          const attr = s.line.geometry.attributes.position as THREE.BufferAttribute;
          attr.setXYZ(0, _tmpStart.x, _tmpStart.y, _tmpStart.z);
          attr.setXYZ(1, _tmpEnd.x, _tmpEnd.y, _tmpEnd.z);
          attr.needsUpdate = true;
          s.mat.opacity = Math.sin(t * Math.PI) * 0.82;
        });
      }
    },
    applyFinish(next: FinishConfig) {
      domeUniforms.uAccentColor.value.setHex(next.accentHex);
      domeUniforms.uSecondaryColor.value.setHex(next.secondaryHex);
      domeUniforms.uZenithColor.value.setHex(next.backgroundHex);
      domeUniforms.uHorizonColor.value
        .setHex(next.darkChassisHex)
        .lerp(new THREE.Color(next.secondaryHex), 0.14);
      shootingStars.forEach((s) => s.mat.color.setHex(next.accentHex));
    },
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}
