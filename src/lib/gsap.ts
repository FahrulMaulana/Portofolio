import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, SplitText, ScrollToPlugin, CustomEase);

// Signature easings inspired by editorial Swiss/gallery motion
export const EASE_EDITORIAL = CustomEase.create("editorial", "0.165, 0.84, 0.44, 1");
export const EASE_CURTAIN = CustomEase.create("curtain", "0.76, 0, 0.24, 1");
export const EASE_SNAP = CustomEase.create("snap", "0.25, 1, 0.5, 1");

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToSection(id: string) {
  if (id === "contact") {
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    if (prefersReducedMotion()) {
      window.scrollTo(0, maxY);

      return;
    }

    gsap.to(window, {
      duration: 1.35,
      scrollTo: { y: maxY },
      ease: "power2.inOut",
    });

    return;
  }

  const target = document.getElementById(id);
  if (!target) return;

  if (prefersReducedMotion()) {
    target.scrollIntoView({ behavior: "auto" });

    return;
  }

  const targetTop = target.getBoundingClientRect().top + window.scrollY;
  const distance = Math.abs(targetTop - window.scrollY);
  const duration = Math.min(1.55, Math.max(0.95, distance / 1100));

  gsap.to(window, {
    duration,
    scrollTo: { y: target, offsetY: 0 },
    ease: "power2.inOut",
  });
}

export { gsap, ScrollTrigger, SplitText, ScrollToPlugin, CustomEase };
