import { motion } from "framer-motion";

export default function CTA() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="bg-[#0d0d0d] py-24 lg:py-36 overflow-hidden relative">
      {/* Green radial glow from center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_80%,rgba(170,255,69,0.12),transparent)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Line 1 */}
          <p className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-extrabold text-white uppercase tracking-tight leading-tight">
            Ready to take your
          </p>

          {/* Line 2: text + circular button inline */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 my-2">
            <p className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-extrabold text-white uppercase tracking-tight leading-tight">
              Idea to
            </p>

            {/* Circular CTA button */}
            {/* <motion.button
              onClick={scrollToContact}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
              className="w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-full bg-[#aaff45] text-[#0a0a0a] font-semibold text-sm sm:text-base flex-shrink-0 flex items-center justify-center shadow-[0_0_40px_rgba(170,255,69,0.3)] hover:shadow-[0_0_60px_rgba(170,255,69,0.45)] transition-shadow"
            >
              Start Project
            </motion.button> */}
          </div>

          {/* Line 3 */}
          <p className="text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-extrabold text-white uppercase tracking-tight leading-tight">
            The Next Level?
          </p>
        </motion.div>
      </div>
    </section>
  );
}
