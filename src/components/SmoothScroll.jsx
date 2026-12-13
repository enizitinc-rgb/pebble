import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lenisRef } from "../lib/scrollLock.js";

gsap.registerPlugin(ScrollTrigger);

// Smooth inertial scrolling via Lenis, synced frame-for-frame with GSAP ScrollTrigger.
export default function SmoothScroll() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis = null;
    let tick = null;

    if (!reduced) {
      lenis = new Lenis({
        lerp: 0.085,
        duration: 1.25,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5,
        autoRaf: false,
        anchors: { offset: -72 },
      });

      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const refresh = () => {
      lenis?.resize();
      ScrollTrigger.refresh();
    };

    let timer;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(refresh, 180);
    };
    const onVis = () => document.visibilityState === "visible" && refresh();

    window.addEventListener("resize", onResize);
    window.addEventListener("load", refresh);
    document.addEventListener("visibilitychange", onVis);
    document.fonts?.ready.then(refresh);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", refresh);
      document.removeEventListener("visibilitychange", onVis);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef.current = null;
      document.documentElement.style.overflow = "";
    };
  }, []);

  return null;
}
