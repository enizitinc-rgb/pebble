import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowLeft, ArrowRight, BookOpenText } from "@phosphor-icons/react";
import Hero3DCanvas from "./Hero3DCanvas.jsx";
import CornerReader from "./CornerReader.jsx";
import { HERO_STORY } from "../data/heroStory.js";
import { heroStore } from "../lib/heroStore.js";
import { EASE } from "../lib/motion.js";

const AUTO_ADVANCE_MS = 2500;

export default function Hero({ ready, onSceneReady }) {
  const sectionRef = useRef(null);
  const [chapter, setChapter] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const reduced = useReducedMotion();

  const goToChapter = useCallback((idx) => {
    const clamped = Math.max(0, Math.min(HERO_STORY.length - 1, idx));
    const target = HERO_STORY[clamped];
    if (!target) return;
    heroStore.p = target.at;
    heroStore.chapter = clamped;
    setChapter(clamped);
  }, []);

  const advanceStory = useCallback(() => {
    setChapter((prev) => {
      const next = prev < HERO_STORY.length - 1 ? prev + 1 : 0;
      const target = HERO_STORY[next];
      if (target) {
        heroStore.p = target.at;
        heroStore.chapter = next;
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-turn through the 3D book spreads every 2.5 seconds while visible & not hovered
  useEffect(() => {
    if (!ready || reduced || paused || !inView) return;
    const id = setInterval(advanceStory, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [ready, reduced, paused, inView, chapter, advanceStory]);

  useEffect(() => {
    heroStore.p = 0;
    heroStore.chapter = 0;
    return () => {
      heroStore.p = 0;
      heroStore.chapter = 0;
    };
  }, []);

  useEffect(() => {
    const onAdvance = () => advanceStory();
    window.addEventListener("pebble:advance-story", onAdvance);
    return () => window.removeEventListener("pebble:advance-story", onAdvance);
  }, [advanceStory]);

  const current = HERO_STORY[chapter] || HERO_STORY[0];

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex flex-1 items-center overflow-hidden bg-transparent"
      aria-label="Pebble’s First Rain interactive story"
    >
      {/* Soft ambient storybook washes that blend seamlessly below the top banner */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-sb-drift absolute -left-24 -top-20 h-[360px] w-[360px] rounded-full opacity-45 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--c-linen) / 0.9) 0%, rgb(var(--c-linen) / 0) 70%)",
          }}
        />
        <div
          className="animate-sb-drift-reverse absolute -right-20 top-8 h-[400px] w-[400px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--c-sand) / 0.8) 0%, rgb(var(--c-sand) / 0) 70%)",
          }}
        />
        <div
          className="animate-sb-drift absolute bottom-[-110px] left-[32%] h-[320px] w-[320px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgb(var(--c-mint) / 0.85) 0%, rgb(var(--c-mint) / 0) 70%)",
          }}
        />

        {/* Delicate twinkling stars */}
        <span
          className="animate-sb-twinkle absolute left-[46%] top-[16%] h-2 w-2 rounded-full bg-mango/60"
        />
        <span
          className="animate-sb-twinkle absolute right-[24%] top-[22%] h-1.5 w-1.5 rounded-full bg-coral/50"
          style={{ animationDelay: "-1.8s" }}
        />
        <span
          className="animate-sb-twinkle absolute left-[20%] bottom-[16%] h-2 w-2 rounded-full bg-teal/45"
          style={{ animationDelay: "-3.1s" }}
        />
        <svg
          viewBox="0 0 24 24"
          className="animate-sb-float absolute right-[38%] bottom-[14%] h-4 w-4 text-mango/55"
          fill="currentColor"
        >
          <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto -mt-2 grid w-full max-w-[1380px] items-center gap-7 px-5 pb-7 pt-2 sm:-mt-3 sm:px-8 sm:pb-9 sm:pt-3 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-10 lg:pb-10 lg:pt-3">
        {/* Left column: Hero intro & click-driven story companion */}
        <motion.div
          className="max-w-xl"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="flex items-center justify-between gap-4 font-mono text-xs text-muted">
            <p className="flex items-center gap-3">
              <span>{chapter === 0 ? "Pebble Tree Press" : "Pebble’s First Rain"}</span>
              <span className="h-px w-6 bg-ink/20" aria-hidden="true" />
              <span className="tabular-nums">{chapter === 0 ? "Ages 2–7+" : current.index}</span>
            </p>
            {chapter > 0 && (
              <a
                href="#shelf"
                className="text-muted transition-colors duration-150 hover:text-espresso"
              >
                Skip to books
              </a>
            )}
          </div>

          {/* Thin hairline chapter progress track */}
          <div className="mt-3 h-px w-full overflow-hidden bg-ink/10" aria-hidden="true">
            <div
              className="h-full w-full origin-left bg-canopy transition-transform duration-500 ease-out"
              style={{ transform: `scaleX(${current.at})` }}
            />
          </div>

          <div className="min-h-[195px] sm:min-h-[215px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE }}
              >
                {chapter === 0 ? (
                  <h1 className="mt-4 font-display text-4xl font-normal leading-[1.06] tracking-[-0.025em] text-espresso sm:text-5xl lg:text-[3.5rem]">
                    {current.title}
                  </h1>
                ) : (
                  <h2 className="mt-4 font-display text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-espresso sm:text-4xl lg:text-[2.75rem]">
                    {current.title}
                  </h2>
                )}

                <p className="mt-4 max-w-md text-base leading-7 text-soft sm:text-lg">
                  {current.body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {chapter === 0 ? (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#shelf"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-canopy px-5 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-canopy-hover active:scale-[0.98]"
              >
                <span>Explore books</span>
                <ArrowRight size={16} weight="regular" />
              </a>
              <a
                href="#publish"
                className="inline-flex h-12 items-center rounded-lg border border-ink/15 bg-linen px-5 text-sm font-medium text-espresso transition-colors duration-150 hover:border-ink/25 hover:bg-sand active:scale-[0.98]"
              >
                Publish with us
              </a>
            </div>
          ) : (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => goToChapter(Math.max(0, chapter - 1))}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-ink/15 bg-linen px-4 text-sm font-medium text-espresso transition-colors duration-150 hover:border-ink/25 hover:bg-sand active:scale-[0.98]"
              >
                <ArrowLeft size={16} weight="regular" />
                <span>Previous</span>
              </button>
              {chapter < HERO_STORY.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToChapter(chapter + 1)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-canopy px-4 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-canopy-hover active:scale-[0.98]"
                >
                  <span>Next spread</span>
                  <ArrowRight size={16} weight="regular" />
                </button>
              ) : (
                <a
                  href="#shelf"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-canopy px-4 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-canopy-hover active:scale-[0.98]"
                >
                  <span>Explore all books</span>
                  <ArrowRight size={16} weight="regular" />
                </a>
              )}
            </div>
          )}

          {/* Quiet chapter step selector */}
          <div className="mt-4 flex items-center justify-between gap-4 border-t border-ink/10 pt-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Story chapters">
              {HERO_STORY.map((s, idx) => {
                const active = idx === chapter;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={s.index}
                    onClick={() => goToChapter(idx)}
                    className={`relative h-1.5 overflow-hidden rounded-full transition-[width,background-color] duration-300 ${active ? "w-9 bg-ink/15" : "w-5 bg-ink/15 hover:bg-ink/35"
                      }`}
                  >
                    {active && (
                      <motion.span
                        key={`${chapter}-${paused ? "p" : "r"}`}
                        className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-canopy"
                        initial={{ scaleX: reduced || paused ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={
                          reduced || paused
                            ? { duration: 0.15 }
                            : { duration: AUTO_ADVANCE_MS / 1000, ease: "linear" }
                        }
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {chapter < HERO_STORY.length - 1 ? (
              <button
                type="button"
                onClick={() => goToChapter(chapter + 1)}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors duration-150 hover:text-espresso"
              >
                <span>{current.cue}</span>
                <ArrowRight size={14} weight="regular" />
              </button>
            ) : (
              <a
                href="#shelf"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors duration-150 hover:text-espresso"
              >
                <span>{current.cue}</span>
                <ArrowDown size={14} weight="regular" />
              </a>
            )}
          </div>
        </motion.div>

        {/* Right column: Centerpiece 3D hardcover book */}
        <div className="relative flex flex-col items-center justify-center lg:-mt-2">
          <Hero3DCanvas
            onReady={onSceneReady}
            chapter={chapter}
            onAdvance={advanceStory}
          />

          <button
            type="button"
            onClick={advanceStory}
            className="-mt-1 inline-flex h-9 items-center gap-2 rounded-lg border border-ink/10 bg-pearl px-4 text-xs font-medium text-soft transition-colors duration-150 hover:border-ink/25 hover:text-espresso active:scale-[0.98]"
          >
            <BookOpenText size={16} weight="regular" className="text-muted" />
            <span>
              {chapter === 0
                ? "Open book to read"
                : chapter < HERO_STORY.length - 1
                  ? "Turn to next page"
                  : "Return to cover"}
            </span>
          </button>
        </div>

        {/* Little child sitting cleanly inside the hero frame */}
        <CornerReader
          variant="sitting"
          className="mt-2 hidden h-20 w-24 self-end opacity-95 xl:absolute xl:bottom-8 xl:right-6 xl:mt-0 xl:block"
        />
      </div>
    </section>
  );
}
