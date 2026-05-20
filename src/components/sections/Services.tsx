import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { services } from "@/data/portfolio";
import { Plus, Minus } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Services() {
  const [open, setOpen] = useState<string | null>("01");

  const toggle = (id: string) => setOpen(open === id ? null : id);

  return (
    <section id="services" className="bg-[#0a0a0a] py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* ── Header ───────────────────────────────────── */}
        <motion.p {...fadeUp(0)} className="section-label mb-4">
          // Service
        </motion.p>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <motion.h2
            {...fadeUp(0.05)}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-xl"
          >
            End-to-End Web Development Services
          </motion.h2>
        </div>

        {/* ── Accordion ────────────────────────────────── */}
        <div className="space-y-px">
          {services.map((service, i) => {
            const isOpen = open === service.id;

            return (
              <motion.div
                key={service.id}
                {...fadeUp(0.1 + i * 0.07)}
                className="border-b border-white/[0.08] last:border-0"
              >
                <button
                  onClick={() => toggle(service.id)}
                  className="w-full flex items-center justify-between gap-6 py-7 text-left group"
                >
                  <div className="flex items-center gap-6 min-w-0">
                    <span className="text-[#333] text-sm font-mono shrink-0">
                      ({service.id})
                    </span>
                    <span className={`text-xl sm:text-2xl font-semibold transition-colors duration-200 ${isOpen ? "text-white" : "text-white/70 group-hover:text-white"}`}>
                      {service.title}
                    </span>
                  </div>
                  <div className={`shrink-0 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center transition-all duration-200 ${isOpen ? "bg-white border-white" : "group-hover:border-white/30"}`}>
                    {isOpen
                      ? <Minus size={14} className="text-[#0a0a0a]" />
                      : <Plus size={14} className="text-[#888]" />
                    }
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-16 flex flex-col sm:flex-row sm:items-end gap-6">
                        <p className="text-[#666] leading-relaxed max-w-xl text-sm sm:text-base">
                          {service.description}
                        </p>
                        <a
                          href="#contact"
                          onClick={(e) => {
                            e.preventDefault();
                            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="shrink-0 inline-flex items-center gap-2 border border-white/20 hover:border-white/50 text-white text-sm px-5 py-2.5 rounded-full transition-all hover:bg-white/5 whitespace-nowrap"
                        >
                          Hire Me
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
