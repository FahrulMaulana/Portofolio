import { type ReactNode, useEffect, useRef, useState } from "react";
import type { HeroMode } from "@/components/sections/Hero";
import {
  EASE_EDITORIAL,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from "@/lib/gsap";

interface IntroDiveTransitionProps {
  children: ReactNode;
  heroMode: HeroMode;
  ready: boolean;
  menuOpen: boolean;
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

// Crisp 1:1 resting coordinates for the clustered 3-tile HTML/Code stack (balanced on mobile & ultrawide)
function getRestingPose(mode: HeroMode, vw: number, vh: number) {
  const isDesktop = vw >= 1024;
  if (mode === "fine") {
    if (isDesktop) {
      const xPx = Math.min(vw * 0.815, vw * 0.5 + 510);
      const yPx = vh * 0.535;

      return { xPx, yPx, scale: 0.285, rotX: 0, rotY: 0, rotZ: -3 };
    }

    // Mobile Fine: compact 3-tile cluster tucked safely on right side beside portrait, zero edge clip
    return {
      xPx: Math.min(vw - 68, vw * 0.84),
      yPx: vh * 0.59,
      scale: 0.115,
      rotX: 0,
      rotY: 0,
      rotZ: -3,
    };
  }

  // Bold mode: bottom-left below "Let's Work Together"
  if (isDesktop) {
    const xPx = Math.max(vw * 0.155, vw * 0.5 - 550);
    const yPx = vh * 0.8;

    return { xPx, yPx, scale: 0.235, rotX: 0, rotY: 0, rotZ: 3 };
  }

  // Mobile Bold: tucked cleanly at bottom-left clear of portrait & wordmark
  return {
    xPx: Math.max(66, vw * 0.17),
    yPx: vh * 0.72,
    scale: 0.11,
    rotX: 0,
    rotY: 0,
    rotZ: 3,
  };
}

export default function IntroDiveTransition({
  children,
  heroMode,
  ready,
  menuOpen,
}: IntroDiveTransitionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const monolithRef = useRef<HTMLDivElement>(null);
  const backLeftRef = useRef<HTMLDivElement>(null);
  const backRightRef = useRef<HTMLDivElement>(null);
  const floatWrapRef = useRef<HTMLDivElement>(null);
  const detailLayerRef = useRef<SVGGElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const [reduced] = useState(() => prefersReducedMotion());
  const progressRef = useRef(0);
  const heroModeRef = useRef(heroMode);
  const readyRef = useRef(ready);
  const menuOpenRef = useRef(menuOpen);
  heroModeRef.current = heroMode;
  readyRef.current = ready;
  menuOpenRef.current = menuOpen;

  const isGlidingRef = useRef(false);
  const cooldownUntilRef = useRef(0);
  const glideTweenRef = useRef<gsap.core.Tween | null>(null);

  const restPoseRef = useRef(
    getRestingPose(
      heroMode,
      typeof window !== "undefined" ? window.innerWidth : 1440,
      typeof window !== "undefined" ? window.innerHeight : 900
    )
  );
  const applyRef = useRef<((p: number) => void) | null>(null);
  const triggerGlideRef = useRef<((dir: "down" | "up") => void) | null>(null);

  // Gentle ambient vertical float on the 3-tile cluster while resting in Hero
  useEffect(() => {
    if (reduced || !floatWrapRef.current) return;
    const tween = gsap.to(floatWrapRef.current, {
      y: -7,
      duration: 2.6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    return () => {
      tween.kill();
    };
  }, [reduced]);

  // Show/hide cluster according to preloader & menu state
  useEffect(() => {
    if (reduced || !overlayRef.current) return;
    const shouldShow = ready && !menuOpen && progressRef.current < 0.995;

    gsap.to(overlayRef.current, {
      autoAlpha: shouldShow ? 1 : 0,
      duration: ready ? 0.65 : 0.2,
      ease: EASE_EDITORIAL,
      overwrite: "auto",
    });
  }, [ready, menuOpen, reduced]);

  // Smoothly glide all 3 clustered tiles between Fine (right) & Bold (bottom-left)
  useEffect(() => {
    if (reduced) return;
    const target = getRestingPose(heroMode, window.innerWidth, window.innerHeight);
    const tween = gsap.to(restPoseRef.current, {
      ...target,
      duration: 0.9,
      ease: "power3.inOut",
      overwrite: "auto",
      onUpdate: () => {
        applyRef.current?.(progressRef.current);
      },
    });

    return () => {
      tween.kill();
    };
  }, [heroMode, reduced]);

  // Core GSAP ScrollTrigger + Single-Scroll Auto-Glide Choreography
  useEffect(() => {
    if (reduced) return;

    const track = trackRef.current;
    const heroWrap = heroWrapRef.current;
    const monolith = monolithRef.current;
    const backLeft = backLeftRef.current;
    const backRight = backRightRef.current;
    const detailLayer = detailLayerRef.current;
    const overlay = overlayRef.current;
    const hint = hintRef.current;
    if (!track || !heroWrap || !monolith || !overlay) return;

    const projectsSection = document.getElementById("projects");
    const projectsBody = projectsSection?.querySelector(
      ".projects-dive-body"
    ) as HTMLElement | null;

    // 560px high-resolution vector square base (true 1:1 ratio, local transformPerspective)
    const BASE_SIZE = 560;
    const INSCRIBED_RADIUS = 232;

    const getDiveDistance = () => window.innerHeight * 1.2;

    const applyDiveState = (p: number) => {
      progressRef.current = p;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const diveDist = getDiveDistance();
      const rest = restPoseRef.current;

      const halfDiag = Math.hypot(vw, vh) * 0.5;
      const coverScale = (halfDiag * 1.44) / INSCRIBED_RADIUS;

      // ── 1. Hero & Projects visibility + pinned counter-offset ──
      if (p <= 0.002) {
        gsap.set(heroWrap, {
          autoAlpha: 1,
          scale: 1,
          pointerEvents: "auto",
        });

        if (projectsBody) {
          gsap.set(projectsBody, {
            clearProps: "transform",
            autoAlpha: 0,
            pointerEvents: "none",
          });
        }
      } else if (p >= 0.996) {
        gsap.set(heroWrap, {
          autoAlpha: 0,
          pointerEvents: "none",
        });

        if (projectsBody) {
          gsap.set(projectsBody, {
            clearProps: "transform",
            autoAlpha: 1,
            pointerEvents: "auto",
          });
        }
      } else {
        if (projectsBody) {
          if (p >= 0.5) {
            const counterY = -(1 - p) * diveDist;
            gsap.set(projectsBody, {
              y: counterY,
              autoAlpha: 1,
              pointerEvents: p > 0.88 ? "auto" : "none",
            });
          } else {
            gsap.set(projectsBody, {
              clearProps: "transform",
              autoAlpha: 0,
              pointerEvents: "none",
            });
          }
        }

        if (p < 0.5) {
          const p1 = easeInOutSine(p / 0.5);
          gsap.set(heroWrap, {
            autoAlpha: 1,
            scale: lerp(1, 0.97, p1),
            pointerEvents: p < 0.1 ? "auto" : "none",
          });
        } else {
          gsap.set(heroWrap, {
            autoAlpha: 0,
            pointerEvents: "none",
          });
        }
      }

      // ── 2. Continuous C2-Smooth Center HTML </> Tile Trajectory ─
      let xPx = rest.xPx;
      let yPx = rest.yPx;
      let rotX = rest.rotX;
      let rotY = rest.rotY;
      let rotZ = rest.rotZ;
      let alpha = 1;

      if (p <= 0.5) {
        const t = easeInOutSine(clamp(p / 0.5, 0, 1));
        xPx = lerp(rest.xPx, vw * 0.5, t);
        yPx = lerp(rest.yPx, vh * 0.5, t) - Math.sin(t * Math.PI) * vh * 0.035;
        const midArc = Math.sin(t * Math.PI);
        rotX = midArc * 10;
        rotY = midArc * -12;
        rotZ = lerp(rest.rotZ, 0, t);
        alpha = 1;
      } else {
        const u = clamp((p - 0.5) / 0.5, 0, 1);
        const t = easeInOutSine(u);
        xPx = lerp(vw * 0.5, vw * 0.82, t);
        yPx = lerp(vh * 0.5, -vh * 0.2, t);
        const exitArc = Math.sin(t * Math.PI);
        rotX = -exitArc * 10;
        rotY = exitArc * 14;
        rotZ = lerp(0, 18, t);
        alpha = u > 0.74 ? clamp(1 - (u - 0.74) / 0.26, 0, 1) : 1;
      }

      const bell = Math.pow(Math.sin(clamp(p, 0, 1) * Math.PI), 2.35);
      const baseScale = p <= 0.5 ? rest.scale : lerp(rest.scale, 0.2, (p - 0.5) * 2);
      const scale = lerp(baseScale, coverScale, bell);

      const distFromCover = Math.abs(p - 0.5);
      const detailOpacity = clamp((distFromCover - 0.055) / 0.16, 0, 1);

      gsap.set(monolith, {
        transformPerspective: 1400,
        x: xPx - BASE_SIZE / 2,
        y: yPx - BASE_SIZE / 2,
        scale,
        rotateX: rotX,
        rotateY: rotY,
        rotateZ: rotZ,
        opacity: alpha,
        pointerEvents: p < 0.04 ? "auto" : "none",
      });

      // ── 3. Clustered Back-Left & Back-Right Companion HTML Tiles ─
      // Tightly overlapping (berdempetan) around center tile at rest, smoothly fanning out during dive
      if (backLeft && backRight) {
        const tilePx = BASE_SIZE * rest.scale;
        const fan = Math.sin(clamp(p, 0, 1) * Math.PI);
        const sideAlpha =
          clamp((distFromCover - 0.12) / 0.14, 0, 1) * alpha;

        // Back-left tile: tucked tightly top-left behind the main HTML </> tile
        const leftOffsetX = -tilePx * lerp(0.38, 1.05, fan);
        const leftOffsetY = -tilePx * lerp(0.24, 0.55, fan);
        gsap.set(backLeft, {
          transformPerspective: 1400,
          x: xPx + leftOffsetX - BASE_SIZE / 2,
          y: yPx + leftOffsetY - BASE_SIZE / 2,
          scale: rest.scale * lerp(0.82, 1.15, fan),
          rotateZ: lerp(-15, -34, fan),
          rotateY: fan * 18,
          opacity: sideAlpha,
        });

        // Back-right tile: tucked tightly bottom-right behind the main HTML </> tile
        const rightOffsetX = tilePx * lerp(0.38, 1.05, fan);
        const rightOffsetY = tilePx * lerp(0.26, 0.52, fan);
        gsap.set(backRight, {
          transformPerspective: 1400,
          x: xPx + rightOffsetX - BASE_SIZE / 2,
          y: yPx + rightOffsetY - BASE_SIZE / 2,
          scale: rest.scale * lerp(0.8, 1.12, fan),
          rotateZ: lerp(13, 30, fan),
          rotateY: fan * -16,
          opacity: sideAlpha,
        });
      }

      if (detailLayer) {
        detailLayer.style.opacity = String(detailOpacity);
      }

      if (hint) {
        hint.style.opacity = String(clamp(1 - p / 0.05, 0, 1));
      }

      if (p >= 0.995) {
        gsap.set(overlay, { autoAlpha: 0 });
      } else if (readyRef.current && !menuOpenRef.current) {
        gsap.set(overlay, { autoAlpha: 1 });
      }
    };

    applyRef.current = applyDiveState;

    // ── Single-Scroll Auto-Glide Trigger ─────────────────────────
    const startAutoGlide = (dir: "down" | "up") => {
      if (isGlidingRef.current || !readyRef.current || menuOpenRef.current) {
        return;
      }

      const targetY = dir === "down" ? getDiveDistance() : 0;
      const dist = Math.abs(window.scrollY - targetY);
      if (dist < 4) return;

      isGlidingRef.current = true;
      glideTweenRef.current?.kill();

      const duration = clamp((dist / getDiveDistance()) * 1.65, 0.7, 1.65);

      glideTweenRef.current = gsap.to(window, {
        scrollTo: { y: targetY, autoKill: false },
        duration,
        ease: "power2.inOut",
        onComplete: () => {
          isGlidingRef.current = false;
          cooldownUntilRef.current = performance.now() + 340;
          applyDiveState(dir === "down" ? 1 : 0);
        },
        onInterrupt: () => {
          isGlidingRef.current = false;
        },
      });
    };

    triggerGlideRef.current = startAutoGlide;

    const onWheel = (e: WheelEvent) => {
      if (!readyRef.current || menuOpenRef.current) return;

      const now = performance.now();
      if (isGlidingRef.current || now < cooldownUntilRef.current) {
        e.preventDefault();

        return;
      }

      const y = window.scrollY;
      const diveDist = getDiveDistance();
      const dy = e.deltaY;
      if (Math.abs(dy) < 4) return;

      if (dy > 0 && y < diveDist - 8) {
        e.preventDefault();
        startAutoGlide("down");

        return;
      }

      if (dy < 0 && y > 8 && y <= diveDist + 48) {
        e.preventDefault();
        startAutoGlide("up");
      }
    };

    let touchStartY = 0;
    let touchStartedOnPortrait = false;
    const onTouchStart = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      touchStartedOnPortrait = Boolean(target?.closest("[data-liquid-portrait]"));
      touchStartY = e.touches?.[0]?.clientY ?? 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartedOnPortrait || !readyRef.current || menuOpenRef.current) {
        return;
      }

      const now = performance.now();
      if (isGlidingRef.current || now < cooldownUntilRef.current) {
        e.preventDefault();

        return;
      }

      const currentY = e.touches?.[0]?.clientY ?? touchStartY;
      const dy = touchStartY - currentY;
      if (Math.abs(dy) < 22) return;

      const y = window.scrollY;
      const diveDist = getDiveDistance();

      if (dy > 0 && y < diveDist - 8) {
        e.preventDefault();
        startAutoGlide("down");
      } else if (dy < 0 && y > 8 && y <= diveDist + 48) {
        e.preventDefault();
        startAutoGlide("up");
      }
    };

    const onTouchEnd = () => {
      touchStartedOnPortrait = false;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!readyRef.current || menuOpenRef.current) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const y = window.scrollY;
      const diveDist = getDiveDistance();

      if (
        (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") &&
        y < diveDist - 8
      ) {
        e.preventDefault();
        startAutoGlide("down");
      } else if (
        (e.key === "ArrowUp" || e.key === "PageUp") &&
        y > 8 &&
        y <= diveDist + 48
      ) {
        e.preventDefault();
        startAutoGlide("up");
      }
    };

    const onResize = () => {
      Object.assign(
        restPoseRef.current,
        getRestingPose(
          heroModeRef.current,
          window.innerWidth,
          window.innerHeight
        )
      );
      applyDiveState(progressRef.current);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    applyDiveState(0);

    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: () => `+=${getDiveDistance()}`,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => applyDiveState(self.progress),
      onRefresh: (self) => applyDiveState(self.progress),
    });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      glideTweenRef.current?.kill();
      applyRef.current = null;
      triggerGlideRef.current = null;
      st.kill();
      if (projectsBody) {
        gsap.set(projectsBody, {
          clearProps: "transform,opacity,visibility,pointerEvents",
        });
      }
      gsap.set(heroWrap, {
        clearProps: "transform,opacity,visibility,pointerEvents",
      });
    };
  }, [reduced]);

  if (reduced) {
    return <>{children}</>;
  }

  const isBold = heroMode === "bold";

  return (
    <>
      {/* 220svh dive track: sticky Hero holds at top while dive auto-glides across 120svh */}
      <div
        ref={trackRef}
        className="relative h-[220svh] w-full z-10 pointer-events-none"
      >
        <div
          ref={heroWrapRef}
          className="sticky top-0 h-[100svh] w-full pointer-events-auto will-change-transform"
        >
          {children}
        </div>
      </div>

      {/* Fixed Foreground 3-Tile Clustered HTML/Code Emblem & Auto-Glide Dive Overlay */}
      <div
        ref={overlayRef}
        style={{
          opacity: 0,
          visibility: "hidden",
        }}
        className="fixed inset-0 z-[650] pointer-events-none overflow-hidden"
      >
        {/* ── Tile 1 (Back-Left): Graphite { } Tag Tile ────────── */}
        <div
          ref={backLeftRef}
          aria-hidden="true"
          style={{ width: 560, height: 560, transformStyle: "preserve-3d" }}
          className="absolute top-0 left-0 will-change-transform drop-shadow-[0_18px_36px_rgba(12,12,11,0.22)]"
        >
          <svg viewBox="0 0 280 280" fill="none" className="w-full h-full">
            <rect
              x="12"
              y="12"
              width="256"
              height="256"
              rx="64"
              fill={isBold ? "#1F1F1E" : "#22221F"}
            />
            <rect
              x="14"
              y="14"
              width="252"
              height="252"
              rx="62"
              stroke="#FEFFF8"
              strokeOpacity={isBold ? 0.35 : 0.22}
              strokeWidth="2.5"
            />
            <text
              x="140"
              y="76"
              textAnchor="middle"
              fill="#FEFFF8"
              fillOpacity={isBold ? 0.72 : 0.55}
              fontSize="12"
              fontWeight="600"
              fontFamily="'JetBrains Mono', monospace"
              letterSpacing="4"
            >
              DOM
            </text>
            <path
              d="M116 108L84 140L116 172"
              stroke={isBold ? "#FEFFF8" : "#AAFF45"}
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M164 108L196 140L164 172"
              stroke="#FEFFF8"
              strokeOpacity={isBold ? 0.65 : 0.85}
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* ── Tile 2 (Back-Right): Accent </> Tile (Lime in Fine, White/Black in Bold) ─ */}
        <div
          ref={backRightRef}
          aria-hidden="true"
          style={{ width: 560, height: 560, transformStyle: "preserve-3d" }}
          className="absolute top-0 left-0 will-change-transform drop-shadow-[0_18px_36px_rgba(12,12,11,0.2)]"
        >
          <svg viewBox="0 0 280 280" fill="none" className="w-full h-full">
            <rect
              x="12"
              y="12"
              width="256"
              height="256"
              rx="64"
              fill={isBold ? "#FEFFF8" : "#AAFF45"}
            />
            <rect
              x="14"
              y="14"
              width="252"
              height="252"
              rx="62"
              stroke="#0C0C0B"
              strokeOpacity={isBold ? 0.9 : 0.25}
              strokeWidth={isBold ? 3.5 : 2.5}
            />
            <text
              x="140"
              y="76"
              textAnchor="middle"
              fill="#0C0C0B"
              fillOpacity={isBold ? 0.78 : 0.7}
              fontSize="12"
              fontWeight="700"
              fontFamily="'JetBrains Mono', monospace"
              letterSpacing="4"
            >
              UI / API
            </text>
            <path
              d="M104 114L76 142L104 170"
              stroke="#0C0C0B"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M150 102L126 180"
              stroke="#0C0C0B"
              strokeOpacity="0.55"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <path
              d="M174 114L202 142L174 170"
              stroke="#0C0C0B"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* ── Tile 3 (Front Center): Primary Obsidian HTML </> Monolith ─ */}
        <div
          ref={monolithRef}
          role="button"
          tabIndex={0}
          aria-label="Launch transition to Selected Works"
          onClick={() => triggerGlideRef.current?.("down")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              triggerGlideRef.current?.("down");
            }
          }}
          style={{
            width: 560,
            height: 560,
            transformStyle: "preserve-3d",
          }}
          className="group absolute top-0 left-0 will-change-transform cursor-pointer focus:outline-none z-10"
        >
          <div
            ref={floatWrapRef}
            className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.06] drop-shadow-[0_28px_58px_rgba(12,12,11,0.34)]"
          >
            <svg
              viewBox="0 0 280 280"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full overflow-visible"
            >
              <defs>
                <linearGradient
                  id="htmlMonolithBody"
                  x1="20"
                  y1="14"
                  x2="260"
                  y2="266"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#1B1B18" />
                  <stop offset="50%" stopColor="#0C0C0B" />
                  <stop offset="100%" stopColor="#141412" />
                </linearGradient>
                <linearGradient
                  id="htmlMonolithRim"
                  x1="0"
                  y1="0"
                  x2="280"
                  y2="280"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop
                    offset="0%"
                    stopColor={isBold ? "#FEFFF8" : "#AAFF45"}
                    stopOpacity={isBold ? 0.9 : 0.95}
                  />
                  <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.2" />
                  <stop
                    offset="100%"
                    stopColor={isBold ? "#FEFFF8" : "#AAFF45"}
                    stopOpacity={isBold ? 0.55 : 0.7}
                  />
                </linearGradient>
              </defs>

              {/* Solid Obsidian 1:1 Squircle Base */}
              <rect
                x="12"
                y="12"
                width="256"
                height="256"
                rx="64"
                fill="url(#htmlMonolithBody)"
              />

              {/* Crisp HTML </> Emblem & Architectural Framing */}
              <g ref={detailLayerRef}>
                <rect
                  x="14"
                  y="14"
                  width="252"
                  height="252"
                  rx="62"
                  stroke="url(#htmlMonolithRim)"
                  strokeWidth="2.4"
                />
                <rect
                  x="32"
                  y="32"
                  width="216"
                  height="216"
                  rx="46"
                  stroke="#F2F0EC"
                  strokeOpacity={isBold ? 0.16 : 0.1}
                  strokeWidth="1.2"
                />

                {/* Crosshair registration ticks */}
                <path
                  d="M140 22V34M140 246V258M22 140H34M246 140H258"
                  stroke={isBold ? "#FEFFF8" : "#AAFF45"}
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />

                {/* Top HTML badge label */}
                <text
                  x="140"
                  y="70"
                  textAnchor="middle"
                  fill={isBold ? "#FEFFF8" : "#AAFF45"}
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="'JetBrains Mono', monospace"
                  letterSpacing="4"
                >
                  HTML
                </text>

                {/* Iconic Bold Geometric </> HTML Symbol */}
                <path
                  d="M106 108L72 140L106 172"
                  stroke="#FEFFF8"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M153 96L127 184"
                  stroke={isBold ? "#FEFFF8" : "#AAFF45"}
                  strokeOpacity={isBold ? 0.72 : 1}
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M174 108L208 140L174 172"
                  stroke="#FEFFF8"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Corner status dots */}
                <circle
                  cx="56"
                  cy="56"
                  r="3"
                  fill={isBold ? "#FEFFF8" : "#AAFF45"}
                />
                <circle
                  cx="224"
                  cy="224"
                  r="3"
                  fill={isBold ? "#FEFFF8" : "#AAFF45"}
                  fillOpacity="0.5"
                />

                {/* Bottom micro-caption */}
                <text
                  x="140"
                  y="224"
                  textAnchor="middle"
                  fill="#FEFFF8"
                  fillOpacity="0.55"
                  fontSize="10"
                  fontFamily="'JetBrains Mono', monospace"
                  letterSpacing="3"
                >
                  SCROLL &darr; WORKS
                </text>
              </g>
            </svg>

            {/* Subtle hover cue when resting */}
            <div
              ref={hintRef}
              className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono-tech text-[22px] uppercase tracking-[0.22em] text-[#0C0C0B]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              Scroll or Click
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
