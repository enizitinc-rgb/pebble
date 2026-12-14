import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowLeft, ArrowRight, BookOpenText } from "@phosphor-icons/react";
import Hero3DCanvas from "./Hero3DCanvas.jsx";
import CornerReader from "./CornerReader.jsx";
import { HERO_STORY, getStoryChapter } from "../data/heroStory.js";
import { heroStore } from "../lib/heroStore.js";
import { EASE } from "../lib/motion.js";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ ready, onSceneReady }) {
  const sectionRef = useRef(null);
  const progressBarRef = useRef(null);
  const triggerRef = useRef(null);
  const [chapter, setChapter] = useState(0);
  const reduced = useReducedMotion();

  const scrollToChapter = useCallback((idx) => {
    const st = triggerRef.current;
    const target = HERO_STORY[idx];
    if (!st || !target) return;
    const y = st.start + (st.end - st.start) * target.at;
    window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
  }, [reduced]);

  const advanceStory = useCallback(() => {
    const next = chapter < HERO_STORY.length - 1 ? chapter + 1 : 0;
    scrollToChapter(next);
  }, [chapter, scrollToChapter]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        heroStore.p = self.progress;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${self.progress})`;
        }
        const nextChapter = getStoryChapter(self.progress);
        if (nextChapter !== heroStore.chapter) {
          heroStore.chapter = nextChapter;
          setChapter(nextChapter);
        }
      },
    });
    triggerRef.current = st;

    return () => {
      st.kill();
      triggerRef.current = null;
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
      className="relative bg-pearl min-h-[320vh]"
      aria-label="Pebble’s First Rain interactive story"
    >
      <div className="sticky top-16 flex min-h-[calc(100svh-4rem)] items-center overflow-x-clip">
        <div className="relative mx-auto grid w-full max-w-[1380px] items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-10 lg:py-12">
          {/* Left column: Hero intro at top, smoothly transitions into the live story companion on scroll */}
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

            {/* Thin hairline scroll progress track */}
            <div className="mt-3 h-px w-full overflow-hidden bg-ink/10" aria-hidden="true">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-canopy"
                style={{ transform: "scaleX(0)" }}
              />
            </div>

            <div className="min-h-[220px] sm:min-h-[250px]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE }}
                >
                  {chapter === 0 ? (
                    <h1 className="mt-5 font-display text-4xl font-normal leading-[1.06] tracking-[-0.025em] text-espresso sm:text-5xl lg:text-[3.5rem]">
                      {current.title}
                    </h1>
                  ) : (
                    <h2 className="mt-5 font-display text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-espresso sm:text-4xl lg:text-[2.75rem]">
                      {current.title}
                    </h2>
                  )}

                  <p className="mt-5 max-w-md text-lg leading-7 text-soft">
                    {current.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {chapter === 0 ? (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#shelf"
                  className="inline-flex h-12 items-center gap-2 rounded-lg bg-canopy px-5 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-[#14261D] active:scale-[0.98]"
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
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToChapter(Math.max(0, chapter - 1))}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-ink/15 bg-linen px-4 text-sm font-medium text-espresso transition-colors duration-150 hover:border-ink/25 hover:bg-sand active:scale-[0.98]"
                >
                  <ArrowLeft size={16} weight="regular" />
                  <span>Previous</span>
                </button>
                {chapter < HERO_STORY.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => scrollToChapter(chapter + 1)}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-canopy px-4 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-[#14261D] active:scale-[0.98]"
                  >
                    <span>Next spread</span>
                    <ArrowRight size={16} weight="regular" />
                  </button>
                ) : (
                  <a
                    href="#shelf"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-canopy px-4 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-espresso active:scale-[0.98]"
                  >
                    <span>Explore all books</span>
                    <ArrowRight size={16} weight="regular" />
                  </a>
                )}
              </div>
            )}

            {/* Quiet chapter step selector + scroll cue */}
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-ink/10 pt-4">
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
                      onClick={() => scrollToChapter(idx)}
                      className={`h-1.5 w-5 rounded-full transition-colors duration-150 ${
                        active ? "bg-canopy" : "bg-ink/15 hover:bg-ink/35"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => scrollToChapter(Math.min(HERO_STORY.length - 1, chapter + 1))}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors duration-150 hover:text-espresso"
              >
                <span>{current.cue}</span>
                <ArrowDown size={14} weight="regular" />
              </button>
            </div>
          </motion.div>

          {/* Right column: Centerpiece 3D hardcover book turning pages on scroll */}
          <div className="relative flex flex-col items-center justify-center">
            <Hero3DCanvas
              onReady={onSceneReady}
              chapter={chapter}
              onAdvance={advanceStory}
            />

            <button
              type="button"
              onClick={advanceStory}
              className="mt-2 inline-flex h-9 items-center gap-2 rounded-lg border border-ink/10 bg-pearl px-4 text-xs font-medium text-soft transition-colors duration-150 hover:border-ink/25 hover:text-espresso active:scale-[0.98]"
            >
              <BookOpenText size={16} weight="regular" className="text-muted" />
              <span>
                {chapter === 0
                  ? "Open book or scroll to read"
                  : chapter < HERO_STORY.length - 1
                    ? "Turn to next page"
                    : "Return to cover"}
              </span>
            </button>
          </div>

          {/* Little child sitting cleanly above the floating WhatsApp button */}
          <CornerReader
            variant="sitting"
            className="mt-4 hidden h-24 w-28 self-end opacity-95 xl:absolute xl:bottom-16 xl:right-6 xl:mt-0 xl:block"
          />
        </div>
      </div>
    </section>
  );
}
