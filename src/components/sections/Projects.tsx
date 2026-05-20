import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0a0a0a] py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* ── Header: 2-column ─────────────────────────── */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-6">
          <motion.p {...fadeUp(0)} className="section-label pt-1">
            // Explore Work
          </motion.p>

          <motion.h2
            {...fadeUp(0.05)}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight sm:text-right max-w-md"
          >
            A Showcase of My<br />Latest Projects
          </motion.h2>
        </div>

        {/* ── Divider: </ ── • ── > ────────────────────── */}
        <motion.div
          {...fadeUp(0.1)}
          className="flex items-center gap-3 mb-14"
        >
          <span className="text-[#aaff45]/50 font-mono text-sm font-bold">&lt;/</span>
          <div className="flex-1 h-px bg-white/[0.08]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#aaff45] shadow-[0_0_8px_rgba(170,255,69,0.6)]" />
          <div className="flex-1 h-px bg-white/[0.08]" />
          <span className="text-[#aaff45]/50 font-mono text-sm font-bold">&gt;</span>
        </motion.div>

        {/* ── Project Grid ─────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-14">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              {...fadeUp(0.1 + i * 0.07)}
              className="group"
            >
              {/* Thumbnail */}
              <div className="relative rounded-xl overflow-hidden mb-5 aspect-[16/10] bg-[#111111]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                  <a
                    href={project.link}
                    className="flex items-center gap-2 bg-white text-[#0a0a0a] text-xs font-semibold px-5 py-2.5 rounded-full"
                  >
                    View Project <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-white font-semibold text-xl mb-2">
                {project.title}
              </h3>
              <p className="text-[#666] text-sm leading-relaxed mb-4 line-clamp-2">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[#666] text-xs border border-white/[0.1] px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── View More ────────────────────────────────── */}
        <motion.div {...fadeUp(0.4)} className="text-center mt-16">
          <button className="inline-flex items-center gap-2 border border-white/20 hover:border-[#aaff45]/40 text-white hover:text-[#aaff45] text-sm px-7 py-3 rounded-full transition-all duration-200 hover:bg-[#aaff45]/5">
            View More Projects
            <ArrowUpRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
