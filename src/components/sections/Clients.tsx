import { motion } from "framer-motion";
import { clients } from "@/data/portfolio";

// Duplicate for seamless loop
const ITEMS = [...clients, ...clients, ...clients];

export default function Clients() {
  return (
    <section className="bg-[#111111] py-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-label mb-4"
        >
          // My Client
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-3xl sm:text-4xl font-bold text-white max-w-md"
        >
          Worked With Amazing Clients
        </motion.h2>
      </div>

      {/* ── Logo Marquee ─────────────────────────────── */}
      <div className="overflow-hidden border-t border-b border-white/[0.06] py-8">
        <div className="marquee-track">
          {ITEMS.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="inline-flex items-center gap-4 px-10 shrink-0"
            >
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={client.name}
                  className="h-8 w-auto object-contain grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                />
              ) : (
                <span className="text-white/30 text-sm font-medium uppercase tracking-[0.1em] hover:text-white/70 transition-colors duration-200 whitespace-nowrap">
                  {client.name}
                </span>
              )}
              <span className="text-white/10 text-lg select-none">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
