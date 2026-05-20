import { motion } from "framer-motion";
import { personalInfo, skills } from "@/data/portfolio";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const skillCategories = [
  { title: "Frontend",                items: skills.frontend },
  { title: "Server-side development", items: skills.backend },
  { title: "Tools",                   items: skills.tools },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-[#0a0a0a] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* ── Top divider with green dot ───────────────── */}
        <motion.div
          {...fadeUp(0)}
          className="flex items-center gap-3 mb-12"
        >
          <div className="flex-1 h-px bg-white/[0.08]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#aaff45] shadow-[0_0_8px_rgba(170,255,69,0.6)]" />
          <div className="flex-1 h-px bg-white/[0.08]" />
        </motion.div>

        {/* ── Section label ────────────────────────────── */}
        <motion.p {...fadeUp(0.05)} className="section-label mb-10">
          // Skills
        </motion.p>

        {/* ── Two-column layout ────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-20">

          {/* Left: Skill table */}
          <div>
            {skillCategories.map((cat, ci) => (
              <motion.div
                key={cat.title}
                {...fadeUp(0.1 + ci * 0.08)}
                className="border-b border-white/[0.08] py-5 first:pt-0"
              >
                {/* Row: title + </> */}
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-white font-semibold text-base">
                    {cat.title}
                  </h3>
                  <span className="text-white/20 font-mono text-xs">&lt;/&gt;</span>
                </div>
                {/* Items inline */}
                <p className="text-[#666] text-sm">
                  {cat.items.join("\u00a0\u00a0")}
                </p>
              </motion.div>
            ))}
            {/* Final bottom border */}
            <div className="border-b border-white/[0.08]" />
          </div>

          {/* Right: Bio + Resume */}
          <div>
            <motion.p
              {...fadeUp(0.15)}
              className="text-[#888] leading-relaxed text-base lg:text-lg mb-8"
            >
              I thrive on solving real-world problems, turning ideas into clean,
              maintainable code, and learning through experimentation. You'll find
              me building side projects, diving into new tech stacks, or simply
              exploring what's next in the world of web development.
            </motion.p>

            {/* Resume button — green filled pill */}
            <motion.a
              {...fadeUp(0.2)}
              href={personalInfo.cvUrl}
              download="Fahrul_Maulana_CV.pdf"
              className="inline-flex items-center gap-2 bg-[#aaff45] text-[#0a0a0a] font-semibold text-sm px-7 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              My Resume
            </motion.a>
          </div>
        </div>

        {/* ── Stats — full width, 3 columns ────────────── */}
        <motion.div
          {...fadeUp(0.3)}
          className="grid grid-cols-3 gap-8"
        >
          {personalInfo.stats.map((stat) => (
            <div key={stat.label} className="pb-8 border-b border-white/[0.08]">
              <p className="text-5xl sm:text-6xl font-bold text-white mb-3 leading-none">
                {stat.value}
              </p>
              <p className="text-[#aaff45] text-sm font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
