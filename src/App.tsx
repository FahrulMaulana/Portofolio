import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import Preloader from "@/components/sections/Preloader";
import TopMetaBar from "@/components/sections/TopMetaBar";
import IntroDiveTransition from "@/components/sections/IntroDiveTransition";
import Hero, { type HeroMode } from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Capabilities from "@/components/sections/Capabilities";
import Experience from "@/components/sections/Experience";
import Process from "@/components/sections/Process";
import Footer from "@/components/sections/Footer";
import FloatingDock from "@/components/sections/FloatingDock";
import { EASE_CURTAIN, gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroMode, setHeroMode] = useState<HeroMode>("fine");
  const stageRef = useRef<HTMLDivElement>(null);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  // Refresh ScrollTrigger once web fonts finish loading
  useEffect(() => {
    let active = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }

    return () => {
      active = false;
    };
  }, []);

  // Animate main page card scale when Menu Sheet opens/closes (sxlvx.de .sxm-card)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;

    if (menuOpen) {
      gsap.to(stage, {
        scale: 0.93,
        y: 18,
        borderRadius: 28,
        duration: 0.55,
        ease: EASE_CURTAIN,
        overwrite: "auto",
      });
    } else {
      gsap.to(stage, {
        scale: 1,
        y: 0,
        borderRadius: 0,
        duration: 0.5,
        ease: EASE_CURTAIN,
        overwrite: "auto",
        onComplete: () => {
          gsap.set(stage, { clearProps: "transform,borderRadius" });
          ScrollTrigger.refresh();
        },
      });
    }
  }, [menuOpen]);

  return (
    <div className="portfolio-shell">
      <Preloader onComplete={handlePreloaderComplete} />
      <TopMetaBar />

      <div ref={stageRef} className="portfolio-stage">
        <main>
          <IntroDiveTransition
            heroMode={heroMode}
            ready={heroReady}
            menuOpen={menuOpen}
          >
            <Hero
              ready={heroReady}
              mode={heroMode}
              onModeChange={setHeroMode}
            />
          </IntroDiveTransition>
          <Projects />
          <Capabilities />
          <Experience />
          <Process />
        </main>
        <Footer />
      </div>

      <FloatingDock menuOpen={menuOpen} onToggleMenu={setMenuOpen} />
    </div>
  );
}

export default App;
