import { personalInfo } from "@/data/portfolio";

const COUNT = 8;

export default function Marquee() {
  return (
    <div className="bg-[#111111] border-y border-white/[0.06] py-5 overflow-hidden select-none">
      <div className="marquee-track">
        {Array(COUNT * 2).fill(null).map((_, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1 text-base sm:text-2xl lg:text-3xl font-bold text-white/80 uppercase tracking-tight whitespace-nowrap px-4 sm:px-6"
          >
            <span className="text-[#aaff45]/60 mr-1">—</span>
            {personalInfo.name}
          </span>
        ))}
      </div>
    </div>
  );
}
