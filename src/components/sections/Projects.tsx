import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronsRight } from "lucide-react";
import { projects, type ProjectItem } from "@/data/portfolio";
import {
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  scrollToSection,
} from "@/lib/gsap";

const RING_COUNT = 6;

interface FlipState {
  fromIdx: number;
  toIdx: number;
  dir: 1 | -1;
  id: number;
}

function LeftPage({ project }: { project: ProjectItem }) {
  return (
    <div className="binder-paper-left relative h-full w-full p-6 sm:p-9 lg:p-11 lg:pr-14 flex flex-col justify-between rounded-t-[16px] lg:rounded-t-none lg:rounded-l-[16px] border-b lg:border-b-0 lg:border-r border-[#0C0C0B]/12">
      {/* Punch holes along right spine edge */}
      <div className="hidden lg:flex flex-col justify-between absolute right-3 top-10 bottom-10 pointer-events-none">
        {Array.from({ length: RING_COUNT }).map((_, i) => (
          <span
            key={i}
            className="w-3.5 h-3.5 rounded-full bg-[#171715] shadow-[inset_0_2px_4px_rgba(0,0,0,0.65)]"
          />
        ))}
      </div>

      {/* Top Meta */}
      <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#0C0C0B]/50">
        <span>Case Study {project.code}</span>
        <span>{project.year}</span>
      </div>

      {/* Hero KPI + Title */}
      <div className="my-6 lg:my-auto">
        <div className="flex items-baseline gap-3 mb-2">
          <span className="font-display font-bold text-[clamp(3.6rem,7.2vw,6.4rem)] leading-[0.84] text-[#0C0C0B]">
            {project.metric}
          </span>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#3F6B07] font-medium">
            {project.metricLabel}
          </span>
        </div>

        <h3 className="font-display font-bold text-3xl sm:text-4xl text-[#0C0C0B] tracking-tight mt-3">
          {project.title}
        </h3>
        <p className="font-editorial italic text-xl sm:text-2xl text-[#0C0C0B]/70 mt-0.5">
          {project.designation}
        </p>

        <p className="text-sm sm:text-[15px] text-[#0C0C0B]/68 leading-relaxed mt-4 max-w-md">
          {project.description}
        </p>
      </div>

      {/* Tech Stack Chips */}
      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#0C0C0B]/10">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-[#0C0C0B]/[0.06] border border-[#0C0C0B]/12 text-[#0C0C0B]/80"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function RightPage({
  project,
  interactive = true,
}: {
  project: ProjectItem;
  interactive?: boolean;
}) {
  const hasLiveLink = Boolean(project.link && project.link !== "#");

  return (
    <div className="binder-paper-right relative h-full w-full p-6 sm:p-9 lg:p-11 lg:pl-14 flex flex-col justify-between rounded-b-[16px] lg:rounded-b-none lg:rounded-r-[16px]">
      {/* Punch holes along left spine edge */}
      <div className="hidden lg:flex flex-col justify-between absolute left-3 top-10 bottom-10 pointer-events-none">
        {Array.from({ length: RING_COUNT }).map((_, i) => (
          <span
            key={i}
            className="w-3.5 h-3.5 rounded-full bg-[#171715] shadow-[inset_0_2px_4px_rgba(0,0,0,0.65)]"
          />
        ))}
      </div>

      {/* Project Screenshot Frame */}
      <div className="group relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#141413] border border-[#0C0C0B]/12 shadow-[0_14px_34px_rgba(12,12,11,0.12)]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 rounded-full bg-[#0C0C0B]/85 backdrop-blur-md px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#AAFF45]">
          {hasLiveLink ? "Live Production" : "Full-Stack Build"}
        </div>
      </div>

      {/* Right-page footer caption & CTA */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-6 pt-4 border-t border-[#0C0C0B]/10">
        <div>
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#0C0C0B]/45">
            Deliverable
          </p>
          <p className="text-sm font-medium text-[#0C0C0B] mt-0.5">
            {project.designation}
          </p>
        </div>

        {hasLiveLink ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={interactive ? 0 : -1}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C0C0B] text-[#AAFF45] px-5 py-2.5 text-xs font-mono-tech uppercase tracking-[0.14em] hover:bg-[#AAFF45] hover:text-[#0C0C0B] transition-colors shrink-0"
          >
            Visit Live Site
            <ArrowUpRight size={14} />
          </a>
        ) : (
          <button
            type="button"
            tabIndex={interactive ? 0 : -1}
            onClick={() => scrollToSection("contact")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0C0C0B] text-[#F2F0EC] px-5 py-2.5 text-xs font-mono-tech uppercase tracking-[0.14em] hover:bg-[#AAFF45] hover:text-[#0C0C0B] transition-colors shrink-0 cursor-pointer"
          >
            Discuss Project
            <ArrowUpRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const chassisRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const flipLeafRef = useRef<HTMLDivElement>(null);
  const frontShadowRef = useRef<HTMLDivElement>(null);
  const backShadowRef = useRef<HTMLDivElement>(null);
  const bedShadowLeftRef = useRef<HTMLDivElement>(null);
  const bedShadowRightRef = useRef<HTMLDivElement>(null);
  const mobileSpreadRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const flipTweenRef = useRef<gsap.core.Timeline | null>(null);

  const [settledIdx, setSettledIdx] = useState(0);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const activeIdxRef = useRef(0);
  const flipCounterRef = useRef(0);

  const startBookFlip = useCallback((nextIdx: number) => {
    const prevIdx = activeIdxRef.current;
    if (nextIdx === prevIdx) return;

    const dir: 1 | -1 = nextIdx > prevIdx ? 1 : -1;
    activeIdxRef.current = nextIdx;

    if (prefersReducedMotion()) {
      setFlipState(null);
      setSettledIdx(nextIdx);

      return;
    }

    // Mobile single-column tactile page flip
    if (window.innerWidth < 1024) {
      setFlipState(null);
      setSettledIdx(nextIdx);
      if (mobileSpreadRef.current) {
        gsap.fromTo(
          mobileSpreadRef.current,
          {
            transformPerspective: 1200,
            rotateY: dir === 1 ? 16 : -16,
            opacity: 0.45,
          },
          {
            rotateY: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power2.out",
          }
        );
      }

      return;
    }

    // Desktop true two-sided 3D book page turn
    flipTweenRef.current?.kill();
    flipCounterRef.current += 1;
    setFlipState({
      fromIdx: prevIdx,
      toIdx: nextIdx,
      dir,
      id: flipCounterRef.current,
    });
  }, []);

  // Run the physical 3D GSAP page-turn animation right after flipState mounts
  useLayoutEffect(() => {
    if (!flipState || !flipLeafRef.current) return;

    const leaf = flipLeafRef.current;
    const frontShade = frontShadowRef.current;
    const backShade = backShadowRef.current;
    const leftBedShade = bedShadowLeftRef.current;
    const rightBedShade = bedShadowRightRef.current;

    const isForward = flipState.dir === 1;
    const startAngle = isForward ? 0 : -180;
    const endAngle = isForward ? -180 : 0;

    gsap.set(leaf, {
      rotateY: startAngle,
      z: 2,
    });

    const tl = gsap.timeline({
      onComplete: () => {
        setSettledIdx(flipState.toIdx);
        setFlipState(null);
      },
    });

    // Main 3D page swing around the center binder spine (0 <-> -180deg)
    tl.to(
      leaf,
      {
        rotateY: endAngle,
        duration: 0.84,
        ease: "power2.inOut",
      },
      0
    );

    // Dynamic curl lighting across the front & back faces of the turning sheet
    if (frontShade && backShade) {
      tl.fromTo(
        frontShade,
        { opacity: isForward ? 0 : 0.38 },
        { opacity: isForward ? 0.38 : 0, duration: 0.42, ease: "sine.inOut" },
        isForward ? 0 : 0.42
      );
      tl.fromTo(
        backShade,
        { opacity: isForward ? 0.38 : 0 },
        { opacity: isForward ? 0 : 0.38, duration: 0.42, ease: "sine.inOut" },
        isForward ? 0.42 : 0
      );
    }

    // Dynamic cast shadow falling onto the static bed pages beneath the turning sheet
    if (leftBedShade && rightBedShade) {
      tl.fromTo(
        rightBedShade,
        { opacity: isForward ? 0.34 : 0 },
        { opacity: isForward ? 0 : 0.34, duration: 0.42, ease: "power1.out" },
        isForward ? 0 : 0.42
      );
      tl.fromTo(
        leftBedShade,
        { opacity: isForward ? 0 : 0.34 },
        { opacity: isForward ? 0.34 : 0, duration: 0.42, ease: "power1.in" },
        isForward ? 0.42 : 0
      );
    }

    flipTweenRef.current = tl;

    return () => {
      tl.kill();
    };
  }, [flipState]);

  // ── Desktop GSAP ScrollTrigger 3D Binder Choreography ────
  useEffect(() => {
    const track = trackRef.current;
    const chassis = chassisRef.current;
    if (!track || !chassis) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (prefersReducedMotion()) return;

      // Tilt entry -> flat reading angle -> exit tilt (sxlvx.de #ausstellung feel)
      const tiltTl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 0.8,
        },
      });

      tiltTl
        .fromTo(
          chassis,
          { rotateZ: -5, rotateX: 13, scale: 0.9, y: 20 },
          { rotateZ: 0, rotateX: 6, scale: 1, y: 0, duration: 0.16, ease: "none" }
        )
        .to(chassis, {
          rotateZ: 0,
          rotateX: 5,
          scale: 1,
          y: 0,
          duration: 0.68,
          ease: "none",
        })
        .to(chassis, {
          rotateZ: 4,
          rotateX: 11,
          scale: 0.91,
          y: -16,
          duration: 0.16,
          ease: "none",
        });

      const st = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (progressFillRef.current) {
            progressFillRef.current.style.transform = `scaleX(${Math.max(
              1 / projects.length,
              p
            )})`;
          }

          const nextIdx = Math.min(
            projects.length - 1,
            Math.floor(p * projects.length)
          );

          if (nextIdx !== activeIdxRef.current) {
            startBookFlip(nextIdx);
          }
        },
      });

      scrollTriggerRef.current = st;

      return () => {
        scrollTriggerRef.current = null;
      };
    });

    return () => {
      mm.revert();
    };
  }, [startBookFlip]);

  // Jump directly to any spread (scrolls smoothly on desktop, flips immediately)
  const jumpToSpread = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, targetIdx));
    const st = scrollTriggerRef.current;

    if (st && window.innerWidth >= 1024 && !prefersReducedMotion()) {
      startBookFlip(clamped);
      const ratio = (clamped + 0.5) / projects.length;
      const targetScroll = st.start + (st.end - st.start) * ratio;
      gsap.to(window, {
        duration: 0.85,
        scrollTo: { y: targetScroll },
        ease: "power2.inOut",
      });

      return;
    }

    startBookFlip(clamped);
  };

  // Resolve what sits on each face of the open physical binder
  const activeIdx = flipState ? flipState.toIdx : settledIdx;
  const current = projects[activeIdx];

  const staticLeftProject = flipState
    ? projects[flipState.dir === 1 ? flipState.fromIdx : flipState.toIdx]
    : projects[settledIdx];
  const staticRightProject = flipState
    ? projects[flipState.dir === 1 ? flipState.toIdx : flipState.fromIdx]
    : projects[settledIdx];

  // Turning leaf faces: front = right-side sheet, back = left-side sheet
  const leafFrontProject = flipState
    ? projects[flipState.dir === 1 ? flipState.fromIdx : flipState.toIdx]
    : null;
  const leafBackProject = flipState
    ? projects[flipState.dir === 1 ? flipState.toIdx : flipState.fromIdx]
    : null;

  const reducedMotion = prefersReducedMotion();

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`relative z-20 ${reducedMotion ? "" : "-mt-[100svh]"}`}
    >
      <div className="projects-dive-body relative bg-[#F5F0E8] paper-grain text-[#0C0C0B] border-t border-[#0C0C0B]/10 will-change-transform">
        {/* ── Editorial Section Heading ──────────────────────────── */}
        <div className="px-[var(--page-pad)] pt-24 sm:pt-32 pb-8 lg:pb-12">
          <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#3F6B07] mb-3">
                (02 &middot; Selected Works)
              </p>
              <h2 className="font-display font-bold text-[clamp(3.6rem,9.5vw,9.2rem)] leading-[0.86] text-[#0C0C0B]">
                EXHIBITED<span className="text-[#3F6B07]">.</span>
              </h2>
            </div>

            <div className="max-w-sm lg:text-right pb-1">
              <p className="text-sm sm:text-base text-[#0C0C0B]/65 leading-relaxed">
                Six full-stack builds crafted for production — from LA vinyl
                e-commerce to academic platforms. Scroll or pick a tab to flip
                the dossier.
              </p>
            </div>
          </div>
        </div>

        {/* ── Sticky 3D Ring-Binder Track (420vh on desktop) ─────── */}
        <div ref={trackRef} className="relative lg:h-[420vh]">
          <div className="lg:sticky lg:top-0 lg:h-[100svh] flex flex-col justify-center px-[var(--page-pad)] py-10 lg:py-16">
            <div className="max-w-[1360px] w-full mx-auto">
              {/* Top HUD: Counter + Progress Bar + Skip Button */}
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center rounded-full bg-[#0C0C0B] text-[#AAFF45] font-mono-tech text-xs px-3 py-1">
                    {current.code} / 0{projects.length}
                  </span>
                  <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#0C0C0B]/60 hidden sm:inline">
                    {current.title} &mdash; {current.year}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  {/* Progress Track */}
                  <div className="hidden sm:flex items-center gap-2.5">
                    <span className="font-mono-tech text-[11px] text-[#0C0C0B]/55">
                      01
                    </span>
                    <div className="w-28 md:w-40 h-[2px] bg-[#0C0C0B]/15 overflow-hidden rounded-full">
                      <div
                        ref={progressFillRef}
                        className="h-full w-full bg-[#0C0C0B] origin-left transition-transform duration-150"
                        style={{
                          transform: `scaleX(${(activeIdx + 1) / projects.length})`,
                        }}
                      />
                    </div>
                    <span className="font-mono-tech text-[11px] text-[#0C0C0B]/55">
                      0{projects.length}
                    </span>
                  </div>

                  {/* Prev / Next quick flip buttons */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => jumpToSpread(activeIdx - 1)}
                      disabled={activeIdx === 0}
                      aria-label="Previous project"
                      className="w-8 h-8 rounded-full border border-[#0C0C0B]/20 flex items-center justify-center text-[#0C0C0B] hover:bg-[#0C0C0B] hover:text-[#AAFF45] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowLeft size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToSpread(activeIdx + 1)}
                      disabled={activeIdx === projects.length - 1}
                      aria-label="Next project"
                      className="w-8 h-8 rounded-full border border-[#0C0C0B]/20 flex items-center justify-center text-[#0C0C0B] hover:bg-[#0C0C0B] hover:text-[#AAFF45] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  {/* Skip showcase button */}
                  <button
                    type="button"
                    onClick={() => scrollToSection("capabilities")}
                    title="Skip project binder"
                    className="hidden lg:inline-flex items-center gap-1 rounded-full border border-[#0C0C0B]/20 px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#0C0C0B]/70 hover:bg-[#0C0C0B] hover:text-[#AAFF45] hover:border-[#0C0C0B] transition-colors cursor-pointer"
                  >
                    Skip
                    <ChevronsRight size={13} />
                  </button>
                </div>
              </div>

              {/* ── 3D Ring-Binder Stage ────────────────────────────── */}
              <div className="binder-perspective relative flex items-center">
                <div
                  ref={chassisRef}
                  className="binder-chassis relative w-full rounded-[26px] bg-[#171715] p-2.5 sm:p-4 lg:p-5 shadow-[0_32px_90px_rgba(12,12,11,0.22),0_4px_18px_rgba(12,12,11,0.12)] border border-[#2C2C29]"
                >
                  {/* Cover top-left badge */}
                  <div className="hidden sm:flex items-center gap-2 absolute -top-3 left-8 rounded-full bg-[#0C0C0B] border border-white/15 px-3 py-0.5 text-[10px] font-mono-tech uppercase tracking-[0.2em] text-[#AAFF45] z-50">
                    ARCHIVE DOSSIER
                  </div>

                  {/* Stacked paper edge depth illusion (desktop) */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:block pointer-events-none absolute inset-y-6 left-3 right-3 rounded-[18px] bg-[#DDD5C7] translate-y-1.5"
                  />

                  {/* True 3D Open-Book Spread Container (NO overflow-hidden so 3D page lifts out!) */}
                  <div
                    ref={mobileSpreadRef}
                    style={{
                      perspective: "2400px",
                      transformStyle: "preserve-3d",
                    }}
                    className="relative grid grid-cols-1 lg:grid-cols-2 rounded-[16px] bg-[#F4F0E7] min-h-[470px] sm:min-h-[520px] lg:min-h-[560px]"
                  >
                    {/* Static Left Bed Page */}
                    <div className="relative h-full">
                      <LeftPage project={staticLeftProject} />
                      {/* Cast shadow from turning page landing onto left side */}
                      <div
                        ref={bedShadowLeftRef}
                        aria-hidden="true"
                        style={{ opacity: 0 }}
                        className="hidden lg:block pointer-events-none absolute inset-0 rounded-l-[16px] bg-gradient-to-l from-[#0C0C0B]/35 via-[#0C0C0B]/10 to-transparent"
                      />
                    </div>

                    {/* Static Right Bed Page */}
                    <div className="relative h-full">
                      <RightPage project={staticRightProject} />
                      {/* Cast shadow from turning page lifting off right side */}
                      <div
                        ref={bedShadowRightRef}
                        aria-hidden="true"
                        style={{ opacity: 0 }}
                        className="hidden lg:block pointer-events-none absolute inset-0 rounded-r-[16px] bg-gradient-to-r from-[#0C0C0B]/35 via-[#0C0C0B]/10 to-transparent"
                      />
                    </div>

                    {/* ── TRUE TWO-SIDED 3D TURNING BOOK LEAF (Desktop) ─ */}
                    {flipState && leafFrontProject && leafBackProject && (
                      <div
                        key={flipState.id}
                        ref={flipLeafRef}
                        style={{
                          transformOrigin: "left center",
                          transformStyle: "preserve-3d",
                        }}
                        className="hidden lg:block pointer-events-none absolute top-0 bottom-0 left-1/2 w-1/2 z-30 will-change-transform"
                      >
                        {/* Front Face (0deg -> -90deg): Outgoing Right Page */}
                        <div
                          style={{
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                          }}
                          className="absolute inset-0 rounded-r-[16px] shadow-[8px_0_28px_rgba(12,12,11,0.18)]"
                        >
                          <RightPage
                            project={leafFrontProject}
                            interactive={false}
                          />
                          <div
                            ref={frontShadowRef}
                            style={{ opacity: 0 }}
                            className="pointer-events-none absolute inset-0 rounded-r-[16px] bg-gradient-to-l from-[#0C0C0B]/30 via-[#0C0C0B]/10 to-transparent"
                          />
                        </div>

                        {/* Back Face (-90deg -> -180deg): Incoming Left Page */}
                        <div
                          style={{
                            transform: "rotateY(180deg)",
                            backfaceVisibility: "hidden",
                            WebkitBackfaceVisibility: "hidden",
                          }}
                          className="absolute inset-0 rounded-l-[16px] shadow-[-8px_0_28px_rgba(12,12,11,0.18)]"
                        >
                          <LeftPage project={leafBackProject} />
                          <div
                            ref={backShadowRef}
                            style={{ opacity: 0 }}
                            className="pointer-events-none absolute inset-0 rounded-l-[16px] bg-gradient-to-r from-[#0C0C0B]/30 via-[#0C0C0B]/10 to-transparent"
                          />
                        </div>
                      </div>
                    )}

                    {/* ── Center 6-Ring Metallic Spine (Pinned above turning page) ─ */}
                    <div
                      style={{ transform: "translateZ(24px)" }}
                      className="hidden lg:flex flex-col justify-between items-center absolute left-1/2 -translate-x-1/2 top-9 bottom-9 z-40 pointer-events-none"
                    >
                      {Array.from({ length: RING_COUNT }).map((_, i) => (
                        <div
                          key={i}
                          className="binder-ring w-11 h-2.5 rounded-full"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* ── Right-Edge Clickable Binder Index Tabs (Desktop) ─ */}
                <div className="hidden xl:flex flex-col gap-1.5 -ml-1 z-20">
                  {projects.map((proj, idx) => {
                    const isActive = idx === activeIdx;

                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => jumpToSpread(idx)}
                        title={`${proj.code} — ${proj.title}`}
                        className={`px-3 py-2.5 rounded-r-xl font-mono-tech text-[11px] tracking-wider transition-all cursor-pointer border border-l-0 ${
                          isActive
                            ? "bg-[#0C0C0B] text-[#AAFF45] border-[#0C0C0B] translate-x-1 font-semibold shadow-md"
                            : "bg-[#EAE3D6] text-[#0C0C0B]/60 border-[#0C0C0B]/15 hover:bg-[#0C0C0B]/10 hover:text-[#0C0C0B]"
                        }`}
                      >
                        {proj.code}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile/Tablet Quick Index Pills */}
              <div className="flex xl:hidden items-center justify-center flex-wrap gap-2 mt-5">
                {projects.map((proj, idx) => {
                  const isActive = idx === activeIdx;

                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => jumpToSpread(idx)}
                      className={`px-3.5 py-1.5 rounded-full font-mono-tech text-[11px] transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#0C0C0B] text-[#AAFF45]"
                          : "bg-[#0C0C0B]/8 text-[#0C0C0B]/65 hover:bg-[#0C0C0B]/15"
                      }`}
                    >
                      {proj.code} &middot; {proj.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
