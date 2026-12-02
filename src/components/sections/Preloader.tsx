import { useEffect, useRef, useState } from "react";
import { personalInfo } from "@/data/portfolio";
import { EASE_CURTAIN, EASE_EDITORIAL, gsap, prefersReducedMotion } from "@/lib/gsap";

interface PreloaderProps {
  onComplete: () => void;
}

const SLICES = [
  { top: 0, bottom: 82, startX: -22 },
  { top: 18, bottom: 63, startX: 19 },
  { top: 37, bottom: 47, startX: -15 },
  { top: 53, bottom: 35, startX: 24 },
  { top: 65, bottom: 18, startX: -18 },
  { top: 82, bottom: 0, startX: 14 },
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(true);
      onComplete();

      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const counter = { value: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          setDone(true);
          onComplete();
        },
      });

      // Set initial sliced fragment offsets
      SLICES.forEach((slice, idx) => {
        gsap.set(`.preloader-slice-${idx}`, {
          xPercent: slice.startX,
          opacity: 0.28,
          filter: "grayscale(100%) contrast(1.15)",
        });
      });

      // Reveal masked headline lines
      tl.from(".preloader-line", {
        yPercent: 115,
        duration: 0.72,
        stagger: 0.08,
        ease: EASE_EDITORIAL,
      });

      // Animate progress 0 -> 100 while slices converge cleanly
      tl.to(
        counter,
        {
          value: 100,
          duration: 1.45,
          ease: "power2.inOut",
          onUpdate: () => {
            const v = Math.round(counter.value);
            if (percentRef.current) {
              percentRef.current.textContent = `${String(v).padStart(2, "0")}%`;
            }
          },
        },
        0.15
      );

      tl.to(
        barRef.current,
        {
          scaleX: 1,
          duration: 1.45,
          ease: "power2.inOut",
        },
        0.15
      );

      SLICES.forEach((_, idx) => {
        tl.to(
          `.preloader-slice-${idx}`,
          {
            xPercent: 0,
            opacity: 0.92,
            filter: "grayscale(20%) contrast(1.04)",
            duration: 1.2,
            ease: EASE_EDITORIAL,
          },
          0.22 + idx * 0.06
        );
      });

      // Exit: headline rises out, then curtain lifts
      tl.to(
        ".preloader-line, .preloader-meta",
        {
          yPercent: -115,
          opacity: 0,
          duration: 0.45,
          stagger: 0.04,
          ease: "power3.in",
        },
        "+=0.12"
      );

      tl.to(
        ".preloader-artwork",
        {
          scale: 1.06,
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        },
        "<"
      );

      tl.to(
        rootRef.current,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.85,
          ease: EASE_CURTAIN,
        },
        "-=0.2"
      );
    }, rootRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-[#141413] text-[#FEFFF8] select-none overflow-hidden"
      aria-label="Loading portfolio"
    >
      {/* Subtle architectural corner markers */}
      <div className="preloader-meta absolute top-6 left-6 sm:top-8 sm:left-10 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F2F0EC]/45">
        {personalInfo.name}
      </div>
      <div className="preloader-meta absolute top-6 right-6 sm:top-8 sm:right-10 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#AAFF45]">
        FOLIO VOL. 02
      </div>

      {/* Centered Sliced Portrait Artwork (douglus.co inspired) */}
      <div className="preloader-artwork relative w-[240px] h-[340px] sm:w-[300px] sm:h-[420px] flex items-end justify-center">
        {SLICES.map((slice, idx) => (
          <div
            key={idx}
            className={`preloader-slice-${idx} absolute inset-0`}
            style={{
              clipPath: `inset(${slice.top}% 0% ${slice.bottom}% 0%)`,
            }}
          >
            <img
              src={personalInfo.profileImage}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-contain object-bottom"
            />
          </div>
        ))}
        {/* Soft vignette to blend lower edge */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141413] to-transparent" />
      </div>

      {/* Centered Masked Headline Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 pointer-events-none text-center">
        <div className="overflow-hidden">
          <p className="preloader-line text-[clamp(1.65rem,4vw,3.25rem)] font-light tracking-[-0.03em] leading-[1.08] text-[#FEFFF8] drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]">
            <span className="font-editorial italic text-[1.12em]">H</span>ello.{" "}
            <span className="font-editorial italic text-[1.12em]">W</span>elcome to my
          </p>
        </div>
        <div className="overflow-hidden">
          <p className="preloader-line text-[clamp(1.65rem,4vw,3.25rem)] font-medium tracking-[-0.03em] leading-[1.08] text-[#AAFF45] drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]">
            <span className="font-editorial italic text-[1.12em] text-[#FEFFF8]">P</span>
            ortfolio
          </p>
        </div>
      </div>

      {/* Progress Bar & Percentage */}
      <div className="preloader-meta absolute bottom-10 left-1/2 -translate-x-1/2 w-[min(340px,80vw)] flex flex-col gap-2.5">
        <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#F2F0EC]/65">
          <span>Initializing Stage</span>
          <span ref={percentRef} className="text-[#AAFF45]">
            00%
          </span>
        </div>
        <div className="h-[1.5px] w-full bg-white/15 overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full bg-[#AAFF45] origin-left scale-x-0"
          />
        </div>
      </div>
    </div>
  );
}
