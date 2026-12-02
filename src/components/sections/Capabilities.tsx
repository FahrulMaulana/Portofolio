import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { personalInfo, services } from "@/data/portfolio";
import {
  EASE_EDITORIAL,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  scrollToSection,
} from "@/lib/gsap";

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const userSelectedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.from(".cap-header-reveal", {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: EASE_EDITORIAL,
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });

      // Mid-viewport activation per row (sxlvx.de #mehr behavior)
      rowRefs.current.forEach((row, idx) => {
        if (!row) return;
        ScrollTrigger.create({
          trigger: row,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => {
            if (!userSelectedRef.current) setActiveIndex(idx);
          },
          onEnterBack: () => {
            if (!userSelectedRef.current) setActiveIndex(idx);
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSelectRow = (idx: number) => {
    userSelectedRef.current = true;
    setActiveIndex(idx);
    window.setTimeout(() => {
      userSelectedRef.current = false;
    }, 1800);
  };

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative bg-[#F5F0E8] paper-grain text-[#0C0C0B] py-24 sm:py-32 border-t border-[#0C0C0B]/10"
    >
      <div className="px-[var(--page-pad)] max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-8">
            <p className="cap-header-reveal font-mono-tech text-xs uppercase tracking-[0.22em] text-[#3F6B07] mb-3">
              (03 &middot; Capabilities &amp; Stack)
            </p>
            <h2 className="cap-header-reveal font-display font-bold text-[clamp(3.1rem,8vw,7.4rem)] leading-[0.88] text-[#0C0C0B]">
              ONE ENGINEER.
              <br />
              FOUR CAPABILITIES<span className="text-[#3F6B07]">.</span>
            </h2>
          </div>

          <div className="cap-header-reveal lg:col-span-4 lg:text-right">
            <p className="text-sm sm:text-base text-[#0C0C0B]/62 leading-relaxed">
              From expressive frontend architecture to fault-tolerant backend
              APIs — every layer engineered for speed, clarity, and scale.
            </p>
          </div>
        </div>

        {/* Hairline-bordered Mid-Viewport Interactive Rows */}
        <div className="border-t border-[#0C0C0B]/16">
          {services.map((service, idx) => {
            const isActive = idx === activeIndex;

            return (
              <div
                key={service.id}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                onMouseEnter={() => handleSelectRow(idx)}
                onClick={() => handleSelectRow(idx)}
                className={`cap-row border-b border-[#0C0C0B]/16 py-7 sm:py-9 cursor-pointer ${
                  isActive ? "is-active" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                    <span className="font-mono-tech text-xs sm:text-sm opacity-55 shrink-0">
                      ({service.id})
                    </span>
                    <h3 className="cap-title font-display font-bold text-[clamp(2.2rem,6vw,5.4rem)] leading-[0.9] tracking-[-0.02em] truncate">
                      {service.shortTitle}
                    </h3>
                  </div>

                  <div className="cap-arrow shrink-0 w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-[#0C0C0B]/20 flex items-center justify-center">
                    <ArrowRight size={20} />
                  </div>
                </div>

                {/* Smooth Grid-Row Expand Details */}
                <div
                  className="grid transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                  style={{
                    gridTemplateRows: isActive ? "1fr" : "0fr",
                    opacity: isActive ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="pt-6 sm:pl-14 lg:pl-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                      <div className="lg:col-span-6">
                        <p className="font-editorial italic text-xl text-[#0C0C0B] mb-2">
                          {service.title}
                        </p>
                        <p className="text-sm sm:text-base text-[#0C0C0B]/68 leading-relaxed max-w-xl">
                          {service.description}
                        </p>
                      </div>

                      <div className="lg:col-span-6 flex flex-wrap lg:justify-end gap-2">
                        {service.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech text-xs px-3.5 py-1.5 rounded-full bg-[#0C0C0B] text-[#F2F0EC] border border-[#0C0C0B]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Editorial Sweep Links (sxlvx.de #mehr footer) */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-8">
            <a
              href={personalInfo.cvUrl}
              download="Fahrul_Maulana_CV.pdf"
              className="sweep-underline inline-flex items-center gap-2 font-mono-tech text-xs sm:text-sm uppercase tracking-[0.14em] text-[#0C0C0B]"
            >
              <Download size={14} />
              Download Full Resume
            </a>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="sweep-underline inline-flex items-center gap-2 font-mono-tech text-xs sm:text-sm uppercase tracking-[0.14em] text-[#0C0C0B]/70 hover:text-[#0C0C0B] cursor-pointer"
            >
              Discuss Your Product &rarr;
            </button>
          </div>

          <div className="flex items-center gap-8">
            {personalInfo.stats.map((stat) => (
              <div key={stat.label} className="text-right">
                <span className="font-display font-bold text-2xl sm:text-3xl text-[#0C0C0B]">
                  {stat.value}
                </span>
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#0C0C0B]/50">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
