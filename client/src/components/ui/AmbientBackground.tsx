import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const LOOP_PERIOD_SECONDS = 28;
const TWO_PI = Math.PI * 2;

const AURORA_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const AURORA_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uPhase;
  uniform vec2 uResolution;
  uniform vec2 uMouse;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p = rot * p * 2.02;
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 mouseShift = (uMouse - 0.5) * 0.14 * aspect;

    // Periodic circular drifts so the aurora loops seamlessly with zero jump
    vec2 driftA = vec2(cos(uPhase), sin(uPhase)) * 0.24;
    vec2 driftB = vec2(sin(uPhase * 2.0 + 1.2), cos(uPhase)) * 0.19;
    vec2 driftC = vec2(cos(uPhase - 0.7), sin(uPhase * 2.0)) * 0.22;

    vec2 p = uv * 1.45 - mouseShift * 0.5;

    float warp1 = fbm(p + driftA);
    float warp2 = fbm(p * 1.25 - driftB + warp1 * 0.45);
    float ribbon = fbm(p + vec2(warp1, warp2) * 0.7 + driftC);

    vec3 obsidian = vec3(0.027, 0.039, 0.071); // #070a12
    vec3 cyan     = vec3(0.0, 0.898, 1.0);     // #00e5ff
    vec3 indigo   = vec3(0.310, 0.275, 0.898); // #4f46e5
    vec3 teal     = vec3(0.051, 0.580, 0.533); // #0d9488

    // Soft localized aurora lobes positioned calmly away from center headline density
    float lobeCyan = smoothstep(0.95, 0.08, length(uv - (vec2(-0.46, 0.30) + driftA * 0.35 + mouseShift * 0.5)));
    float lobeIndigo = smoothstep(1.05, 0.10, length(uv - (vec2(0.50, 0.22) + driftB * 0.30 - mouseShift * 0.35)));
    float lobeTeal = smoothstep(1.10, 0.14, length(uv - (vec2(0.08, -0.44) + driftC * 0.35)));

    float flowMask = smoothstep(0.26, 0.84, ribbon);

    vec3 col = obsidian;
    col += cyan   * lobeCyan   * (0.045 + 0.075 * flowMask);
    col += indigo * lobeIndigo * (0.060 + 0.085 * smoothstep(0.22, 0.80, warp2));
    col += teal   * lobeTeal   * (0.035 + 0.055 * smoothstep(0.30, 0.86, warp1));

    // Gentle edge vignette keeps the focus anchored and contrast crisp
    float dist = length(vUv - 0.5) * 1.38;
    float vignette = smoothstep(1.15, 0.25, dist);
    col = mix(obsidian * 0.92, col, 0.35 + 0.65 * vignette);

    // Subtle film-like dithering prevents 8-bit gradient banding
    float dither = (hash(gl_FragCoord.xy) - 0.5) * (1.0 / 255.0);
    col += dither;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const NODE_VERTEX_SHADER = /* glsl */ `
  attribute float aScale;
  attribute float aPhaseOffset;

  uniform float uPhase;
  uniform float uPixelRatio;

  varying float vAlpha;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float pulse = 0.78 + 0.22 * sin(uPhase * 2.0 + aPhaseOffset);
    gl_PointSize = aScale * pulse * uPixelRatio * (140.0 / max(-mvPosition.z, 1.0));
    gl_Position = projectionMatrix * mvPosition;
    vAlpha = 0.42 + 0.28 * pulse;
  }
`;

const NODE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying float vAlpha;
  uniform vec3 uColor;

  void main() {
    vec2 centered = gl_PointCoord - 0.5;
    float r = length(centered) * 2.0;
    if (r > 1.0) discard;
    float core = smoothstep(0.55, 0.0, r);
    float halo = smoothstep(1.0, 0.12, r) * 0.42;
    gl_FragColor = vec4(uColor, (core * 0.82 + halo) * vAlpha);
  }
`;

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

export interface AmbientBackgroundProps {
  className?: string;
}

export function AmbientBackground({ className = "" }: AmbientBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglActive, setWebglActive] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglActive(false);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x070a12, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();

    const width = Math.max(container.clientWidth || window.innerWidth, 1);
    const height = Math.max(container.clientHeight || window.innerHeight, 1);
    renderer.setSize(width, height, false);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);

    // 1. Full-screen GLSL flowing dark aurora shader quad
    const auroraUniforms = {
      uPhase: { value: 0 },
      uResolution: { value: new THREE.Vector2(width * dpr, height * dpr) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    };

    const auroraGeometry = new THREE.PlaneGeometry(2, 2);
    const auroraMaterial = new THREE.ShaderMaterial({
      uniforms: auroraUniforms,
      vertexShader: AURORA_VERTEX_SHADER,
      fragmentShader: AURORA_FRAGMENT_SHADER,
      depthTest: false,
      depthWrite: false,
    });
    const auroraQuad = new THREE.Mesh(auroraGeometry, auroraMaterial);
    auroraQuad.frustumCulled = false;
    auroraQuad.renderOrder = -10;
    scene.add(auroraQuad);

    // 2. Sparse 3D floating geometric node constellation
    const constellationRig = new THREE.Group();
    scene.add(constellationRig);

    const isCompact = width < 768;
    const nodeCount = isCompact ? 32 : 52;
    const linkDistance = isCompact ? 3.5 : 3.9;
    const spreadX = isCompact ? 12 : 20;
    const spreadY = isCompact ? 12 : 12.5;
    const spreadZ = 9;

    const rand = createSeededRandom(202607);
    const basePositions = new Float32Array(nodeCount * 3);
    const livePositions = new Float32Array(nodeCount * 3);
    const scales = new Float32Array(nodeCount);
    const phaseOffsets = new Float32Array(nodeCount);
    const amplitudes = new Float32Array(nodeCount);

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      const x = (rand() - 0.5) * spreadX;
      const y = (rand() - 0.5) * spreadY;
      const z = (rand() - 0.5) * spreadZ - 1.5;
      basePositions[i3] = x;
      basePositions[i3 + 1] = y;
      basePositions[i3 + 2] = z;
      livePositions[i3] = x;
      livePositions[i3 + 1] = y;
      livePositions[i3 + 2] = z;
      scales[i] = 0.28 + rand() * 0.44;
      phaseOffsets[i] = rand() * TWO_PI;
      amplitudes[i] = 0.14 + rand() * 0.24;
    }

    const nodeGeometry = new THREE.BufferGeometry();
    const positionAttr = new THREE.BufferAttribute(livePositions, 3);
    positionAttr.setUsage(THREE.DynamicDrawUsage);
    nodeGeometry.setAttribute("position", positionAttr);
    nodeGeometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    nodeGeometry.setAttribute("aPhaseOffset", new THREE.BufferAttribute(phaseOffsets, 1));

    const nodeUniforms = {
      uPhase: { value: 0 },
      uPixelRatio: { value: dpr },
      uColor: { value: new THREE.Color("#67e8f9") },
    };

    const nodeMaterial = new THREE.ShaderMaterial({
      uniforms: nodeUniforms,
      vertexShader: NODE_VERTEX_SHADER,
      fragmentShader: NODE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const nodePoints = new THREE.Points(nodeGeometry, nodeMaterial);
    constellationRig.add(nodePoints);

    // Precompute sparse stable edge pairs from rest positions so topology stays calm
    const edgePairs: number[] = [];
    const maxEdges = isCompact ? 55 : 95;
    for (let i = 0; i < nodeCount && edgePairs.length / 2 < maxEdges; i++) {
      for (let j = i + 1; j < nodeCount && edgePairs.length / 2 < maxEdges; j++) {
        const dx = basePositions[i * 3] - basePositions[j * 3];
        const dy = basePositions[i * 3 + 1] - basePositions[j * 3 + 1];
        const dz = basePositions[i * 3 + 2] - basePositions[j * 3 + 2];
        const dist = Math.hypot(dx, dy, dz);
        if (dist < linkDistance) {
          edgePairs.push(i, j);
        }
      }
    }

    const edgeCount = edgePairs.length / 2;
    const linePositions = new Float32Array(edgeCount * 6);
    const lineColors = new Float32Array(edgeCount * 6);
    const cyanColor = new THREE.Color("#22d3ee");
    const indigoColor = new THREE.Color("#6366f1");
    const scratchColor = new THREE.Color();

    for (let e = 0; e < edgeCount; e++) {
      const a = edgePairs[e * 2];
      const b = edgePairs[e * 2 + 1];
      const blend = (e % 7) / 6;
      scratchColor.copy(cyanColor).lerp(indigoColor, blend);
      const dx = basePositions[a * 3] - basePositions[b * 3];
      const dy = basePositions[a * 3 + 1] - basePositions[b * 3 + 1];
      const dz = basePositions[a * 3 + 2] - basePositions[b * 3 + 2];
      const distFactor = Math.max(0.15, 1 - Math.hypot(dx, dy, dz) / linkDistance);
      const c6 = e * 6;
      lineColors[c6] = scratchColor.r * distFactor;
      lineColors[c6 + 1] = scratchColor.g * distFactor;
      lineColors[c6 + 2] = scratchColor.b * distFactor;
      lineColors[c6 + 3] = scratchColor.r * distFactor;
      lineColors[c6 + 4] = scratchColor.g * distFactor;
      lineColors[c6 + 5] = scratchColor.b * distFactor;
    }

    const lineGeometry = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(linePositions, 3);
    linePosAttr.setUsage(THREE.DynamicDrawUsage);
    lineGeometry.setAttribute("position", linePosAttr);
    lineGeometry.setAttribute("color", new THREE.BufferAttribute(lineColors, 3));

    const lineMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const constellationLines = new THREE.LineSegments(lineGeometry, lineMaterial);
    constellationRig.add(constellationLines);

    // 3. Subtle architectural wireframe polyhedra tucked calmly on the flanks
    const icoBaseGeo = new THREE.IcosahedronGeometry(2.6, 1);
    const icoEdgesGeo = new THREE.EdgesGeometry(icoBaseGeo);
    icoBaseGeo.dispose();
    const icoMaterial = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.055,
      depthWrite: false,
    });
    const icoWire = new THREE.LineSegments(icoEdgesGeo, icoMaterial);
    icoWire.position.set(isCompact ? 4.8 : 7.8, 2.2, -5.5);
    constellationRig.add(icoWire);

    const octBaseGeo = new THREE.OctahedronGeometry(2.1, 0);
    const octEdgesGeo = new THREE.EdgesGeometry(octBaseGeo);
    octBaseGeo.dispose();
    const octMaterial = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.06,
      depthWrite: false,
    });
    const octWire = new THREE.LineSegments(octEdgesGeo, octMaterial);
    octWire.position.set(isCompact ? -4.5 : -7.6, -2.5, -4.8);
    constellationRig.add(octWire);

    const updateNodePositions = (phase: number) => {
      for (let i = 0; i < nodeCount; i++) {
        const i3 = i * 3;
        const offset = phaseOffsets[i];
        const amp = amplitudes[i];
        livePositions[i3] = basePositions[i3] + Math.cos(phase + offset) * amp * 0.7;
        livePositions[i3 + 1] = basePositions[i3 + 1] + Math.sin(phase + offset) * amp;
        livePositions[i3 + 2] =
          basePositions[i3 + 2] + Math.sin(phase * 2.0 + offset) * amp * 0.45;
      }
      positionAttr.needsUpdate = true;

      for (let e = 0; e < edgeCount; e++) {
        const a3 = edgePairs[e * 2] * 3;
        const b3 = edgePairs[e * 2 + 1] * 3;
        const c6 = e * 6;
        linePositions[c6] = livePositions[a3];
        linePositions[c6 + 1] = livePositions[a3 + 1];
        linePositions[c6 + 2] = livePositions[a3 + 2];
        linePositions[c6 + 3] = livePositions[b3];
        linePositions[c6 + 4] = livePositions[b3 + 1];
        linePositions[c6 + 5] = livePositions[b3 + 2];
      }
      linePosAttr.needsUpdate = true;
    };

    // Mouse parallax targets & damped current values
    const targetMouse = { x: 0.5, y: 0.5 };
    const currentMouse = { x: 0.5, y: 0.5 };

    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = e.clientX / Math.max(window.innerWidth, 1);
      targetMouse.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const handleResize = () => {
      if (!renderer || !container) return;
      const nextWidth = Math.max(container.clientWidth || window.innerWidth, 1);
      const nextHeight = Math.max(container.clientHeight || window.innerHeight, 1);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      renderer.setPixelRatio(nextDpr);
      renderer.setSize(nextWidth, nextHeight, false);
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();

      auroraUniforms.uResolution.value.set(nextWidth * nextDpr, nextHeight * nextDpr);
      nodeUniforms.uPixelRatio.value = nextDpr;

      if (!shouldAnimate()) {
        renderer.render(scene, camera);
      }
    };

    // Motion preference, tab visibility, and intersection gating
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isIntersecting = true;
    let isContextLost = false;
    let disposed = false;

    const timer = new THREE.Timer();
    timer.connect(document);

    const shouldAnimate = () =>
      !disposed &&
      !isContextLost &&
      !reduceQuery.matches &&
      !document.hidden &&
      isIntersecting;

    const renderFrame = (delta: number, elapsed: number) => {
      const phase = ((elapsed % LOOP_PERIOD_SECONDS) / LOOP_PERIOD_SECONDS) * TWO_PI;

      // Frame-rate-independent damping for buttery pointer parallax
      currentMouse.x = THREE.MathUtils.damp(currentMouse.x, targetMouse.x, 3.2, delta);
      currentMouse.y = THREE.MathUtils.damp(currentMouse.y, targetMouse.y, 3.2, delta);

      auroraUniforms.uPhase.value = phase;
      auroraUniforms.uMouse.value.set(currentMouse.x, currentMouse.y);
      nodeUniforms.uPhase.value = phase;

      updateNodePositions(phase);

      const parallaxX = (currentMouse.x - 0.5) * 0.9;
      const parallaxY = (currentMouse.y - 0.5) * 0.65;

      constellationRig.rotation.y = THREE.MathUtils.damp(
        constellationRig.rotation.y,
        parallaxX * 0.14 + Math.sin(phase) * 0.04,
        2.8,
        delta
      );
      constellationRig.rotation.x = THREE.MathUtils.damp(
        constellationRig.rotation.x,
        -parallaxY * 0.10 + Math.cos(phase) * 0.025,
        2.8,
        delta
      );

      camera.position.x = THREE.MathUtils.damp(camera.position.x, parallaxX * 0.6, 2.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, parallaxY * 0.45, 2.5, delta);
      camera.lookAt(0, 0, -1.5);

      icoWire.rotation.y = phase * 0.5;
      icoWire.rotation.x = Math.sin(phase) * 0.35;
      octWire.rotation.y = -phase * 0.5;
      octWire.rotation.z = Math.cos(phase) * 0.3;

      renderer?.render(scene, camera);
    };

    const animate = () => {
      timer.update();
      const delta = Math.min(timer.getDelta(), 0.1);
      const elapsed = timer.getElapsed();
      renderFrame(delta, elapsed);
    };

    const syncLoopState = () => {
      if (!renderer) return;
      if (shouldAnimate()) {
        timer.reset();
        renderer.setAnimationLoop(animate);
      } else {
        renderer.setAnimationLoop(null);
      }
    };

    // Always render one crisp static frame immediately (covers reduced-motion too)
    updateNodePositions(0);
    renderer.render(scene, camera);
    syncLoopState();

    const handleVisibilityChange = () => syncLoopState();
    const handleReducedMotionChange = () => {
      syncLoopState();
      if (!shouldAnimate() && !isContextLost) {
        updateNodePositions(0);
        renderer?.render(scene, camera);
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      setWebglActive(false);
      renderer?.setAnimationLoop(null);
    };

    const handleContextRestored = () => {
      isContextLost = false;
      setWebglActive(true);
      updateNodePositions(0);
      renderer?.render(scene, camera);
      syncLoopState();
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isIntersecting = entry.isIntersecting;
        syncLoopState();
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(container);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reduceQuery.addEventListener("change", handleReducedMotionChange);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    return () => {
      disposed = true;
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reduceQuery.removeEventListener("change", handleReducedMotionChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);

      renderer?.setAnimationLoop(null);
      timer.dispose();

      auroraGeometry.dispose();
      auroraMaterial.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      icoEdgesGeo.dispose();
      icoMaterial.dispose();
      octEdgesGeo.dispose();
      octMaterial.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden bg-ink-950 ${className}`}
    >
      {/* Seamless CSS animated mesh gradient fallback */}
      <div className="ambient-mesh-fallback absolute inset-0" />

      {/* Three.js WebGL aurora + sparse 3D constellation layer */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
          webglActive ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Subtle architectural micro-grid texture */}
      <div
        className="absolute inset-0 bg-grid-fade bg-[size:64px_64px] opacity-[0.38]"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 65% at 50% 25%, #000 18%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 65% at 50% 25%, #000 18%, transparent 78%)",
        }}
      />

      {/* Crisp readability scrim over WebGL canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 58% at 50% 34%, rgba(7,10,18,0.16) 0%, rgba(7,10,18,0.62) 100%), linear-gradient(180deg, rgba(7,10,18,0.42) 0%, rgba(7,10,18,0.18) 38%, rgba(7,10,18,0.68) 100%)",
        }}
      />
    </div>
  );
}

export default AmbientBackground;
