import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReduced } from "../../lib/useCan3D.js";

gsap.registerPlugin(ScrollTrigger);

// GSAP ScrollTrigger 3D split-text animation (inspired by scroll-text-animations.webflow.io):
// - mode="chars": staggered letter flip-up (y: 60%, rotationX: -90, opacity: 0)
// - mode="words": staggered word flip-up (y: 80%, rotationX: -85, opacity: 0)
// - mode="lines": masked line flip-up (y: 120%, rotationX: -85, opacity: 0)
export default function SplitReveal({
  as: Tag = "p",
  text,
  mode = "words",
  className = "",
  triggerOnScroll = true,
  ready = true,
  delay = 0,
}) {
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReduced()) return;
    if (!triggerOnScroll && !ready) return;

    const ctx = gsap.context(() => {
      const selector =
        mode === "chars" ? ".split-char" : mode === "lines" ? ".split-line" : ".split-word";
      const targets = el.querySelectorAll(selector);
      if (!targets.length) return;

      const config =
        mode === "chars"
          ? { y: "60%", rotationX: -90, duration: 0.5, staggerAmount: 0.55, ease: "power1.inOut" }
          : mode === "lines"
            ? { y: "130%", rotationX: -85, duration: 0.6, staggerAmount: 0.35, ease: "power2.out" }
            : { y: "80%", rotationX: -85, duration: 0.42, staggerAmount: 0.72, ease: "power1.inOut" };

      const fromVars = {
        y: config.y,
        rotationX: config.rotationX,
        opacity: 0,
        transformOrigin: "50% 100%",
        duration: config.duration,
        ease: config.ease,
        delay: triggerOnScroll ? 0 : delay,
        stagger: {
          amount: config.staggerAmount,
          from: 0,
        },
        clearProps: "transform",
      };

      if (triggerOnScroll) {
        gsap.from(targets, {
          ...fromVars,
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            end: "bottom 15%",
            toggleActions: "restart none none reverse",
          },
        });
      } else {
        gsap.from(targets, fromVars);
      }
    }, el);

    return () => ctx.revert();
  }, [mode, triggerOnScroll, ready, delay, text]);

  const words = text.split(" ");

  return (
    <Tag ref={rootRef} className={`split-text-wrap ${className}`} aria-label={text}>
      {mode === "lines" ? (
        text.split("\n").map((line, idx) => (
          <span key={idx} className="split-mask block overflow-hidden">
            <span className="split-line inline-block" aria-hidden="true">
              {line}
            </span>
          </span>
        ))
      ) : mode === "chars" ? (
        words.map((word, wi) => (
          <span
            key={wi}
            className="inline-block whitespace-nowrap"
            aria-hidden="true"
          >
            {Array.from(word).map((ch, ci) => (
              <span key={ci} className="split-char inline-block">
                {ch}
              </span>
            ))}
            {wi < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))
      ) : (
        words.map((word, wi) => (
          <span
            key={wi}
            className="split-mask inline-block overflow-hidden align-bottom"
            aria-hidden="true"
          >
            <span className="split-word inline-block">
              {word}
              {wi < words.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        ))
      )}
    </Tag>
  );
}
