import { useEffect, useRef, useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { experiences, personalInfo } from "@/data/portfolio";
import {
  EASE_EDITORIAL,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from "@/lib/gsap";

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    const ribbon = ribbonRef.current;
    if (!track || !ribbon) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (prefersReducedMotion()) return;

      // Scrub horizontal ribbon weaving THROUGH the split "3+" numeral (sxlvx.de #auszeichnungen)
      const tween = gsap.fromTo(
        ribbon,
        { xPercent: 22 },
        {
          xPercent: -78,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.75,
            onUpdate: (self) => {
              const vel = gsap.utils.clamp(-8, 8, self.getVelocity() / 420);
              gsap.to(ribbon, {
                skewX: -vel,
                duration: 0.35,
                ease: "power2.out",
                overwrite: "auto",
              });

              const idx = Math.min(
                experiences.length - 1,
                Math.floor(self.progress * experiences.length)
              );
              if (idx !== activeIdxRef.current) {
                activeIdxRef.current = idx;
                setActiveIdx(idx);
                if (cardRef.current) {
                  gsap.fromTo(
                    cardRef.current,
                    { y: 14, opacity: 0.25 },
                    { y: 0, opacity: 1, duration: 0.45, ease: EASE_EDITORIAL }
                  );
                }
              }
            },
          },
        }
      );

      stRef.current = tween.scrollTrigger ?? null;

      return () => {
        stRef.current = null;
      };
    });

    // Mobile cards stagger reveal
    mm.add("(max-width: 1023px)", () => {
      if (prefersReducedMotion()) return;
      gsap.from(".exp-mobile-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: EASE_EDITORIAL,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const jumpToRole = (idx: number) => {
    const st = stRef.current;
    if (st && window.innerWidth >= 1024 && !prefersReducedMotion()) {
      const ratio = (idx + 0.5) / experiences.length;
      const y = st.start + (st.end - st.start) * ratio;
      gsap.to(window, { duration: 0.8, scrollTo: { y }, ease: "power3.inOut" });

      return;
    }

    activeIdxRef.current = idx;
    setActiveIdx(idx);
  };

  const current = experiences[activeIdx];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#F5F0E8] paper-grain text-[#0C0C0B] border-t border-[#0C0C0B]/10"
    >
      {/* ================================================================
          DESKTOP: Sculptural Embossed "3+" Depth-Weave Stage (sxlvx.de)
          ================================================================ */}
      <div ref={trackRef} className="hidden lg:block relative h-[340vh]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between px-[var(--page-pad)] py-20">
          {/* Layer 0: Embossed "3+" BACK half */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
          >
            <span className="embossed-numeral font-display font-bold text-[clamp(24rem,64vh,46rem)] leading-none tracking-[-0.06em]">
              3+
            </span>
          </div>

          {/* Layer 10: Horizontal Weaving Employers Ribbon (passes BETWEEN back & front of "3+") */}
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-10 overflow-visible">
            <div
              ref={ribbonRef}
              className="flex items-center gap-24 xl:gap-32 whitespace-nowrap will-change-transform"
            >
              {experiences.map((exp, idx) => {
                const isActive = idx === activeIdx;

                return (
                  <div
                    key={exp.company}
                    className="inline-flex flex-col items-start shrink-0"
                  >
                    <span
                      className={`font-display font-bold text-[clamp(4.4rem,9vw,8.8rem)] leading-[0.86] transition-colors duration-400 ${
                        isActive ? "text-[#0C0C0B]" : "text-[#C9B99A]"
                      }`}
                    >
                      {exp.shortName}
                    </span>
                    <span
                      className={`font-mono-tech text-xs uppercase tracking-[0.2em] mt-2 transition-opacity duration-300 ${
                        isActive
                          ? "text-[#3F6B07] opacity-100"
                          : "text-[#0C0C0B]/35 opacity-60"
                      }`}
                    >
                      {exp.role} &middot; {exp.period}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Layer 20: Embossed "3+" FRONT-RIGHT half (creates authentic depth weave!) */}
          <div
            aria-hidden="true"
            className="embossed-front-clip pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          >
            <span className="embossed-numeral font-display font-bold text-[clamp(24rem,64vh,46rem)] leading-none tracking-[-0.06em]">
              3+
            </span>
          </div>

          {/* Layer 30: Pinned Top-Left Title + Selector Pills */}
          <div className="relative z-30 flex items-start justify-between gap-6">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#3F6B07] mb-2">
                (04 &middot; Career Journey)
              </p>
              <h2 className="font-display font-bold text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.88] text-[#0C0C0B]">
                3+ YEARS IN PRODUCTION<span className="text-[#3F6B07]">.</span>
              </h2>
              <p className="text-sm text-[#0C0C0B]/60 mt-2 max-w-sm">
                Remote &amp; on-site backend, full-stack, and technical SEO
                engineering across the USA, Indonesia, and India.
              </p>
            </div>

            {/* Interactive jump pills */}
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-1.5">
                {experiences.map((exp, idx) => (
                  <button
                    key={exp.company}
                    type="button"
                    onClick={() => jumpToRole(idx)}
                    className={`px-3.5 py-1.5 rounded-full font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-all cursor-pointer ${
                      idx === activeIdx
                        ? "bg-[#0C0C0B] text-[#AAFF45]"
                        : "bg-[#0C0C0B]/8 text-[#0C0C0B]/65 hover:bg-[#0C0C0B]/15"
                    }`}
                  >
                    0{idx + 1} &middot; {exp.badge}
                  </button>
                ))}
              </div>
              <a
                href={personalInfo.socials[1].href}
                target="_blank"
                rel="noopener noreferrer"
                className="sweep-underline inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#0C0C0B]/65 hover:text-[#0C0C0B]"
              >
                Full LinkedIn Profile
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* Layer 30: Pinned Bottom-Right Live Dossier Card */}
          <div className="relative z-30 flex items-end justify-between gap-6">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#0C0C0B]/45">
              Scroll to scrub timeline &middot; 0{activeIdx + 1} / 0
              {experiences.length}
            </div>

            <div
              ref={cardRef}
              className="w-[min(520px,46vw)] rounded-2xl bg-[#FEFFF8]/94 backdrop-blur-md border border-[#0C0C0B]/14 p-6 shadow-[0_24px_64px_rgba(12,12,11,0.12)]"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#0C0C0B] text-[#AAFF45] border border-[#0C0C0B]/12 overflow-hidden flex items-center justify-center shrink-0">
                    {current.logo ? (
                      <img
                        src={current.logo}
                        alt={current.company}
                        className="w-full h-full object-contain p-1 bg-white"
                      />
                    ) : (
                      <span className="font-mono-tech text-xs font-bold tracking-wider">
                        {current.badge}
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-[#0C0C0B] leading-tight">
                        {current.company}
                      </h3>
                      {current.website && (
                        <a
                          href={current.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${current.company}`}
                          className="text-[#0C0C0B]/40 hover:text-[#3F6B07] transition-colors"
                        >
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-[#0C0C0B]/60 mt-0.5">
                      {current.role} &middot; {current.type}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 rounded-full bg-[#0C0C0B] text-[#AAFF45] font-mono-tech text-[10px] uppercase tracking-[0.12em] px-3 py-1">
                  {current.period}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#0C0C0B]/50 mb-3">
                <MapPin size={12} />
                <span>
                  {current.location} &middot; {current.duration}
                </span>
              </div>

              <p className="text-sm text-[#0C0C0B]/72 leading-relaxed mb-4">
                {current.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {current.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[#F5F0E8] border border-[#0C0C0B]/12 text-[#0C0C0B]/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          MOBILE / TABLET: Clean Editorial Vertical Career Cards
          ================================================================ */}
      <div className="lg:hidden px-[var(--page-pad)] py-20">
        <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#3F6B07] mb-2">
          (04 &middot; Career Journey)
        </p>
        <h2 className="font-display font-bold text-[clamp(3rem,12vw,4.5rem)] leading-[0.88] text-[#0C0C0B] mb-10">
          3+ YEARS IN PRODUCTION<span className="text-[#3F6B07]">.</span>
        </h2>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <article
              key={exp.company}
              className="exp-mobile-card rounded-2xl bg-[#FEFFF8] border border-[#0C0C0B]/12 p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0C0C0B] text-[#AAFF45] border border-[#0C0C0B]/12 overflow-hidden flex items-center justify-center shrink-0">
                    {exp.logo ? (
                      <img
                        src={exp.logo}
                        alt={exp.company}
                        className="w-full h-full object-contain p-1 bg-white"
                      />
                    ) : (
                      <span className="font-mono-tech text-xs font-bold tracking-wider">
                        {exp.badge}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#3F6B07]">
                      0{idx + 1} &middot; {exp.period}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-base font-semibold text-[#0C0C0B]">
                        {exp.company}
                      </h3>
                      {exp.website && (
                        <a
                          href={exp.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${exp.company}`}
                          className="text-[#0C0C0B]/40 hover:text-[#3F6B07] transition-colors"
                        >
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-sm font-medium text-[#0C0C0B]/80">
                {exp.role} &middot; {exp.type}
              </p>
              <p className="flex items-center gap-1.5 text-xs text-[#0C0C0B]/50 mt-1 mb-3">
                <MapPin size={12} />
                {exp.location}
              </p>
              <p className="text-sm text-[#0C0C0B]/68 leading-relaxed mb-4">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[#F5F0E8] border border-[#0C0C0B]/12 text-[#0C0C0B]/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
