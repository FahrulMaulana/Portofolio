import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/data/portfolio";
import { ChevronLeft, ChevronRight } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  return (
    <section className="bg-[#0a0a0a] py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* ── Header ───────────────────────────────────── */}
        <motion.p {...fadeUp(0)} className="section-label mb-4">
          // Testimonials
        </motion.p>

        <motion.h2
          {...fadeUp(0.05)}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-16 max-w-xl"
        >
          What Clients Say About Me
        </motion.h2>

        {/* ── Slider ───────────────────────────────────── */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="bg-[#111111] border border-white/[0.06] rounded-2xl p-8 lg:p-12"
            >
              {/* Quote mark */}
              <div className="text-6xl text-white/10 font-serif leading-none mb-6 select-none">
                "
              </div>

              <blockquote className="text-white/80 text-lg lg:text-2xl font-light leading-relaxed mb-10 max-w-3xl">
                {testimonials[active].quote}
              </blockquote>

              <div className="flex items-center gap-4">
                {/* Avatar with initials */}
                <div className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center bg-white/5 text-white font-semibold text-sm shrink-0">
                  {testimonials[active].initials}
                </div>

                <div>
                  <p className="text-white font-semibold text-sm">
                    {testimonials[active].name}
                  </p>
                  <p className="text-[#555] text-xs mt-0.5">
                    {testimonials[active].designation}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center gap-3 mt-6 justify-end">
            {/* Dots */}
            <div className="flex items-center gap-2 mr-4">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`rounded-full transition-all duration-200 ${
                    i === active
                      ? "w-6 h-1.5 bg-white"
                      : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={prev}
              className="w-9 h-9 rounded-full border border-white/10 hover:border-white/30 flex items-center justify-center text-[#888] hover:text-white transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={next}
              className="w-9 h-9 rounded-full border border-white/10 hover:border-white/30 flex items-center justify-center text-[#888] hover:text-white transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
