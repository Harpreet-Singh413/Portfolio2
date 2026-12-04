import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vElevation;

  // Compact 3D Simplex Noise (Ashima Arts)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float waveHeight(vec2 p) {
    float t = uTime * 0.09;
    vec2 drift = vec2(uMouse.x * 0.12, -uScroll * 0.38 + uMouse.y * 0.09);
    vec2 q = p + drift;

    // Organic low-frequency warp so silk folds curve naturally
    float warp = snoise(vec3(q * 0.68 + vec2(t * 0.32, -t * 0.22), t * 0.42));
    float detail = snoise(vec3(q * 1.35 - vec2(t * 0.24, t * 0.18), t * 0.35 + 11.3));

    // Sweeping diagonal silk folds sized to show 4-6 distinct crests across the viewport
    float fold1 = sin(q.x * 1.75 + q.y * 2.55 - t * 1.05 + warp * 2.15) * 0.26;
    float fold2 = cos(q.x * 2.65 - q.y * 1.95 + t * 0.72 + detail * 1.45) * 0.12;

    return fold1 + fold2 + warp * 0.20 + detail * 0.09;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float h = waveHeight(pos.xy);
    pos.z += h;
    vElevation = h;

    // Smooth finite-difference normal in local space
    float eps = 0.025;
    float hx = waveHeight(position.xy + vec2(eps, 0.0));
    float hy = waveHeight(position.xy + vec2(0.0, eps));
    vec3 localNormal = normalize(vec3(h - hx, h - hy, eps));

    vec4 worldPos = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPos.xyz;
    vNormal = normalize(mat3(modelMatrix) * localNormal);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec2 vUv;
  varying float vElevation;

  void main() {
    vec3 obsidian = vec3(0.0431, 0.0353, 0.0314);  // #0B0908
    vec3 charcoal = vec3(0.1100, 0.0880, 0.0720);  // Warm charcoal #1C1612
    vec3 amber    = vec3(0.7843, 0.5412, 0.2941);  // #C88A4B
    vec3 goldRim  = vec3(0.8863, 0.6588, 0.4000);  // #E2A866

    vec3 N = normalize(vNormal);

    // Subtle micro-silk normal ripple
    float silkRipple = sin(vWorldPos.x * 5.2 + vWorldPos.y * 3.8 + uTime * 0.22) * 0.025;
    N = normalize(N + vec3(silkRipple, silkRipple * 0.65, 0.0));

    vec3 V = normalize(cameraPosition - vWorldPos);

    // Grazing key light from upper-right steered smoothly by mouse parallax
    vec3 keyDir = normalize(vec3(
      0.58 + uMouse.x * 0.28,
      0.78 + uMouse.y * 0.22,
      0.24
    ));

    // Subtle warm counter-rim from lower-left to define dark troughs
    vec3 fillDir = normalize(vec3(-0.65, -0.52, 0.34));

    // Matte obsidian troughs vs warm charcoal slopes
    float crestMask = smoothstep(-0.34, 0.38, vElevation);
    vec3 baseColor = mix(obsidian, charcoal, crestMask);

    // Directional slope lighting
    float keyNdotL = max(dot(N, keyDir), 0.0);
    float keyDiffuse = pow(keyNdotL, 1.8) * 0.12;

    float fillNdotL = max(dot(N, fillDir), 0.0);
    float fillDiffuse = pow(fillNdotL, 2.2) * 0.05;

    // Grazing Fresnel rim highlight along wave crests
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.3);
    float rimMask = fresnel * smoothstep(-0.18, 0.42, vElevation) * (0.30 + 0.70 * keyNdotL);

    // Liquid-silk specular sheen tracing each wave ridge
    vec3 H = normalize(keyDir + V);
    float spec = pow(max(dot(N, H), 0.0), 11.0) * (0.13 + 0.10 * crestMask);

    vec3 color = baseColor;
    color += amber * (keyDiffuse + fillDiffuse);
    color += mix(amber, goldRim, crestMask * 0.75) * (rimMask * 0.30);
    color += mix(amber, goldRim, 0.65) * spec;

    // Soft radial vignette fading into #0B0908 at outer corners while keeping wave folds clear
    vec2 screenUv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
    float dist = length((screenUv - 0.5) * vec2(0.95, 1.0));
    float vignette = smoothstep(0.98, 0.18, dist);
    color = mix(obsidian, color, 0.30 + 0.70 * vignette);

    // Subtle micro-dither + clamp peak brightness (~15-25%) for dark-luxury contrast
    float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
    color = clamp(color + dither, obsidian, vec3(0.27, 0.19, 0.13));

    gl_FragColor = vec4(color, 1.0);
  }
`;

const FILM_GRAIN_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export const ObsidianWaveBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.prepend(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0908);

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      50,
    );
    camera.position.set(0, -0.35, 3.6);
    camera.lookAt(0, 0.05, 0);

    const geometry = new THREE.PlaneGeometry(14, 11, 220, 180);
    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -0.56;
    scene.add(mesh);

    const syncViewportSize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);

      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      uniforms.uResolution.value.set(w * dpr, h * dpr);
    };

    syncViewportSize();

    // Heavily damped pointer parallax & scroll drift targets
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    let targetScroll = window.scrollY / Math.max(1, window.innerHeight);
    let currentScroll = targetScroll;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetMouseY = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };

    const onScroll = () => {
      targetScroll = window.scrollY / Math.max(1, window.innerHeight);
    };

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      if (!prefersReduced) {
        uniforms.uTime.value += dt;
      }

      // Smooth damped interpolation
      currentMouseX += (targetMouseX - currentMouseX) * 0.035;
      currentMouseY += (targetMouseY - currentMouseY) * 0.035;
      currentScroll += (targetScroll - currentScroll) * 0.045;

      uniforms.uMouse.value.set(currentMouseX, currentMouseY);
      uniforms.uScroll.value = currentScroll;

      camera.position.x = currentMouseX * 0.09;
      camera.position.y = -0.35 + currentMouseY * 0.06;
      camera.lookAt(0, 0.05, 0);

      renderer?.render(scene, camera);
    };

    const tick = (now: number) => {
      if (document.hidden || prefersReduced) {
        rafId = 0;
        return;
      }
      renderFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReduced) {
        renderer?.render(scene, camera);
        return;
      }
      if (!rafId && !document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        stopLoop();
        renderer?.render(scene, camera);
      } else {
        startLoop();
      }
    };

    const onResize = () => {
      syncViewportSize();
      if (prefersReduced || document.hidden) {
        renderer?.render(scene, camera);
      }
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    motionQuery.addEventListener('change', onMotionChange);

    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);

      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none bg-[#0B0908]"
    >
      {/* Subtle 2.5% CSS film-grain overlay to prevent banding in dark gradients */}
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay"
        style={{ backgroundImage: FILM_GRAIN_DATA_URI }}
      />
    </div>
  );
};
