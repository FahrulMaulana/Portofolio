import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { experiences } from "@/data/portfolio";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

// Group consecutive entries from the same company
function groupExperiences() {
  const groups: { company: string; logo: string; badge: string; entries: typeof experiences }[] = [];

  for (const exp of experiences) {
    const last = groups[groups.length - 1];

    if (last && last.company === exp.company) {
      last.entries.push(exp);
    } else {
      groups.push({
        company: exp.company,
        logo: exp.logo,
        badge: exp.badge,
        entries: [exp],
      });
    }
  }

  return groups;
}

export default function Experience() {
  const groups = groupExperiences();

  return (
    <section id="experience" className="bg-[#0a0a0a] py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <motion.p {...fadeUp(0)} className="section-label mb-3">
          // Experience
        </motion.p>

        <motion.h2
          {...fadeUp(0.08)}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-16 leading-tight"
        >
          Where I've Worked
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-[#aaff45]/30 hidden sm:block" />

          <div className="space-y-10">
            {groups.map((group, gi) => (
              <motion.div
                key={group.company + gi}
                {...fadeUp(0.1 + gi * 0.1)}
                className="relative"
              >
                {/* Company header row */}
                <div className="flex items-start gap-5 sm:gap-6">
                  {/* Logo circle (sits on the timeline line) */}
                  <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-xl overflow-hidden bg-white border border-white/[0.1] flex items-center justify-center">
                    {group.logo ? (
                      <img
                        src={group.logo}
                        alt={group.company}
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <span className="text-sm font-bold text-[#333]">{group.badge}</span>
                    )}
                  </div>

                  {/* Company name */}
                  <div className="pt-2.5">
                    <h3 className="text-base font-semibold text-white">{group.company}</h3>
                    {group.entries.length > 1 && (
                      <p className="text-xs text-white/30 mt-0.5">
                        {group.entries.length} positions
                      </p>
                    )}
                  </div>
                </div>

                {/* Entries under this company */}
                <div className="sm:pl-[4.25rem] mt-4 space-y-6">
                  {group.entries.map((exp, ei) => (
                    <div
                      key={ei}
                      className="bg-[#111111] border border-white/[0.07] rounded-2xl p-5 hover:border-white/[0.15] transition-colors"
                    >
                      {/* Role + type badge */}
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <div>
                          <p className="text-sm font-semibold text-white">{exp.role}</p>
                          <p className="text-xs text-white/40 mt-0.5">{exp.type}</p>
                        </div>

                        <span className="text-xs font-mono text-[#aaff45]/60 bg-[#aaff45]/[0.06] border border-[#aaff45]/20 rounded-full px-3 py-1 whitespace-nowrap">
                          {exp.period}
                          {exp.duration && (
                            <span className="ml-1 text-white/20">· {exp.duration}</span>
                          )}
                        </span>
                      </div>

                      {/* Location */}
                      <div className="flex items-center gap-1.5 text-xs text-white/30 mb-3">
                        <MapPin size={11} />
                        <span>{exp.location}</span>
                      </div>

                      {/* Description */}
                      {exp.description && (
                        <p className="text-sm text-white/50 leading-relaxed mb-4">
                          {exp.description}
                        </p>
                      )}

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1.5">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-xs text-white/50 border border-white/[0.1] rounded-full px-2.5 py-0.5 hover:border-white/30 hover:text-white/80 transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* LinkedIn CTA */}
        <motion.div {...fadeUp(0.4)} className="mt-14 flex justify-center">
          <a
            href="https://www.linkedin.com/in/fahrul-maulana-3297b616b"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white border border-white/[0.1] hover:border-white/30 rounded-full px-6 py-3 transition-all"
          >
            View full profile on LinkedIn
            <ExternalLink size={13} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
