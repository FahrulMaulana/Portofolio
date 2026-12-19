import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Download } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import LiquidPortraitReveal from "@/components/ui/LiquidPortraitReveal";
import { EASE_EDITORIAL, gsap, prefersReducedMotion, scrollToSection } from "@/lib/gsap";

export type HeroMode = "fine" | "bold";

interface HeroProps {
  ready: boolean;
  mode: HeroMode;
  onModeChange: (nextMode: HeroMode) => void;
}

export default function Hero({ ready, mode, onModeChange }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const editorialLayerRef = useRef<HTMLDivElement>(null);
  const portraitFineRef = useRef<HTMLDivElement>(null);
  const portraitBoldRef = useRef<HTMLDivElement>(null);
  const [isMasking, setIsMasking] = useState(false);
  const [fineHidden, setFineHidden] = useState(false);
  const isAnimatingMode = useRef(false);

  // ── Choreographed entrance after preloader exits ─────────
  useEffect(() => {
    if (!ready || !sectionRef.current) return;

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".hero-bg-wash", {
        scale: 1.07,
        duration: 1.5,
        ease: EASE_EDITORIAL,
      })
        .from(
          ".hero-portrait-entrance",
          {
            yPercent: 7,
            rotate: -1.4,
            scale: 1.06,
            opacity: 0,
            duration: 1.35,
            ease: EASE_EDITORIAL,
          },
          0.06
        )
        .from(
          ".hero-mask-line",
          {
            yPercent: 115,
            duration: 0.95,
            stagger: 0.08,
            ease: EASE_EDITORIAL,
          },
          0.18
        )
        .from(
          ".hero-fade-in",
          {
            y: 18,
            opacity: 0,
            duration: 0.75,
            stagger: 0.06,
            ease: EASE_EDITORIAL,
            clearProps: "opacity,transform",
          },
          0.35
        );
      // Gentle ambient breathing motion on the 3D stylized avatar
      gsap.to(".hero-avatar-breathe", {
        y: -7,
        scale: 1.014,
        duration: 3.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 1.3,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // ── Subtle mouse parallax on desktop portrait ────────────
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const section = sectionRef.current;
    if (!section) return;

    const xFine = portraitFineRef.current
      ? gsap.quickTo(portraitFineRef.current, "x", { duration: 0.9, ease: "power3.out" })
      : null;
    const yFine = portraitFineRef.current
      ? gsap.quickTo(portraitFineRef.current, "y", { duration: 0.9, ease: "power3.out" })
      : null;
    const xBold = portraitBoldRef.current
      ? gsap.quickTo(portraitBoldRef.current, "x", { duration: 0.9, ease: "power3.out" })
      : null;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      xFine?.(nx * 22);
      yFine?.(ny * 12);
      xBold?.(nx * -18);
    };

    section.addEventListener("pointermove", onMove);

    return () => section.removeEventListener("pointermove", onMove);
  }, []);

  // ── Dual-Mode Radial Wave Transition (douglus.co) ────────
  const handleModeSwitch = (
    nextMode: HeroMode,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (nextMode === mode || isAnimatingMode.current) return;

    const layer = editorialLayerRef.current;
    const section = sectionRef.current;
    if (!layer || !section) {
      onModeChange(nextMode);

      return;
    }

    if (prefersReducedMotion()) {
      onModeChange(nextMode);
      setIsMasking(false);
      setFineHidden(nextMode === "bold");

      return;
    }

    const rect = section.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const maxR =
      Math.hypot(
        Math.max(clickX, rect.width - clickX),
        Math.max(clickY, rect.height - clickY)
      ) + 140;

    isAnimatingMode.current = true;
    const startR = nextMode === "bold" ? 0 : maxR;
    const endR = nextMode === "bold" ? maxR : 0;

    layer.style.setProperty("--wave-x", `${clickX}px`);
    layer.style.setProperty("--wave-y", `${clickY}px`);
    layer.style.setProperty("--wave-r", `${startR}px`);

    setFineHidden(false);
    setIsMasking(true);
    onModeChange(nextMode);

    const state = { r: startR };

    gsap.to(state, {
      r: endR,
      duration: 0.9,
      ease: "power3.inOut",
      onUpdate: () => {
        layer.style.setProperty("--wave-r", `${state.r}px`);
      },
      onComplete: () => {
        isAnimatingMode.current = false;
        setIsMasking(false);
        setFineHidden(nextMode === "bold");
      },
    });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#FEFFF8] text-[#0C0C0B]"
    >
      {/* ================================================================
          LAYER 1 (UNDERNEATH): BOLD / BRUTALISM MODE (douglus.co)
          ================================================================ */}
      <div
        aria-hidden={mode !== "bold"}
        className={`absolute inset-0 bg-[#FEFFF8] text-[#0C0C0B] flex flex-col justify-between px-[var(--page-pad)] pt-28 sm:pt-24 pb-24 sm:pb-28 ${
          mode === "bold" ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Subtle structural hairline frame */}
        <div className="pointer-events-none absolute inset-x-[var(--page-pad)] top-16 sm:top-20 h-px bg-[#0C0C0B]/12" />

        {/* Oversized Brutalist Top Wordmark */}
        <div className="relative z-20 mix-blend-difference text-[#FEFFF8] flex items-baseline justify-between gap-3 leading-[0.84]">
          <span className="font-display font-bold text-[clamp(3.1rem,14vw,13rem)] tracking-[-0.03em]">
            FULL
          </span>
          <span className="font-display font-bold text-[clamp(3.1rem,14vw,13rem)] tracking-[-0.03em]">
            STACK
          </span>
        </div>

        {/* Centered monochrome high-contrast 3D stylized portrait with liquid water-reveal */}
        <div
          ref={portraitBoldRef}
          className="pointer-events-none relative flex-1 flex justify-center items-center my-1 lg:my-0 lg:flex-none lg:absolute lg:inset-x-0 lg:bottom-12 lg:items-end z-10"
        >
          <LiquidPortraitReveal
            avatarSrc={personalInfo.profileImage}
            realSrc={personalInfo.realProfileImage}
            alt={personalInfo.name}
            monochrome
            active={ready && mode === "bold"}
            className="hero-avatar-breathe h-[270px] sm:h-[360px] lg:h-[74svh] max-h-[780px] w-auto"
          />
        </div>

        {/* Middle Left Editorial Info + Right Quick CTA */}
        <div className="relative z-30 grid grid-cols-1 lg:grid-cols-12 items-end gap-4 lg:my-auto">
          <div className="lg:col-span-4 flex flex-col items-end lg:items-start text-right lg:text-left">
            <p className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#3F6B07] mb-1.5">
              {personalInfo.name} &middot; {personalInfo.stats[0].value} Years
            </p>
            <p className="hidden lg:block text-sm leading-relaxed text-[#0C0C0B]/75 max-w-xs mb-4">
              {personalInfo.bio}
            </p>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 rounded-full bg-[#0C0C0B] text-[#AAFF45] px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-mono-tech uppercase tracking-[0.14em] hover:bg-[#AAFF45] hover:text-[#0C0C0B] transition-colors cursor-pointer"
            >
              Let&apos;s Work Together
              <ArrowDownRight size={14} />
            </button>
          </div>

          <div className="hidden lg:flex lg:col-start-10 lg:col-span-3 flex-col items-end text-right gap-1.5">
            <p className="font-editorial italic text-xl text-[#0C0C0B]">
              {personalInfo.signature}
            </p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="sweep-underline text-xs font-mono-tech text-[#0C0C0B]/75"
            >
              {personalInfo.email}
            </a>
            <a
              href={`tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`}
              className="sweep-underline text-xs font-mono-tech text-[#0C0C0B]/60"
            >
              {personalInfo.phone}
            </a>
          </div>
        </div>

        {/* Oversized Brutalist Bottom Wordmark */}
        <div className="relative z-20 mix-blend-difference text-[#FEFFF8] leading-[0.84] text-right mt-2 lg:mt-0">
          <span className="font-display font-bold text-[clamp(2.75rem,11.8vw,11.5rem)] tracking-[-0.03em]">
            &mdash;DEVELOPER
          </span>
        </div>
      </div>

      {/* ================================================================
          LAYER 2 (TOP): FINE / EDITORIAL MODE (douglus.co default)
          ================================================================ */}
      <div
        ref={editorialLayerRef}
        aria-hidden={mode !== "fine"}
        className={`hero-editorial-mask relative z-30 min-h-[100svh] w-full flex flex-col justify-between px-[var(--page-pad)] pt-20 sm:pt-28 pb-24 sm:pb-24 ${
          isMasking ? "is-masking" : ""
        } ${fineHidden ? "opacity-0 invisible pointer-events-none" : ""} ${
          mode === "fine" ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Organic watercolor ink wash background */}
        <div className="hero-bg-wash hero-ink-wash paper-grain pointer-events-none absolute inset-0" />

        {/* Top Row: Editorial Mixed-Serif Name + Bio (Left) & Stats (Right) */}
        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <div className="hero-fade-in inline-flex items-center gap-2 rounded-full bg-[#0C0C0B] text-[#F2F0EC] px-3 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-[0.16em] mb-3 sm:mb-5">
              <span className="w-2 h-2 rounded-full bg-[#AAFF45] live-dot" />
              {personalInfo.role}
            </div>

            <h1 className="text-[clamp(2.55rem,5.4vw,5.6rem)] font-medium tracking-[-0.04em] leading-[0.94] text-[#0C0C0B]">
              <span className="block overflow-hidden">
                <span className="hero-mask-line inline-block">
                  <span className="font-editorial italic font-normal text-[1.12em] pr-0.5">
                    F
                  </span>
                  ahrul
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-mask-line inline-block">
                  <span className="font-editorial italic font-normal text-[1.12em] pr-0.5">
                    M
                  </span>
                  aulana
                </span>
              </span>
            </h1>

            <p className="hero-fade-in mt-3 sm:mt-5 text-[13px] sm:text-[15px] leading-relaxed text-[#0C0C0B]/68 max-w-sm">
              {personalInfo.bio}
            </p>
          </div>

          {/* Top-right compact editorial KPI column */}
          <div className="hidden lg:flex lg:col-start-9 lg:col-span-4 flex-col items-end text-right gap-5 pt-2">
            <div className="hero-fade-in grid grid-cols-3 gap-6 border-t border-[#0C0C0B]/15 pt-4">
              {personalInfo.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-bold text-[#0C0C0B] leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-[#0C0C0B]/55 mt-1 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="hero-fade-in group inline-flex items-center gap-2.5 rounded-full border border-[#0C0C0B]/20 bg-[#FEFFF8]/75 backdrop-blur-md px-5 py-2.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-[#0C0C0B] hover:bg-[#0C0C0B] hover:text-[#AAFF45] hover:border-[#0C0C0B] transition-colors cursor-pointer"
            >
              Explore Selected Works
              <ArrowDownRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </button>
          </div>
        </div>

        {/* Centered Feathered 3D Stylized Portrait with Interactive Water-Ripple Real-Face Reveal */}
        <div
          ref={portraitFineRef}
          className="hero-portrait-entrance pointer-events-none relative flex-1 flex justify-center items-center my-2 lg:my-0 lg:flex-none lg:absolute lg:inset-x-0 lg:bottom-14 lg:items-end z-10"
        >
          <div className="relative flex items-end justify-center">
            {/* Soft studio aura behind character shoulders */}
            <div className="absolute bottom-10 lg:bottom-24 w-[220px] h-[220px] sm:w-[340px] sm:h-[340px] lg:w-[440px] lg:h-[440px] rounded-full bg-[#AAFF45]/20 blur-[70px] lg:blur-[90px]" />
            <div className="absolute bottom-14 lg:bottom-32 w-[160px] h-[160px] sm:w-[260px] sm:h-[260px] lg:w-[320px] lg:h-[320px] rounded-full bg-teal-300/15 blur-[60px] lg:blur-[70px]" />
            <LiquidPortraitReveal
              avatarSrc={personalInfo.profileImage}
              realSrc={personalInfo.realProfileImage}
              alt={personalInfo.name}
              active={ready && mode === "fine"}
              className="hero-avatar-breathe relative h-[230px] sm:h-[340px] lg:h-[78svh] max-h-[790px] w-auto"
            />
          </div>
        </div>

        {/* Bottom Row: Signature Left & Contact Stack Right */}
        <div className="relative z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6 lg:mt-auto">
          {/* Bottom-left editorial tagline */}
          <div className="hero-fade-in">
            <p className="font-editorial italic text-xl sm:text-3xl text-[#0C0C0B] leading-tight">
              {personalInfo.signature}
            </p>
            <p className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#0C0C0B]/55 mt-0.5">
              {personalInfo.location}
            </p>
          </div>

          {/* Bottom-right stacked rolling links + CV pill */}
          <div className="hero-fade-in flex flex-row sm:flex-col items-center sm:items-end justify-between gap-2">
            <div className="flex flex-wrap items-center sm:justify-end gap-x-3.5 sm:gap-x-5 gap-y-1 text-xs sm:text-sm font-medium text-[#0C0C0B]">
              <a
                href={`mailto:${personalInfo.email}`}
                className="sweep-underline hidden sm:inline"
              >
                {personalInfo.email}
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="sweep-underline sm:hidden"
              >
                Email
              </a>
              <a
                href={personalInfo.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="sweep-underline text-[#0C0C0B]/70 hover:text-[#0C0C0B]"
              >
                GitHub
              </a>
              <a
                href={personalInfo.socials[1].href}
                target="_blank"
                rel="noopener noreferrer"
                className="sweep-underline text-[#0C0C0B]/70 hover:text-[#0C0C0B]"
              >
                LinkedIn
              </a>
            </div>

            <div className="flex items-center gap-3 sm:mt-1.5 shrink-0">
              <a
                href={personalInfo.cvUrl}
                download="Fahrul_Maulana_CV.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#0C0C0B] text-[#AAFF45] px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-mono-tech uppercase tracking-[0.14em] hover:bg-[#AAFF45] hover:text-[#0C0C0B] transition-colors"
              >
                <Download size={13} />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          LIVE LAYOUT MODE SWITCHER: FINE / BOLD (top-right on mobile, bottom-center on lg+)
          ================================================================ */}
      <div className="hero-fade-in absolute top-16 sm:top-20 right-[var(--page-pad)] lg:top-auto lg:bottom-28 lg:left-1/2 lg:right-auto lg:-translate-x-1/2 z-40">
        <div
          role="group"
          aria-label="Hero layout mode"
          className="inline-flex items-center gap-1 rounded-full bg-[#141413]/92 backdrop-blur-md p-1 border border-white/10 shadow-[0_12px_32px_rgba(12,12,11,0.22)]"
        >
          <span className="hidden sm:inline pl-3 pr-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#F2F0EC]/45">
            Layout
          </span>
          <button
            type="button"
            onClick={(e) => handleModeSwitch("fine", e)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono-tech uppercase tracking-[0.14em] transition-all cursor-pointer ${
              mode === "fine"
                ? "bg-[#AAFF45] text-[#0C0C0B] font-semibold"
                : "text-[#F2F0EC]/70 hover:text-[#F2F0EC]"
            }`}
          >
            Fine
          </button>
          <button
            type="button"
            onClick={(e) => handleModeSwitch("bold", e)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono-tech uppercase tracking-[0.14em] transition-all cursor-pointer ${
              mode === "bold"
                ? "bg-[#AAFF45] text-[#0C0C0B] font-semibold"
                : "text-[#F2F0EC]/70 hover:text-[#F2F0EC]"
            }`}
          >
            Bold
          </button>
        </div>
      </div>
    </section>
  );
}
