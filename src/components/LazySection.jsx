import { Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EASE } from "../lib/motion.js";

const TONE_BG = {
  pearl: "bg-pearl",
  linen: "bg-linen",
  mint: "bg-mint",
  sand: "bg-sand",
};

function SectionSkeleton({ minHeight, tone }) {
  return (
    <div
      style={{ minHeight }}
      className={`w-full ${TONE_BG[tone] || "bg-pearl"} px-6 py-16 sm:px-8`}
      aria-busy="true"
    >
      <div className="mx-auto max-w-[1380px] space-y-6 opacity-45">
        <div className="h-3 w-36 rounded bg-ink/10" />
        <div className="h-9 w-72 max-w-full rounded-lg bg-ink/10" />
        <div className="grid gap-6 pt-4 sm:grid-cols-3">
          <div className="h-56 rounded-2xl bg-ink/5" />
          <div className="h-56 rounded-2xl bg-ink/5" />
          <div className="hidden h-56 rounded-2xl bg-ink/5 sm:block" />
        </div>
      </div>
    </div>
  );
}

// Prefetches below-the-fold lazy chunks ahead of the viewport and reveals them with a smooth glide.
export default function LazySection({
  id,
  children,
  minHeight = "480px",
  rootMargin = "650px 0px",
  tone = "pearl",
}) {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || mounted) return;
    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted, rootMargin]);

  useEffect(() => {
    if (!mounted) return;
    const t = setTimeout(() => ScrollTrigger.refresh(), 180);
    return () => clearTimeout(t);
  }, [mounted]);

  const fallback = <SectionSkeleton minHeight={minHeight} tone={tone} />;

  return (
    <div ref={ref} id={mounted ? undefined : id}>
      {mounted ? (
        <Suspense fallback={fallback}>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.992 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            {children}
          </motion.div>
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
}
