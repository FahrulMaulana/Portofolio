import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { gsap, prefersReducedMotion, scrollToSection } from "@/lib/gsap";

const FOOTER_NAV = [
  { label: "Intro", id: "home" },
  { label: "Selected Works", id: "projects" },
  { label: "Capabilities", id: "capabilities" },
  { label: "Experience", id: "experience" },
  { label: "Process", id: "process" },
];

const WORDMARK_LETTERS = "FAHRUL".split("");

function getJakartaClock() {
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

export default function Footer() {
  const stageRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLElement>(null);
  const [clock, setClock] = useState(getJakartaClock);
  const [reduced] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const id = window.setInterval(() => setClock(getJakartaClock()), 30000);

    return () => window.clearInterval(id);
  }, []);

  // ── Full-Screen Sticky Circular Portal Reveal (works seamlessly on mobile & desktop!) ──
  useEffect(() => {
    const stage = stageRef.current;
    const surface = surfaceRef.current;
    if (!stage || !surface || reduced) return;

    const ctx = gsap.context(() => {
      gsap.set(surface, {
        clipPath: "circle(0% at 50% 100%)",
      });

      gsap.to(surface, {
        clipPath: "circle(155% at 50% 100%)",
        ease: "none",
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      });
    }, stage);

    return () => ctx.revert();
  }, [reduced]);

  const scrollToFullContact = () => {
    const maxY =
      document.documentElement.scrollHeight - window.innerHeight;
    if (reduced) {
      window.scrollTo(0, maxY);

      return;
    }

    gsap.to(window, {
      scrollTo: { y: maxY },
      duration: 1.15,
      ease: "power2.inOut",
    });
  };

  // Interactive elastic letter bounce on the giant FAHRUL wordmark
  const handleLetterKick = (el: HTMLSpanElement) => {
    if (reduced) return;
    const randomRotate = gsap.utils.random(-14, 14);
    const randomY = gsap.utils.random(-26, -12);

    gsap.killTweensOf(el);
    gsap
      .timeline()
      .to(el, {
        y: randomY,
        rotate: randomRotate,
        color: "#AAFF45",
        duration: 0.22,
        ease: "power2.out",
      })
      .to(el, {
        y: 0,
        rotate: 0,
        color: "#F2F0EC",
        duration: 0.95,
        ease: "elastic.out(1.15, 0.35)",
      });
  };

  const year = new Date().getFullYear();

  return (
    <div
      ref={stageRef}
      id="contact-stage"
      className={`relative w-full bg-[#EFE9DE] ${
        reduced ? "" : "h-[144svh]"
      }`}
    >
      {/* Anchor placed at bottom so scrollToSection("contact") always lands at 100% full-screen reveal */}
      <div
        id="contact"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full"
      />

      {/* Sticky 100svh Viewport Frame holding BOTH Closing Room (under) and Circular-Reveal Footer (over) */}
      <div
        className={
          reduced
            ? "relative w-full"
            : "sticky top-0 h-[100svh] w-full overflow-hidden"
        }
      >
        {/* ── UNDERNEATH LAYER: Full-Screen 100svh Closing Room (PULL UP A CHAIR.) ─ */}
        <div
          className={`${
            reduced ? "relative py-20" : "absolute inset-0"
          } z-10 flex items-center justify-center bg-[#EFE9DE] paper-grain px-[var(--page-pad)]`}
        >
          <div className="max-w-[1380px] w-full mx-auto rounded-[24px] sm:rounded-[28px] bg-[#F5F0E8] border border-[#0C0C0B]/12 p-7 sm:p-14 lg:p-20 flex flex-col lg:flex-row lg:items-end justify-between gap-7 sm:gap-10 shadow-[0_24px_70px_rgba(12,12,11,0.06)]">
            <div>
              <p className="font-editorial italic text-xl sm:text-3xl text-[#0C0C0B]/70 mb-2 sm:mb-3">
                Ready to take your idea to the next level?
              </p>
              <h3 className="font-display font-bold text-[clamp(2.8rem,7.8vw,7.4rem)] leading-[0.86] text-[#0C0C0B]">
                PULL UP A CHAIR<span className="text-[#3F6B07]">.</span>
              </h3>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-4">
              <p className="text-sm sm:text-base text-[#0C0C0B]/62 max-w-xs lg:text-right leading-relaxed">
                Whether it&apos;s a full-stack product, an interactive web
                experience, or a remote engineering role &mdash; let&apos;s
                build something memorable.
              </p>
              <button
                type="button"
                onClick={scrollToFullContact}
                className="group inline-flex items-center gap-3 rounded-full bg-[#0C0C0B] text-[#AAFF45] px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-mono-tech uppercase tracking-[0.16em] hover:bg-[#AAFF45] hover:text-[#0C0C0B] transition-colors cursor-pointer"
              >
                Start a Project
                <ArrowDownRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </div>

        {/* ── REVEALING LAYER: Full-Screen 100svh Obsidian Footer (Circular Portal) ─ */}
        <footer
          ref={surfaceRef}
          className={`${
            reduced ? "relative min-h-[100svh]" : "absolute inset-0 h-full"
          } z-20 bg-[#0C0C0B] text-[#F2F0EC] flex flex-col justify-between pt-10 sm:pt-14 pb-24 sm:pb-24 overflow-hidden`}
        >
          {/* Subtle electric-lime ambient radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_48%_at_50%_0%,rgba(170,255,69,0.08),transparent)]" />

          <div className="relative z-10 px-[var(--page-pad)] max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-between gap-4 sm:gap-6">
            {/* ── Top Monumental CTA Row ─────────────────────────── */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-8 lg:pb-10 border-b border-white/10">
              <div>
                <p className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#AAFF45] mb-2 sm:mb-3">
                  (06 &middot; Contact)
                </p>
                <h2 className="font-display font-bold text-[clamp(2.6rem,7.2vw,6.8rem)] leading-[0.86] text-[#F2F0EC]">
                  PROJECT IN MIND<span className="text-[#AAFF45]">?</span>
                </h2>
              </div>

              <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3">
                <a
                  href={personalInfo.socials[3].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-[#AAFF45] text-[#0C0C0B] px-5 sm:px-7 py-2.5 sm:py-3.5 text-xs sm:text-sm font-mono-tech font-semibold uppercase tracking-[0.14em] hover:bg-[#F2F0EC] transition-colors shrink-0"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="sweep-underline text-xs sm:text-lg font-medium text-[#F2F0EC]/80 hover:text-[#AAFF45] transition-colors truncate"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>

            {/* ── 3-Column Studio Info, Navigation & Socials ─────── */}
            <div className="grid grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-8 py-2 sm:py-4 border-b border-white/10">
              {/* Location & Live Clock */}
              <div className="col-span-2 lg:col-span-5 space-y-2">
                <p className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#F2F0EC]/45">
                  (Studio &amp; Availability)
                </p>
                <p className="text-sm sm:text-base text-[#F2F0EC] font-medium">
                  {personalInfo.location} &middot;{" "}
                  <span className="font-mono-tech text-[11px] sm:text-xs text-[#F2F0EC]/50">
                    {personalInfo.coordinates}
                  </span>
                </p>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#141413] border border-white/10 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-mono-tech text-[#F2F0EC]/80">
                  <span className="w-2 h-2 rounded-full bg-[#AAFF45] live-dot" />
                  <span>{clock} WIB &middot; Available for work</span>
                </div>
              </div>

              {/* Navigation */}
              <div className="col-span-1 lg:col-span-3">
                <p className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#F2F0EC]/45 mb-2.5 sm:mb-3">
                  (Sections)
                </p>
                <ul className="space-y-1.5">
                  {FOOTER_NAV.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className="sweep-underline text-xs sm:text-sm text-[#F2F0EC]/70 hover:text-[#AAFF45] transition-colors cursor-pointer"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Socials */}
              <div className="col-span-1 lg:col-span-4">
                <p className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#F2F0EC]/45 mb-2.5 sm:mb-3">
                  (Connect)
                </p>
                <ul className="space-y-1.5">
                  {personalInfo.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sweep-underline inline-flex items-center gap-1 text-xs sm:text-sm text-[#F2F0EC]/70 hover:text-[#AAFF45] transition-colors"
                      >
                        {social.label}
                        <ArrowUpRight size={12} className="opacity-60" />
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={personalInfo.cvUrl}
                      download="Fahrul_Maulana_CV.pdf"
                      className="sweep-underline inline-flex items-center gap-1 text-xs sm:text-sm text-[#AAFF45] hover:text-[#F2F0EC] transition-colors"
                    >
                      Download CV
                      <ArrowUpRight size={12} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* ── Interactive Elastic Wordmark ───────────────────── */}
            <div className="select-none pt-1">
              <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.2em] text-[#F2F0EC]/35 mb-1.5">
                <span>Tap letters</span>
                <span>
                  &copy; {year} {personalInfo.name}
                </span>
              </div>

              <div
                className="flex items-center justify-between w-full leading-[0.8]"
                aria-label="Fahrul Maulana"
              >
                {WORDMARK_LETTERS.map((char, i) => (
                  <span
                    key={`${char}-${i}`}
                    onMouseEnter={(e) => handleLetterKick(e.currentTarget)}
                    onClick={(e) => handleLetterKick(e.currentTarget)}
                    className="font-display font-bold text-[clamp(3.3rem,14.5vw,13.5rem)] tracking-[-0.04em] text-[#F2F0EC] cursor-grab active:cursor-grabbing inline-block will-change-transform"
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
