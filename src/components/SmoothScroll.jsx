import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lenisRef } from "../lib/scrollLock.js";
gsap.registerPlugin(ScrollTrigger);
// Lenis ← GSAP ticker; ScrollTrigger ← Lenis. Also keeps trigger positions fresh on resize / tab return / font load.
export default function SmoothScroll() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    let l = null, tick = null;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      l = lenisRef.current = new Lenis({ lerp: 0.09, anchors: true });
      l.scrollTo(0, { immediate: true });
      l.on("scroll", ScrollTrigger.update);
      tick = (t) => l.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    }
    const refresh = () => { l?.resize(); ScrollTrigger.refresh(); };
    let timer;
    const onResize = () => { clearTimeout(timer); timer = setTimeout(refresh, 200); };
    const onVis = () => document.visibilityState === "visible" && refresh();
    window.addEventListener("resize", onResize); window.addEventListener("load", refresh);
    document.addEventListener("visibilitychange", onVis);
    document.fonts?.ready.then(refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize); window.removeEventListener("load", refresh);
      document.removeEventListener("visibilitychange", onVis);
      if (tick) gsap.ticker.remove(tick);
      l?.destroy(); lenisRef.current = null;
    };
  }, []);
  return null;
}
