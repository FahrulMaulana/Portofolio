import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const steps = [
  {
    number: "01",
    title: "Plan & Architect",
    description:
      "Before writing a single line of code, I dive deep into understanding the project goals, user needs, and technical constraints. This phase defines the roadmap.",
  },
  {
    number: "02",
    title: "Build & Develop",
    description:
      "Build pixel-perfect user interfaces and robust backend systems in parallel. I ensure that every component — UI or API — is maintainable, tested, and performant.",
  },
  {
    number: "03",
    title: "Launch & Support",
    description:
      "I also provide post-launch monitoring, performance optimization, and ongoing iteration support to keep your product growing and delivering real value.",
  },
];

export default function Process() {
  return (
    <section className="bg-[#0a0a0a] py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* ── Header ───────────────────────────────────── */}
        <motion.p {...fadeUp(0)} className="section-label mb-4">
          // Process
        </motion.p>

        <motion.h2
          {...fadeUp(0.05)}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-16 max-w-xl"
        >
          My Development Work Process
        </motion.h2>

        {/* ── Steps ────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.06] rounded-2xl overflow-hidden">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              {...fadeUp(0.1 + i * 0.1)}
              className="bg-[#0a0a0a] p-8 lg:p-10 hover:bg-[#111111] transition-colors duration-300 group"
            >
              {/* Number */}
              <p className="text-5xl lg:text-6xl font-extrabold text-[#aaff45]/30  group-hover:text-[#aaff45]/50 transition-colors duration-300 mb-6 leading-none">
                {step.number}
              </p>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-4">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-[#555] text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
