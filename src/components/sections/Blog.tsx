import { motion } from "framer-motion";
import { blogs } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Blog() {
  return (
    <section id="blogs" className="bg-[#0a0a0a] py-24 lg:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* ── Header ───────────────────────────────────── */}
        <motion.p {...fadeUp(0)} className="section-label mb-4">
          // Blogs
        </motion.p>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <motion.h2
            {...fadeUp(0.05)}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-md"
          >
            Developer Insights & Ideas
          </motion.h2>
        </div>

        {/* ── Cards ────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {blogs.map((post, i) => (
            <motion.article
              key={post.id}
              {...fadeUp(0.1 + i * 0.08)}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="group bg-[#111111] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 cursor-pointer"
            >
              {/* Thumbnail gradient */}
              <div className={`h-44 bg-gradient-to-br ${post.gradient} flex items-end p-5`}>
                <span className="border border-white/20 text-white/60 text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 rounded-full">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-[#444] text-xs mb-3">{post.date}</p>

                <h3 className="text-white font-semibold text-base leading-snug mb-3 group-hover:text-white/90 transition-colors">
                  {post.title}
                </h3>

                <p className="text-[#555] text-sm leading-relaxed mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <span className="inline-flex items-center gap-1.5 text-white/50 text-xs group-hover:text-white transition-colors duration-200">
                  Read more <ArrowUpRight size={12} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* ── View More ────────────────────────────────── */}
        <motion.div {...fadeUp(0.4)} className="text-center mt-12">
          <button className="inline-flex items-center gap-2 border border-white/20 hover:border-white/50 text-white text-sm px-7 py-3 rounded-full transition-all duration-200 hover:bg-white/5">
            View More Blogs
            <ArrowUpRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
