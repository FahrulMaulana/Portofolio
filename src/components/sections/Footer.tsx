import { personalInfo } from "@/data/portfolio";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

const navLinks = [
  { label: "Home",    id: "home" },
  { label: "About",   id: "skills" },
  { label: "Works",   id: "projects" },
  { label: "Blogs",   id: "blog" },
  { label: "Contact", id: "contact" },
];

const portfolioLinks = [
  { label: "Github",   href: "https://github.com/FahrulMaulana" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fahrul-maulana-3297b616b" },
  { label: "Codepen",  href: "#" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/fhlmln_828" },
  { label: "LinkedIn",  href: "https://www.linkedin.com/in/fahrul-maulana-3297b616b" },
  { label: 'Twitter "X"', href: "#" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#0d0d0d]">

      {/* ── Divider tag line: </ ────────────────── > */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 py-6 border-t border-white/[0.08]">
          <span className="text-[#aaff45]/60 font-mono text-sm font-bold tracking-wider">&lt;/</span>
          <div className="flex-1 h-px bg-white/[0.08]" />
          <span className="text-[#aaff45]/60 font-mono text-sm font-bold tracking-wider">&gt;</span>
        </div>
      </div>

      {/* ── Three-column link grid ───────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">

        {/* Quick Links */}
        <div>
          <p className="text-xs font-semibold text-[#aaff45] tracking-[0.18em] uppercase mb-6">
            Quick links
          </p>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className="text-sm text-white/50 hover:text-white tracking-widest uppercase transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Portfolio */}
        <div>
          <p className="text-xs font-semibold text-[#aaff45] tracking-[0.18em] uppercase mb-6">
            Protfolio
          </p>
          <ul className="space-y-3">
            {portfolioLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/50 hover:text-white tracking-widest uppercase transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Link */}
        <div>
          <p className="text-xs font-semibold text-[#aaff45] tracking-[0.18em] uppercase mb-6">
            Social Link
          </p>
          <ul className="space-y-3">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/50 hover:text-white tracking-widest uppercase transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Email + Phone ────────────────────────── */}
      {/* <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-10">
        <a
          href={`mailto:${personalInfo.email}`}
          className="block text-lg sm:text-xl lg:text-2xl font-semibold text-white hover:text-white/70 transition-colors mb-1"
        >
          {personalInfo.email}
        </a>
        <a
          href={`tel:${personalInfo.phone.replace(/[^+\d]/g, "")}`}
          className="block text-base text-white/40 hover:text-white/70 transition-colors"
        >
          {personalInfo.phone}
        </a>
      </div> */}

      {/* ── Closing divider tag: </ ─────────────── > */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center gap-3 py-5 border-t border-white/[0.08]">
          <span className="text-[#aaff45]/40 font-mono text-xs font-bold tracking-wider">&lt;/</span>
          <div className="flex-1 h-px bg-white/[0.05]" />
          <span className="text-white/20 text-xs">
            &copy; {year} {personalInfo.name}
          </span>
          <div className="flex-1 h-px bg-white/[0.05]" />
          <span className="text-[#aaff45]/40 font-mono text-xs font-bold tracking-wider">&gt;</span>
        </div>
      </div>

    </footer>
  );
}
