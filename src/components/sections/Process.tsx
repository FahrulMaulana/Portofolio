import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { engineeringPrinciples, processSteps } from "@/data/portfolio";
import {
  EASE_EDITORIAL,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  SplitText,
} from "@/lib/gsap";

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsStackRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const schematicLineRef = useRef<SVGPathElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const stack = cardsStackRef.current;
    if (!section || !stack) return;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        if (railFillRef.current) gsap.set(railFillRef.current, { scaleY: 1 });
        if (barFillRef.current) gsap.set(barFillRef.current, { scaleX: 1 });
        if (schematicLineRef.current) {
          gsap.set(schematicLineRef.current, { strokeDashoffset: 0 });
        }

        return;
      }

      // 1. SplitText kinetic headline reveal
      let split: SplitText | null = null;
      if (headingRef.current) {
        split = SplitText.create(headingRef.current, {
          type: "chars,words",
          mask: "words",
        });
        gsap.from(split.chars, {
          yPercent: 115,
          opacity: 0,
          duration: 0.72,
          stagger: 0.024,
          ease: EASE_EDITORIAL,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });
      }

      // 2. Left panel stagger reveal
      gsap.from(".proc-left-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: EASE_EDITORIAL,
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });

      // 3. Scrubbed vertical conduit rail + schematic SVG line draw + telemetry %
      const pathEl = schematicLineRef.current;
      const pathLen = pathEl ? pathEl.getTotalLength() : 260;
      if (pathEl) {
        gsap.set(pathEl, {
          strokeDasharray: pathLen,
          strokeDashoffset: pathLen,
        });
      }

      ScrollTrigger.create({
        trigger: stack,
        start: "top 68%",
        end: "bottom 52%",
        scrub: 0.55,
        onUpdate: (self) => {
          const p = self.progress;
          if (railFillRef.current) {
            railFillRef.current.style.transform = `scaleY(${Math.max(0.04, p)})`;
          }
          if (barFillRef.current) {
            barFillRef.current.style.transform = `scaleX(${Math.max(0.05, p)})`;
          }
          if (pathEl) {
            pathEl.style.strokeDashoffset = String(pathLen * (1 - p));
          }
          if (pctRef.current) {
            pctRef.current.textContent = `${String(Math.round(p * 100)).padStart(2, "0")}%`;
          }
        },
      });

      // 4. Individual Phase Cards: 3D entrance + mid-viewport active sync + scrubbed numeral parallax
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;

        gsap.from(card, {
          transformPerspective: 1200,
          y: 28,
          rotateX: 4,
          duration: 0.68,
          ease: EASE_EDITORIAL,
          clearProps: "transform",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            once: true,
          },
        });

        // Subtle continuous scrub parallax on giant phase watermark numeral
        const numeral = card.querySelector(".proc-watermark");
        if (numeral) {
          gsap.fromTo(
            numeral,
            { y: 26 },
            {
              y: -22,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }

        // Active phase highlight uniquely tied to viewport center band (46%)
        ScrollTrigger.create({
          trigger: card,
          start: "top 46%",
          end: "bottom 46%",
          onEnter: () => setActivePhase(idx),
          onEnterBack: () => setActivePhase(idx),
        });
      });

      // 5. Bottom engineering standards bar staggered slide-in
      gsap.from(".proc-principle-item", {
        x: -22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: EASE_EDITORIAL,
        scrollTrigger: {
          trigger: ".proc-principles",
          start: "top 88%",
          once: true,
        },
      });

      return () => {
        split?.revert();
      };
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToCard = (idx: number) => {
    const card = cardRefs.current[idx];
    if (!card) return;
    setActivePhase(idx);

    if (prefersReducedMotion()) {
      card.scrollIntoView({ behavior: "auto", block: "center" });

      return;
    }

    gsap.to(window, {
      scrollTo: { y: card, offsetY: Math.round(window.innerHeight * 0.28) },
      duration: 0.85,
      ease: "power2.inOut",
    });
  };

  const currentStep = processSteps[activePhase];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-[#EFE9DE] paper-grain text-[#0C0C0B] border-t border-[#0C0C0B]/10"
    >
      <div className="px-[var(--page-pad)] py-24 sm:py-32 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* ==============================================================
              LEFT COLUMN (STICKY): Monumental Heading + Live GSAP Schematic
              ============================================================== */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
            <div>
              <p className="proc-left-reveal font-mono-tech text-xs uppercase tracking-[0.22em] text-[#3F6B07] mb-3">
                (05 &middot; How I Work)
              </p>
              <h2
                ref={headingRef}
                className="font-display font-bold text-[clamp(3.3rem,7.2vw,6.8rem)] leading-[0.86] text-[#0C0C0B]"
              >
                THE PROCESS<span className="text-[#3F6B07]">.</span>
              </h2>
              <p className="proc-left-reveal text-sm sm:text-base text-[#0C0C0B]/65 leading-relaxed mt-5 max-w-md">
                A transparent, repeatable engineering workflow built to take
                complex ideas from system architecture to fast, reliable
                production software.
              </p>
            </div>

            {/* Live Obsidian Telemetry & Draw-On-Scroll SVG Schematic Card */}
            <div className="proc-left-reveal rounded-2xl bg-[#0C0C0B] text-[#F2F0EC] p-6 sm:p-7 border border-[#0C0C0B] shadow-[0_24px_60px_rgba(12,12,11,0.16)]">
              <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#F2F0EC]/50 mb-5">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#AAFF45] live-dot" />
                  Live Pipeline
                </span>
                <span ref={pctRef} className="text-[#AAFF45]">
                  00%
                </span>
              </div>

              {/* Active Phase Title */}
              <div className="flex items-baseline justify-between gap-4 mb-6">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#AAFF45]/80">
                    Phase {currentStep.number} &middot; {currentStep.cadence}
                  </p>
                  <p className="font-display font-bold text-3xl sm:text-4xl text-[#F2F0EC] tracking-tight mt-1">
                    {currentStep.title}
                  </p>
                </div>
                <span className="font-display font-bold text-5xl text-white/15 leading-none">
                  {currentStep.number}
                </span>
              </div>

              {/* Animated SVG Schematic Node Graph (scrubbed on scroll) */}
              <div className="py-3 mb-5 border-y border-white/10">
                <svg
                  viewBox="0 0 320 54"
                  fill="none"
                  className="w-full h-14 overflow-visible"
                  aria-hidden="true"
                >
                  {/* Background inactive track */}
                  <path
                    d="M 30 22 L 160 22 L 290 22"
                    stroke="rgba(242,240,236,0.16)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  {/* Live scrubbed lime pipeline line */}
                  <path
                    ref={schematicLineRef}
                    d="M 30 22 L 160 22 L 290 22"
                    stroke="#AAFF45"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* 3 Interactive Phase Nodes */}
                  {[
                    { cx: 30, label: "01 PLAN" },
                    { cx: 160, label: "02 BUILD" },
                    { cx: 290, label: "03 LAUNCH" },
                  ].map((node, idx) => {
                    const isReached = idx <= activePhase;
                    const isCurrent = idx === activePhase;

                    return (
                      <g key={node.label}>
                        {isCurrent && (
                          <circle
                            cx={node.cx}
                            cy={22}
                            r={13}
                            fill="#AAFF45"
                            fillOpacity={0.18}
                          />
                        )}
                        <circle
                          cx={node.cx}
                          cy={22}
                          r={6.5}
                          fill={isReached ? "#AAFF45" : "#1B1B18"}
                          stroke={isReached ? "#AAFF45" : "rgba(242,240,236,0.35)"}
                          strokeWidth="2"
                        />
                        <text
                          x={node.cx}
                          y={47}
                          textAnchor="middle"
                          fill={isCurrent ? "#AAFF45" : "rgba(242,240,236,0.48)"}
                          fontSize="9"
                          fontFamily="'JetBrains Mono', monospace"
                          letterSpacing="1.6"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Scrubbed Progress Bar + Quick Jump Pills */}
              <div className="h-[2px] w-full bg-white/12 rounded-full overflow-hidden mb-5">
                <div
                  ref={barFillRef}
                  style={{ transform: "scaleX(0.05)" }}
                  className="h-full w-full bg-[#AAFF45] origin-left"
                />
              </div>

              <div className="flex items-center gap-2">
                {processSteps.map((step, idx) => {
                  const isActive = idx === activePhase;

                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => scrollToCard(idx)}
                      className={`flex-1 py-2 rounded-full font-mono-tech text-[11px] uppercase tracking-[0.14em] transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#AAFF45] text-[#0C0C0B] font-semibold"
                          : "bg-white/[0.06] text-[#F2F0EC]/65 hover:bg-white/12 hover:text-[#F2F0EC]"
                      }`}
                    >
                      {step.number}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ==============================================================
              RIGHT COLUMN: Scrubbed Conduit Rail + 3 Blueprint Phase Cards
              ============================================================== */}
          <div ref={cardsStackRef} className="lg:col-span-7 relative sm:pl-10">
            {/* Vertical Conduit Rail (sm+ so mobile cards get full width) */}
            <div className="hidden sm:block absolute left-3.5 top-4 bottom-4 w-[2px] bg-[#0C0C0B]/12 rounded-full overflow-hidden">
              <div
                ref={railFillRef}
                style={{ transform: "scaleY(0.04)" }}
                className="w-full h-full bg-[#0C0C0B] origin-top"
              />
            </div>

            <div className="space-y-6 sm:space-y-10">
              {processSteps.map((step, idx) => {
                const isActive = idx === activePhase;

                return (
                  <div key={step.number} className="relative">
                    {/* Rail Node Connector Dot (sm+) */}
                    <span
                      aria-hidden="true"
                      className={`hidden sm:block absolute -left-[33px] top-10 z-20 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? "bg-[#AAFF45] border-[#0C0C0B] scale-125 shadow-[0_0_0_6px_rgba(170,255,69,0.28)]"
                          : "bg-[#EFE9DE] border-[#0C0C0B]/35"
                      }`}
                    />

                    <article
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      onClick={() => setActivePhase(idx)}
                      className={`relative rounded-[24px] p-6 sm:p-9 lg:p-10 transition-all duration-500 border cursor-pointer overflow-hidden ${
                        isActive
                          ? "bg-[#FEFFF8] border-[#0C0C0B] shadow-[0_24px_64px_rgba(12,12,11,0.1)]"
                          : "bg-[#F5F0E8]/90 border-[#0C0C0B]/12 hover:border-[#0C0C0B]/30"
                      }`}
                    >

                    {/* Scrubbed Parallax Giant Watermark Numeral */}
                    <span
                      aria-hidden="true"
                      className={`proc-watermark pointer-events-none select-none absolute -top-2 right-5 font-display font-bold text-[7.5rem] sm:text-[9.5rem] leading-none transition-colors duration-500 ${
                        isActive ? "text-[#0C0C0B]/[0.07]" : "text-[#0C0C0B]/[0.045]"
                      }`}
                    >
                      {step.number}
                    </span>

                    {/* Card Header Meta */}
                    <div className="relative z-10 flex flex-wrap items-center gap-3 mb-5">
                      <span
                        className={`inline-flex items-center rounded-full px-3.5 py-1 font-mono-tech text-[11px] uppercase tracking-[0.16em] transition-colors ${
                          isActive
                            ? "bg-[#0C0C0B] text-[#AAFF45]"
                            : "bg-[#0C0C0B]/10 text-[#0C0C0B]/70"
                        }`}
                      >
                        Phase {step.number}
                      </span>
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#3F6B07] font-medium">
                        {step.cadence}
                      </span>
                    </div>

                    {/* Title & Editorial Subtitle */}
                    <div className="relative z-10 mb-5">
                      <h3 className="font-display font-bold text-3xl sm:text-4xl text-[#0C0C0B] tracking-tight">
                        {step.title}
                      </h3>
                      <p className="font-editorial italic text-xl sm:text-2xl text-[#0C0C0B]/68 mt-0.5">
                        {step.subtitle}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="relative z-10 text-sm sm:text-[15px] text-[#0C0C0B]/70 leading-relaxed mb-7 max-w-xl">
                      {step.description}
                    </p>

                    {/* 2x2 Concrete Deliverables Checklist */}
                    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7 pt-6 border-t border-[#0C0C0B]/10">
                      {step.deliverables.map((item) => (
                        <div key={item} className="flex items-start gap-2.5">
                          <span className="mt-0.5 w-4 h-4 rounded-full bg-[#0C0C0B] text-[#AAFF45] flex items-center justify-center shrink-0">
                            <Check size={10} strokeWidth={3} />
                          </span>
                          <span className="text-xs sm:text-sm text-[#0C0C0B]/80 font-medium leading-snug">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Artifacts / Tools Footer Strip */}
                    <div className="relative z-10 flex flex-wrap items-center gap-2">
                      {step.artifacts.map((artifact) => (
                        <span
                          key={artifact}
                          className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-[#EFE9DE] border border-[#0C0C0B]/12 text-[#0C0C0B]/75"
                        >
                          {artifact}
                        </span>
                      ))}
                    </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ==============================================================
            BOTTOM ENGINEERING STANDARDS STRIP
            ============================================================== */}
        <div className="proc-principles mt-20 sm:mt-24 rounded-2xl bg-[#0C0C0B] text-[#F2F0EC] px-6 sm:px-10 py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border border-white/10">
          {engineeringPrinciples.map((principle) => (
            <div
              key={principle.code}
              className="proc-principle-item flex items-center gap-3.5"
            >
              <span className="font-mono-tech text-xs text-[#AAFF45] border border-[#AAFF45]/30 rounded-full w-8 h-8 flex items-center justify-center shrink-0">
                {principle.code}
              </span>
              <span className="text-sm font-medium text-[#F2F0EC]/90">
                {principle.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
