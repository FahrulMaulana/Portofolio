import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = personalInfo.cvUrl;
    link.download = "Fahrul_Maulana_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#0a0a0a] flex flex-col"
    >
      {/* Subtle grid noise overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(255,255,255,0.04),transparent)] pointer-events-none" />

      {/* Main content */}
      <div className="flex-1 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-20 lg:pt-36 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[calc(100vh-10rem)]">

          {/* ── Left Column ─────────────────────────────── */}
          <div className="order-1">

            {/* Badge tag */}
            <motion.div {...fadeUp(0.1)}>
              <span className="inline-flex items-center gap-2 border border-[#aaff45]/20 bg-[#aaff45]/[0.06] rounded-full px-3 py-1 text-xs text-[#aaff45]/70 mb-6 select-none">
                {personalInfo.tagline}
              </span>
            </motion.div>

            {/* Name – giant uppercase */}
            <motion.h1
              {...fadeUp(0.2)}
              className="text-[clamp(3rem,12vw,7rem)] font-extrabold text-white leading-[0.88] tracking-tight uppercase mb-6 lg:mb-8"
            >
              {personalInfo.firstName}
              <br />
              <span className="text-[#aaff45]">{personalInfo.lastName}</span>
            </motion.h1>

            {/* Mobile-only photo — between name and description */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="lg:hidden mb-8 flex justify-center"
            >
              <div className="relative w-[260px] h-[300px] rounded-xl overflow-hidden">
                <img
                  src={personalInfo.profileImage}
                  alt="Fahrul Maulana"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/10 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a]/30" />
              </div>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              {...fadeUp(0.3)}
              className="text-[#666] text-sm lg:text-lg leading-relaxed max-w-md mb-8 lg:mb-10"
            >
              {personalInfo.bio}
            </motion.p>

            {/* Contact: E / T */}
            <motion.div {...fadeUp(0.4)} className="space-y-2 mb-8 lg:mb-10">
              <div className="flex items-center gap-5">
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em] w-4 shrink-0">
                  E
                </span>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-[#666] hover:text-white transition-colors text-sm"
                >
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-5">
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.3em] w-4 shrink-0">
                  T
                </span>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-[#666] hover:text-white transition-colors text-sm"
                >
                  {personalInfo.phone}
                </a>
              </div>
            </motion.div>

            {/* Social links with "/" prefix */}
            <motion.div
              {...fadeUp(0.5)}
              className="flex flex-wrap gap-4 mb-8 lg:mb-10"
            >
              {personalInfo.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#555] hover:text-white transition-colors text-sm"
                >
                  / {s.label}
                </a>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.button
              {...fadeUp(0.6)}
              onClick={handleDownloadCV}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 bg-[#aaff45] text-[#0a0a0a] font-semibold text-sm px-6 py-3 rounded-full transition-opacity hover:opacity-90"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                />
              </svg>
              Download CV
            </motion.button>
          </div>

          {/* ── Right Column: Profile Photo ───────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex order-1 lg:order-2 justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Photo */}
              <div className="relative w-[280px] h-[380px] sm:w-[320px] sm:h-[440px] lg:w-[480px] lg:h-[620px] rounded-2xl overflow-hidden">
                <img
                  src={personalInfo.profileImage}
                  alt="Fahrul Maulana"
                  className="w-full h-full object-cover object-top"
                />
                {/* Fade bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
                {/* Fade left edge */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 via-transparent to-transparent" />
                {/* Fade right edge */}
                <div className="absolute inset-0 bg-gradient-to-l from-[#0a0a0a]/40 via-transparent to-transparent" />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-4 -left-4 bg-[#111] border border-white/10 rounded-xl px-4 py-3 flex items-center gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-[#aaff45] animate-pulse" />
                <span className="text-white text-sm font-medium">
                  Available for work
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────── */}
      <div className="pb-10 flex justify-center">
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-[#444]"
        >
          <span className="text-[10px] tracking-[0.35em] uppercase">Scroll</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 3v10M3 8l5 5 5-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
