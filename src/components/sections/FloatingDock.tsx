import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { EASE_CURTAIN, EASE_EDITORIAL, gsap, prefersReducedMotion, scrollToSection } from "@/lib/gsap";

export interface NavItem {
  num: string;
  id: string;
  label: string;
  dockLabel: string;
  previewImage: string;
  previewCaption: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    num: "01",
    id: "home",
    label: "INTRO",
    dockLabel: "Intro",
    previewImage: "/fahrul-avatar-3d.png",
    previewCaption: "Editorial & Bold Dual-Mode Hero",
  },
  {
    num: "02",
    id: "projects",
    label: "WORKS",
    dockLabel: "Selected Works",
    previewImage: "/nivessa.png",
    previewCaption: "6 Full-Stack Case Studies — 3D Binder",
  },
  {
    num: "03",
    id: "capabilities",
    label: "CAPABILITIES",
    dockLabel: "Capabilities",
    previewImage: "/ppdb.png",
    previewCaption: "Frontend, Backend & Full-Stack Craft",
  },
  {
    num: "04",
    id: "experience",
    label: "JOURNEY",
    dockLabel: "Experience",
    previewImage: "/majour.png",
    previewCaption: "3+ Years · AyiConnect, Pamulang Univ, Nivessa, Nexinus",
  },
  {
    num: "05",
    id: "process",
    label: "PROCESS",
    dockLabel: "Process",
    previewImage: "/b2.png",
    previewCaption: "Plan, Architect, Build & Launch",
  },
  {
    num: "06",
    id: "contact",
    label: "CONTACT",
    dockLabel: "Let's Talk",
    previewImage: "/12.png",
    previewCaption: "Available for Remote & Full-Stack Projects",
  },
];

interface FloatingDockProps {
  menuOpen: boolean;
  onToggleMenu: (open: boolean) => void;
}

export default function FloatingDock({ menuOpen, onToggleMenu }: FloatingDockProps) {
  const [activeId, setActiveId] = useState<string>("home");
  const [hoveredItem, setHoveredItem] = useState<NavItem | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Track active section deterministically across tall sticky stages (420vh binder, 280vh experience, etc.)
  useEffect(() => {
    const syncActiveSection = () => {
      const vh = window.innerHeight;
      if (window.scrollY < vh * 0.6) {
        setActiveId("home");

        return;
      }

      const probeY = vh * 0.42;
      let matched = "home";
      for (const item of NAV_ITEMS) {
        if (item.id === "home") continue;
        const targetId =
          item.id === "contact" ? "contact-stage" : item.id;
        const el = document.getElementById(targetId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (item.id === "contact") {
          // Activate Contact as soon as circular portal begins opening
          if (rect.top <= -vh * 0.08) {
            matched = "contact";
          } else if (rect.top <= probeY) {
            matched = "process";
          }
        } else if (rect.top <= probeY && rect.bottom >= probeY * 0.35) {
          matched = item.id;
        }
      }
      setActiveId(matched);
    };

    window.addEventListener("scroll", syncActiveSection, { passive: true });
    window.addEventListener("resize", syncActiveSection);
    syncActiveSection();

    return () => {
      window.removeEventListener("scroll", syncActiveSection);
      window.removeEventListener("resize", syncActiveSection);
    };
  }, []);

  // Animate sheet entrance & ESC close
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) onToggleMenu(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, onToggleMenu]);

  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      if (!prefersReducedMotion()) {
        const ctx = gsap.context(() => {
          gsap.fromTo(
            sheet,
            { opacity: 0 },
            { opacity: 1, duration: 0.35, ease: "power2.out" }
          );
          gsap.fromTo(
            ".sheet-nav-row",
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.05,
              ease: EASE_EDITORIAL,
              delay: 0.08,
            }
          );
          gsap.fromTo(
            ".sheet-preview-box",
            { scale: 0.94, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.55, ease: EASE_CURTAIN, delay: 0.14 }
          );
        }, sheet);

        return () => {
          document.body.style.overflow = "";
          ctx.revert();
        };
      }
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const currentNav =
    NAV_ITEMS.find((item) => item.id === activeId) ?? NAV_ITEMS[0];
  const previewItem = hoveredItem ?? currentNav;

  const handleNavigate = (id: string) => {
    onToggleMenu(false);
    window.setTimeout(() => {
      scrollToSection(id);
    }, 320);
  };

  return (
    <>
      {/* ── Full-Screen Menu Sheet (sxlvx.de .sxm-sheet) ───────── */}
      {menuOpen && (
        <div
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[850] bg-[#0C0C0B]/95 backdrop-blur-xl text-[#F2F0EC] flex flex-col justify-between px-[var(--page-pad)] pt-24 pb-28 overflow-y-auto"
        >
          {/* Top bar metadata */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 text-[11px] sm:text-xs font-mono-tech uppercase tracking-[0.16em] text-[#F2F0EC]/45">
            <span className="shrink-0">(Menu)</span>
            <span className="truncate text-right">
              <span className="sm:hidden">{personalInfo.name}</span>
              <span className="hidden sm:inline">
                {personalInfo.name} &middot; {personalInfo.location}
              </span>
            </span>
          </div>

          {/* Center Grid: Numbered Nav Left + Preview Card Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto py-8">
            <nav
              className="lg:col-span-6 flex flex-col"
              onMouseLeave={() => setHoveredItem(null)}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = item.id === activeId;
                const isDimmed = hoveredItem && hoveredItem.id !== item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredItem(item)}
                    onFocus={() => setHoveredItem(item)}
                    onClick={() => handleNavigate(item.id)}
                    className={`sheet-nav-row group flex items-baseline gap-4 sm:gap-6 py-2 text-left transition-all duration-300 cursor-pointer ${
                      isDimmed ? "opacity-30" : "opacity-100"
                    }`}
                  >
                    <span className="font-mono-tech text-xs text-[#F2F0EC]/40 w-6">
                      {item.num}
                    </span>
                    <span className="font-display font-bold text-[clamp(2.4rem,5.4vw,4.7rem)] leading-[0.92] tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-3.5 text-[#F2F0EC] group-hover:text-[#AAFF45]">
                      {item.label}
                    </span>
                    {isActive && (
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-[#AAFF45] self-center ml-1"
                        aria-label="Current section"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right 16:10 Live Preview Card */}
            <div className="sheet-preview-box hidden lg:block lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#141413]">
                <img
                  key={previewItem.previewImage}
                  src={previewItem.previewImage}
                  alt={previewItem.previewCaption}
                  className={`w-full h-full transition-all duration-500 ${
                    previewItem.id === "home"
                      ? "object-contain object-bottom bg-[#F5F0E8] pt-6"
                      : "object-cover"
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 pt-20 pb-5 px-5 bg-gradient-to-t from-[#0C0C0B] via-[#0C0C0B]/88 to-transparent flex items-end justify-between">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#AAFF45]">
                      {previewItem.num} &middot; {previewItem.dockLabel}
                    </p>
                    <p className="text-sm text-[#F2F0EC] mt-0.5">
                      {previewItem.previewCaption}
                    </p>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#F2F0EC]/80 bg-[#0C0C0B]/70 border border-white/15 rounded-full px-3 py-1">
                    fahrul.dev
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Quick Action Pills */}
          <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <a
              href={personalInfo.cvUrl}
              download="Fahrul_Maulana_CV.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-mono-tech uppercase tracking-[0.12em] text-[#F2F0EC] hover:border-[#AAFF45] hover:text-[#AAFF45] transition-colors"
            >
              Download CV
              <ArrowUpRight size={13} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-mono-tech text-[#F2F0EC]/80 hover:border-[#AAFF45] hover:text-[#AAFF45] transition-colors"
            >
              {personalInfo.email}
            </a>
            <a
              href={personalInfo.socials[3].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-mono-tech text-[#F2F0EC]/80 hover:border-[#AAFF45] hover:text-[#AAFF45] transition-colors"
            >
              WhatsApp
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      )}

      {/* ── Fixed Floating Bottom Dock (sxlvx.de .sxm-dock) ────── */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-[950] px-3 max-w-[96vw]">
        <div className="flex items-center gap-2 sm:gap-3 rounded-full bg-[#141413]/95 backdrop-blur-xl border border-white/12 p-1.5 pl-2 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
          {/* Home Monogram Circle */}
          <button
            type="button"
            onClick={() => handleNavigate("home")}
            aria-label="Scroll to top"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#20201E] border border-white/10 flex items-center justify-center font-display font-bold text-sm tracking-wider text-[#F2F0EC] hover:bg-[#AAFF45] hover:text-[#0C0C0B] hover:border-[#AAFF45] transition-colors cursor-pointer shrink-0"
          >
            FM
          </button>

          {/* Live Scroll-Synced Section Indicator */}
          <div className="px-2 sm:px-3 min-w-[126px] sm:min-w-[162px]">
            <p className="font-mono-tech text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#F2F0EC]/45 leading-none">
              You are here
            </p>
            <p className="text-xs sm:text-sm font-medium text-[#F2F0EC] mt-1 leading-none truncate">
              {currentNav.dockLabel}
            </p>
          </div>

          {/* Menu / Close Pill Toggle */}
          <button
            type="button"
            onClick={() => onToggleMenu(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`inline-flex items-center gap-2 rounded-full px-4 sm:px-5 h-10 sm:h-11 text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer shrink-0 ${
              menuOpen
                ? "bg-[#AAFF45] text-[#0C0C0B] font-semibold"
                : "bg-[#F2F0EC] text-[#0C0C0B] hover:bg-[#AAFF45]"
            }`}
          >
            {menuOpen ? (
              <>
                <X size={15} />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu size={15} />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
