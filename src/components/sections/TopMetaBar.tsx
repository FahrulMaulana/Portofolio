import { useEffect, useRef, useState } from "react";
import { personalInfo } from "@/data/portfolio";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

function formatJakartaTime() {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "12:00";
  }
}

export default function TopMetaBar() {
  const [time, setTime] = useState(formatJakartaTime);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatJakartaTime()), 30000);

    return () => window.clearInterval(id);
  }, []);

  // Gracefully retract once scrolled past the Hero so lower sections & dark footer stay uncluttered
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const st = ScrollTrigger.create({
      start: 140,
      onEnter: () => {
        if (prefersReducedMotion()) {
          gsap.set(header, { autoAlpha: 0 });
        } else {
          gsap.to(header, {
            yPercent: -100,
            autoAlpha: 0,
            duration: 0.35,
            ease: "power2.out",
          });
        }
      },
      onLeaveBack: () => {
        if (prefersReducedMotion()) {
          gsap.set(header, { autoAlpha: 1, yPercent: 0 });
        } else {
          gsap.to(header, {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.35,
            ease: "power2.out",
          });
        }
      },
    });

    return () => st.kill();
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-[700] pointer-events-none text-[#0C0C0B]"
    >
      <div className="w-full px-[var(--page-pad)] h-16 sm:h-20 grid grid-cols-2 sm:grid-cols-3 items-center text-[11px] sm:text-xs tracking-tight">
        {/* Left: availability */}
        <div className="flex items-center gap-2 pointer-events-auto min-w-0">
          <span className="inline-block w-2 h-2 rounded-full bg-[#3F6B07] shrink-0" />
          <span className="sm:hidden truncate font-medium text-[#0C0C0B]/85">
            Available for work
          </span>
          <span className="hidden sm:inline truncate font-medium text-[#0C0C0B]/85">
            {personalInfo.tagline}
          </span>
        </div>

        {/* Center: live Jakarta time */}
        <div className="hidden sm:flex items-center justify-center font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#0C0C0B]/70">
          {time} WIB &middot; ID
        </div>

        {/* Right: Archive / CV */}
        <div className="flex items-center justify-end gap-4 pointer-events-auto">
          <a
            href={personalInfo.cvUrl}
            download="Fahrul_Maulana_CV.pdf"
            className="roll-link font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#0C0C0B] font-medium"
          >
            <span className="roll-link__track h-[1.25em]">
              <span>Resume PDF</span>
              <span>Download &darr;</span>
            </span>
          </a>
          <span className="hidden md:inline font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#0C0C0B]/50">
            Folio Vol. 02
          </span>
        </div>
      </div>
    </header>
  );
}
