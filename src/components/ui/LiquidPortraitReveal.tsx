import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

interface LiquidPortraitRevealProps {
  avatarSrc: string;
  realSrc: string;
  alt: string;
  className?: string;
  monochrome?: boolean;
  active?: boolean;
}

const SIM_W = 108;
const SIM_H = 144;
const SIM_CELLS = SIM_W * SIM_H;

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    vUv.y = 1.0 - vUv.y;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  varying vec2 vUv;

  uniform sampler2D uAvatarTex;
  uniform sampler2D uRealTex;
  uniform sampler2D uSimTex;
  uniform float uMonochrome;

  vec3 toMono(vec3 c) {
    float l = dot(c, vec3(0.299, 0.587, 0.114));
    // Match Bold mode crisp contrast (~1.15)
    l = clamp((l - 0.5) * 1.15 + 0.49, 0.0, 1.0);
    return vec3(l);
  }

  vec4 sampleImage(sampler2D tex, vec2 uv) {
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
      return vec4(0.0);
    }
    return texture2D(tex, uv);
  }

  void main() {
    vec4 sim = texture2D(uSimTex, vUv);

    // Unpack wave height [-1, 1], surface slope normal [-1, 1], and liquid wake [0, 1]
    float waveH = (sim.r - 0.5) * 2.0;
    vec2 normal = (sim.gb - 0.5) * 2.0;
    float wake = sim.a;

    // Optical water refraction displacement + subtle chromatic dispersion on strong ripples
    vec2 topDisp = normal * 0.044;
    vec2 realDisp = normal * 0.026;
    vec2 chroma = normal * 0.0055;

    // Sample top 3D avatar through rippled water surface
    vec4 avBase = sampleImage(uAvatarTex, vUv + topDisp);
    float avR = sampleImage(uAvatarTex, vUv + topDisp + chroma).r;
    float avB = sampleImage(uAvatarTex, vUv + topDisp - chroma).b;
    vec3 avRgb = mix(avBase.rgb, vec3(avR, avBase.g, avB), clamp(length(normal) * 1.9, 0.0, 0.78));
    vec4 avatarCol = vec4(avRgb, avBase.a);

    // Sample underlying real portrait with gentler depth refraction
    vec4 reBase = sampleImage(uRealTex, vUv + realDisp);
    float reR = sampleImage(uRealTex, vUv + realDisp + chroma * 0.6).r;
    float reB = sampleImage(uRealTex, vUv + realDisp - chroma * 0.6).b;
    vec3 reRgb = mix(reBase.rgb, vec3(reR, reBase.g, reB), clamp(length(normal) * 1.4, 0.0, 0.55));
    vec4 realCol = vec4(reRgb, reBase.a);

    // Organic liquid-parting boundary perturbed by traveling water ripples
    float organicMask = wake + waveH * 0.19;
    float reveal = smoothstep(0.14, 0.50, organicMask);

    // Halo-free alpha-weighted blend between 3D avatar and aligned real photo
    float outAlpha = mix(avatarCol.a, realCol.a, reveal);
    if (outAlpha < 0.004) {
      discard;
    }

    float avWeight = (1.0 - reveal) * avatarCol.a;
    float reWeight = reveal * realCol.a;
    vec3 blendedRgb = (avatarCol.rgb * avWeight + realCol.rgb * reWeight) / max(avWeight + reWeight, 0.0001);

    // Water surface specular glints + glossy meniscus rim where the finger parts the liquid
    vec3 surfN = normalize(vec3(normal * 2.8, 1.0));
    vec3 lightDir = normalize(vec3(-0.35, -0.55, 0.76));
    float spec = pow(max(dot(surfN, lightDir), 0.0), 14.0);
    float slopeEnergy = clamp(length(normal) * 2.2, 0.0, 1.0);
    float meniscus = reveal * (1.0 - reveal) * 4.0;

    // Crisp glossy water caustic glint & subtle wave trough depth
    vec3 waterHighlight = vec3(0.98, 1.0, 0.96) * (spec * slopeEnergy * 0.72 + meniscus * 0.20);
    vec3 waterShadow = vec3(0.05, 0.09, 0.08) * clamp(-waveH * 0.22, 0.0, 0.16);

    vec3 finalRgb = clamp(blendedRgb + waterHighlight - waterShadow, 0.0, 1.0);

    if (uMonochrome > 0.5) {
      finalRgb = toMono(finalRgb);
    }

    // Output premultiplied alpha for crisp transparent compositing over Hero ink wash
    gl_FragColor = vec4(finalRgb * outAlpha, outAlpha);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);

    return null;
  }

  return shader;
}

function createImageTexture(
  gl: WebGLRenderingContext,
  img: HTMLImageElement
): WebGLTexture | null {
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);

  return tex;
}

export default function LiquidPortraitReveal({
  avatarSrc,
  realSrc,
  alt,
  className = "",
  monochrome = false,
  active = true,
}: LiquidPortraitRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawFrameRef = useRef<(() => void) | null>(null);
  const activeRef = useRef(active);
  const monochromeRef = useRef(monochrome);
  activeRef.current = active;
  monochromeRef.current = monochrome;

  const [fallbackMode, setFallbackMode] = useState(false);
  const [reduced] = useState(() => prefersReducedMotion());
  const [hoveredFallback, setHoveredFallback] = useState(false);

  useEffect(() => {
    if (reduced || fallbackMode) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      setFallbackMode(true);

      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallbackMode(true);

      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setFallbackMode(true);

      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallbackMode(true);

      return;
    }

    gl.useProgram(program);

    // Full-quad geometry
    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uAvatarLoc = gl.getUniformLocation(program, "uAvatarTex");
    const uRealLoc = gl.getUniformLocation(program, "uRealTex");
    const uSimLoc = gl.getUniformLocation(program, "uSimTex");
    const uMonoLoc = gl.getUniformLocation(program, "uMonochrome");

    // ── Shallow-water heightfield & liquid wake buffers ──────────
    let wavePrev = new Float32Array(SIM_CELLS);
    let waveCurr = new Float32Array(SIM_CELLS);
    let waveNext = new Float32Array(SIM_CELLS);

    let wakeCurr = new Float32Array(SIM_CELLS);
    let wakeNext = new Float32Array(SIM_CELLS);

    const simBytes = new Uint8Array(SIM_CELLS * 4);
    for (let i = 0; i < SIM_CELLS; i++) {
      simBytes[i * 4] = 128;
      simBytes[i * 4 + 1] = 128;
      simBytes[i * 4 + 2] = 128;
      simBytes[i * 4 + 3] = 0;
    }

    const simTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, simTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      SIM_W,
      SIM_H,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      simBytes
    );

    let avatarTex: WebGLTexture | null = null;
    let realTex: WebGLTexture | null = null;
    let texturesReady = false;
    let disposed = false;

    let rafId = 0;
    let isRunning = false;
    let lastX = -1;
    let lastY = -1;
    let insidePortrait = false;
    let hoverU = -1;
    let hoverV = -1;

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    // Inject a smooth finger-dip ripple + liquid reveal wake into simulation grids
    const disturbAt = (
      u: number,
      v: number,
      waveStrength: number,
      wakeStrength: number,
      radiusCells: number
    ) => {
      const cx = u * (SIM_W - 1);
      const cy = v * (SIM_H - 1);
      const rInt = Math.ceil(radiusCells * 1.45);
      const rSq = radiusCells * radiusCells;
      const waveRSq = (radiusCells * 0.62) * (radiusCells * 0.62);

      const minY = Math.max(1, Math.floor(cy) - rInt);
      const maxY = Math.min(SIM_H - 2, Math.ceil(cy) + rInt);
      const minX = Math.max(1, Math.floor(cx) - rInt);
      const maxX = Math.min(SIM_W - 2, Math.ceil(cx) + rInt);

      for (let y = minY; y <= maxY; y++) {
        const dy = y - cy;
        const row = y * SIM_W;
        for (let x = minX; x <= maxX; x++) {
          const dx = x - cx;
          const d2 = dx * dx + dy * dy;
          if (d2 > rSq * 2.1) continue;

          const idx = row + x;
          // Liquid reveal brush (soft Gaussian finger wake)
          const wakeFalloff = Math.exp(-d2 / (rSq * 0.72));
          const nextWake = wakeCurr[idx] + wakeStrength * wakeFalloff;
          wakeCurr[idx] = nextWake > 1.05 ? 1.05 : nextWake;

          // Finger-dip wave depression + outer ring push
          if (waveStrength !== 0) {
            const waveFalloff = Math.exp(-d2 / (waveRSq * 0.75));
            const nextWave = waveCurr[idx] - waveStrength * waveFalloff;
            waveCurr[idx] = Math.max(-1.3, Math.min(1.3, nextWave));
          }
        }
      }
    };

    const drawFrame = () => {
      if (!texturesReady || !avatarTex || !realTex) return;

      resizeCanvas();
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(program);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, avatarTex);
      gl.uniform1i(uAvatarLoc, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, realTex);
      gl.uniform1i(uRealLoc, 1);

      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, simTex);
      gl.texSubImage2D(
        gl.TEXTURE_2D,
        0,
        0,
        0,
        SIM_W,
        SIM_H,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        simBytes
      );
      gl.uniform1i(uSimLoc, 2);

      gl.uniform1f(uMonoLoc, monochromeRef.current ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const stepSimulation = (): number => {
      // Gentle ongoing dip while cursor rests over the portrait
      if (insidePortrait && activeRef.current && hoverU >= 0 && hoverV >= 0) {
        disturbAt(hoverU, hoverV, 0.045, 0.28, 13.5);
      }

      let maxEnergy = 0;

      // 1. Step 2D damped shallow-water wave equation + liquid wake diffusion/heal
      for (let y = 1; y < SIM_H - 1; y++) {
        const row = y * SIM_W;
        const rowUp = row - SIM_W;
        const rowDn = row + SIM_W;

        for (let x = 1; x < SIM_W - 1; x++) {
          const i = row + x;

          // Wave equation: h_next = avg4*2 - h_prev, natural water viscosity damping
          const avgNeighbors =
            (waveCurr[i - 1] +
              waveCurr[i + 1] +
              waveCurr[rowUp + x] +
              waveCurr[rowDn + x]) *
            0.5;
          const hNext = (avgNeighbors - wavePrev[i]) * 0.968;
          waveNext[i] = hNext;

          // Liquid wake: smooth diffusion + organic ~1.6s heal back to 3D avatar
          const wakeAvg =
            (wakeCurr[i - 1] +
              wakeCurr[i + 1] +
              wakeCurr[rowUp + x] +
              wakeCurr[rowDn + x]) *
            0.25;
          const wNext = (wakeCurr[i] * 0.8 + wakeAvg * 0.2) * 0.971;
          wakeNext[i] = wNext < 0.002 ? 0 : wNext;

          const energy = Math.abs(hNext) + wNext;
          if (energy > maxEnergy) maxEnergy = energy;
        }
      }

      // Swap buffers
      const tmpW = wavePrev;
      wavePrev = waveCurr;
      waveCurr = waveNext;
      waveNext = tmpW;

      const tmpK = wakeCurr;
      wakeCurr = wakeNext;
      wakeNext = tmpK;

      // 2. Pack height, dx/dy normals, and wake alpha into RGBA texture bytes
      for (let y = 1; y < SIM_H - 1; y++) {
        const row = y * SIM_W;
        const rowUp = row - SIM_W;
        const rowDn = row + SIM_W;

        for (let x = 1; x < SIM_W - 1; x++) {
          const i = row + x;
          const h = waveCurr[i];
          const dx = (waveCurr[i + 1] - waveCurr[i - 1]) * 1.45;
          const dy = (waveCurr[rowDn + x] - waveCurr[rowUp + x]) * 1.45;
          const w = wakeCurr[i];

          const o = i * 4;
          simBytes[o] = Math.max(0, Math.min(255, Math.round(128 + h * 110)));
          simBytes[o + 1] = Math.max(0, Math.min(255, Math.round(128 + dx * 127)));
          simBytes[o + 2] = Math.max(0, Math.min(255, Math.round(128 + dy * 127)));
          simBytes[o + 3] = Math.max(0, Math.min(255, Math.round(w * 255)));
        }
      }

      return maxEnergy;
    };

    const tick = () => {
      if (disposed) return;

      const energy = stepSimulation();
      drawFrame();

      if (energy > 0.004 || insidePortrait) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        isRunning = false;
      }
    };

    const ensureLoop = () => {
      if (!isRunning && texturesReady && !disposed) {
        isRunning = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Load both aligned 896x1200 portrait textures
    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });

    Promise.all([loadImg(avatarSrc), loadImg(realSrc)])
      .then(([avImg, reImg]) => {
        if (disposed) return;
        avatarTex = createImageTexture(gl, avImg);
        realTex = createImageTexture(gl, reImg);
        texturesReady = Boolean(avatarTex && realTex);
        drawFrame();
      })
      .catch(() => {
        if (!disposed) setFallbackMode(true);
      });

    // Shared helper to map viewport client coordinates into portrait ripple space
    const feedPoint = (clientX: number, clientY: number, isStart = false) => {
      if (!activeRef.current || !texturesReady) {
        insidePortrait = false;
        lastX = -1;
        lastY = -1;

        return false;
      }

      const rect = container.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return false;

      const u = (clientX - rect.left) / rect.width;
      const v = (clientY - rect.top) / rect.height;

      const isInside = u >= 0.02 && u <= 0.98 && v >= 0.02 && v <= 0.96;

      if (!isInside) {
        insidePortrait = false;
        lastX = -1;
        lastY = -1;

        return false;
      }

      insidePortrait = true;
      hoverU = u;
      hoverV = v;

      if (isStart || lastX < 0 || lastY < 0) {
        // Finger dip splash on enter / touchstart
        disturbAt(u, v, isStart ? 1.05 : 0.95, isStart ? 0.92 : 0.82, isStart ? 15.5 : 15.0);
      } else {
        const dx = u - lastX;
        const dy = v - lastY;
        const dist = Math.hypot(dx, dy);
        // Interpolate along drag stroke for continuous silky water wake
        const steps = Math.max(1, Math.min(20, Math.ceil(dist * 80)));
        const speedBoost = Math.min(1.45, 0.6 + dist * 16);

        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          const su = lastX + dx * t;
          const sv = lastY + dy * t;
          disturbAt(su, sv, 0.42 * speedBoost, 0.56, 14.5);
        }
      }

      lastX = u;
      lastY = v;
      ensureLoop();

      return true;
    };

    // Desktop mouse hover/drag mapped globally so layout wrappers never block ripples
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      feedPoint(e.clientX, e.clientY, false);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      feedPoint(e.clientX, e.clientY, true);
    };

    // Dedicated mobile touch-drag listeners directly on the portrait container
    let activeTouchId: number | null = null;

    const handleTouchStart = (e: TouchEvent) => {
      if (!activeRef.current || !texturesReady) return;
      const touch = e.changedTouches?.[0] ?? e.touches?.[0];
      if (!touch) return;
      activeTouchId = touch.identifier;
      if (feedPoint(touch.clientX, touch.clientY, true)) {
        e.preventDefault();
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (activeTouchId === null || !activeRef.current || !texturesReady) return;
      const list = e.touches ? Array.from(e.touches) : [];
      const touch =
        list.find((t) => t.identifier === activeTouchId) ?? list[0];
      if (!touch) return;
      // Keep page from scrolling while dragging finger across the portrait water surface
      e.preventDefault();
      feedPoint(touch.clientX, touch.clientY, false);
    };

    const handleTouchEnd = () => {
      activeTouchId = null;
      insidePortrait = false;
      lastX = -1;
      lastY = -1;
    };

    const handlePointerLeaveWindow = () => {
      insidePortrait = false;
      lastX = -1;
      lastY = -1;
    };

    drawFrameRef.current = drawFrame;

    const ro = new ResizeObserver(() => {
      drawFrame();
    });
    ro.observe(container);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    container.addEventListener("touchstart", handleTouchStart, { passive: false });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });
    container.addEventListener("touchend", handleTouchEnd, { passive: true });
    container.addEventListener("touchcancel", handleTouchEnd, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeaveWindow);

    return () => {
      disposed = true;
      drawFrameRef.current = null;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("touchend", handleTouchEnd);
      container.removeEventListener("touchcancel", handleTouchEnd);
      document.removeEventListener("pointerleave", handlePointerLeaveWindow);
      if (avatarTex) gl.deleteTexture(avatarTex);
      if (realTex) gl.deleteTexture(realTex);
      if (simTex) gl.deleteTexture(simTex);
      gl.deleteBuffer(quadBuf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [avatarSrc, realSrc, reduced, fallbackMode]);

  // Trigger a clean redraw whenever monochrome or active flips
  useEffect(() => {
    if (reduced || fallbackMode) return;
    drawFrameRef.current?.();
  }, [monochrome, active, reduced, fallbackMode]);

  // Fallback for reduced motion or browsers without WebGL
  if (reduced || fallbackMode) {
    return (
      <div
        ref={containerRef}
        onMouseEnter={() => setHoveredFallback(true)}
        onMouseLeave={() => setHoveredFallback(false)}
        className={`relative aspect-[896/1200] select-none pointer-events-auto ${className}`}
      >
        <img
          src={avatarSrc}
          alt={alt}
          className={`w-full h-full object-contain object-bottom transition-opacity duration-500 ${
            monochrome ? "grayscale contrast-[1.15] brightness-[0.98]" : ""
          } ${hoveredFallback ? "opacity-0" : "opacity-100"}`}
        />
        <img
          src={realSrc}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-contain object-bottom transition-opacity duration-500 ${
            monochrome ? "grayscale contrast-[1.15] brightness-[0.98]" : ""
          } ${hoveredFallback ? "opacity-100" : "opacity-0"}`}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-liquid-portrait="true"
      className={`relative aspect-[896/1200] select-none touch-none ${
        active ? "pointer-events-auto" : "pointer-events-none"
      } ${className}`}
      aria-label={alt}
      role="img"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
      />
    </div>
  );
}
