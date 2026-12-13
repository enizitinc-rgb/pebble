import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  BookOpenText,
  CloudRain,
  DeviceTabletSpeaker,
  Leaf,
  MoonStars,
  Sparkle,
  Sun,
} from "@phosphor-icons/react";
import { resetStoryStore, storyStore, syncActiveAct } from "../../lib/storyStore.js";
import { lenisRef } from "../../lib/scrollLock.js";
import { use3DTier } from "../../lib/useCan3D.js";
import { EASE } from "../../lib/motion.js";
import ErrorBoundary from "../ErrorBoundary.jsx";
import Book2D from "../Book2D.jsx";
import ChapterRail from "./ChapterRail.jsx";
import SplitReveal from "./SplitReveal.jsx";

gsap.registerPlugin(ScrollTrigger);
const StoryCanvas = lazy(() => import("./StoryCanvas.jsx"));

const AGE_PILLS = [
  { id: "2-3", label: "Ages 2–3", title: "Moo Says Hello", accent: "text-[#A87606] bg-[#FEF6DC]" },
  { id: "4-5", label: "Ages 4–5", title: "Pebble’s First Rain", accent: "text-teal bg-[#E9F6F7]" },
  { id: "6-7", label: "Ages 6–7+", title: "Clockmaker of Jaipur Lane", accent: "text-coral bg-[#FDEEE9]" },
];

function scrollToElement(selector) {
  const target = document.querySelector(selector);
  if (!target) return;
  if (lenisRef.current) {
    lenisRef.current.scrollTo(target, { offset: -72, duration: 1.2 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

function selectAgeAndScroll(age) {
  window.dispatchEvent(new CustomEvent("pebble:select-age", { detail: { age, scroll: true } }));
}

// Editorial illustrated fallback for mobile (<1024px), reduced-motion, or lost WebGL contexts.
function StoryFallback({ ready }) {
  return (
    <section id="top" className="relative bg-pearl">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="order-last lg:order-first">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.12, duration: 0.5, ease: EASE }}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-canopy"
            >
              Indian Children&rsquo;s &amp; Parenting Press &bull; Ages 2&ndash;7+
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.22, duration: 0.65, ease: EASE }}
              className="mt-4 font-display text-[clamp(2.4rem,6vw,3.6rem)] font-medium leading-[1.06] tracking-tight text-espresso"
            >
              Stories small hands won&rsquo;t want to put down.
            </motion.h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-soft sm:text-lg">
              Tactile Indian picture books crafted for ages 2&ndash;7+. Read the eBook on the way home, then hold the same book at bedtime.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#shelf"
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold text-pearl transition-colors hover:bg-canopy"
              >
                <span>Explore Books</span>
                <ArrowRight size={16} weight="bold" />
              </a>
              <a
                href="#publish"
                className="rounded-full border border-[#231F1B]/20 bg-pearl px-6 py-3.5 text-sm font-semibold text-espresso transition-colors hover:border-espresso"
              >
                Publish With Us
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="h-[340px] w-full sm:h-[400px]">
              <Book2D />
            </div>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("pebble:toggle-book"))}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-canopy hover:text-espresso"
            >
              <BookOpenText size={14} weight="duotone" />
              <span>Tap book to peek inside</span>
            </button>
          </div>
        </div>

        {/* Condensed story beats for mobile & reduced motion */}
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-coral">
              01 &bull; Tactile Craft
            </p>
            <h2 className="mt-2 font-display text-xl font-medium text-espresso">
              Soy-based inks &amp; thick matte paper.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-soft">
              Glare-free spreads with gently rounded corners, illustrated for slow reading aloud.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-canopy">
              02 &bull; Three Reading Worlds
            </p>
            <h2 className="mt-2 font-display text-xl font-medium text-espresso">
              Curated for ages 2&ndash;3, 4&ndash;5, and 6&ndash;7+.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-soft">
              From farm rhymes to monsoon adventures and Jaipur Lane mysteries.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal">
              03 &bull; Read &amp; Hold
            </p>
            <h2 className="mt-2 font-display text-xl font-medium text-espresso">
              Instant eBook + Bedtime Paperback.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-soft">
              Pair any paperback with its eBook and save ₹70 on every Read &amp; Hold Bundle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function StoryStage({ ready, onSceneReady }) {
  const stageRef = useRef(null);
  const tier = use3DTier();
  const [onScreen, setOnScreen] = useState(true);
  const [railVisible, setRailVisible] = useState(true);
  const [bedtimeLamp, setBedtimeLamp] = useState(true);
  const [lost, setLost] = useState(false);
  const [failed, setFailed] = useState(false);

  const use3D = tier !== "none" && !failed && !lost;

  useEffect(() => {
    if (!use3D) onSceneReady?.();
  }, [use3D, onSceneReady]);

  // Pause WebGL frameloop once the user scrolls past the storytelling stage into SpecBar & AgeShelf
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !use3D) return;
    const io = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [use3D]);

  // Master GSAP 4-Act ScrollTrigger Timeline (strictly contained inside #top; ends cleanly at Act IV Read & Hold)
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !use3D) return;

    resetStoryStore();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.75,
            // Magnetic chapter stops: gently settles each chapter onto its hero pose
            snap: {
              snapTo: [0, 0.34, 0.67, 1.0],
              duration: { min: 0.35, max: 0.7 },
              delay: 0.14,
              ease: "power2.inOut",
              inertia: false,
            },
            onEnter: () => setRailVisible(true),
            onEnterBack: () => setRailVisible(true),
            onLeave: () => setRailVisible(false),
            onUpdate: (self) => {
              storyStore.progress = self.progress;
              syncActiveAct(self.progress);
            },
          },
        });

        // ACT I (0.00 -> 0.22): Quiet Pebble ripple & camera glides toward open reading angle
        tl.addLabel("act1", 0)
          .to(
            storyStore,
            {
              pebbleRipple: 1,
              cameraT: 0.26,
              lookAtT: 0.26,
              duration: 2.2,
              ease: "power2.inOut",
            },
            0,
          )
          // ACT II (0.22 -> 0.50): Strict physical sequence:
          // 1) Front hardcover swings open FIRST (2.2 -> 3.0)
          // 2) Inner curved pages turn SECOND (2.85 -> 3.65)
          // 3) 3D Monsoon Pop-Up unfolds & rain starts THIRD (3.45 -> 4.15)
          .addLabel("act2", 2.2)
          .to(
            storyStore,
            {
              cameraT: 0.36,
              lookAtT: 0.36,
              bookOpen: 1,
              pebbleRipple: 0.2,
              duration: 0.85,
              ease: "power2.out",
            },
            2.2,
          )
          .to(
            storyStore,
            {
              pageCurl: 1,
              duration: 0.75,
              ease: "power2.inOut",
            },
            2.85,
          )
          .to(
            storyStore,
            {
              popupUnfold: 1,
              rainIntensity: 1,
              cameraT: 0.4,
              lookAtT: 0.4,
              duration: 0.7,
              ease: "power2.out",
            },
            3.45,
          )
          .to(storyStore, { cameraT: 0.41, lookAtT: 0.41, duration: 0.65, ease: "none" }, 4.15)
          // ACT III (0.50 -> 0.76): Strict reverse closing sequence:
          // 1) Pop-up folds flat & rain stops FIRST (4.8 -> 5.25)
          // 2) Pages close SECOND (5.15 -> 5.65)
          // 3) Hardcover closes LAST while gallery spreads (5.55 -> 6.2)
          .addLabel("act3", 4.8)
          .to(
            storyStore,
            {
              popupUnfold: 0,
              rainIntensity: 0,
              duration: 0.45,
              ease: "power2.in",
            },
            4.8,
          )
          .to(
            storyStore,
            {
              pageCurl: 0,
              duration: 0.5,
              ease: "power2.inOut",
            },
            5.15,
          )
          .to(
            storyStore,
            {
              bookOpen: 0,
              cameraT: 0.66,
              lookAtT: 0.66,
              gallerySpread: 1,
              galleryFocus: 0,
              duration: 0.75,
              ease: "power2.inOut",
            },
            5.55,
          )
          .to(
            storyStore,
            {
              galleryFocus: 2,
              cameraT: 0.72,
              lookAtT: 0.72,
              duration: 1.3,
              ease: "none",
            },
            6.3,
          )
          // ACT IV (0.76 -> 1.00): Gallery tucks away, eBook tablet glides beside paperback in warm bedtime glow.
          // Holds cleanly at the end so the sticky canvas scrolls naturally upward into SpecBar & AgeShelf!
          .addLabel("act4", 7.6)
          .to(
            storyStore,
            {
              gallerySpread: 0,
              cameraT: 1.0,
              lookAtT: 1.0,
              tabletReveal: 1,
              bedtimeWarmth: 1,
              duration: 1.4,
              ease: "power2.inOut",
            },
            7.6,
          )
          .to(storyStore, { bedtimeWarmth: 1, duration: 1.0, ease: "none" }, 9.0);

        // Subtle container lift for editorial beat cards (text inside uses 3D SplitReveal)
        gsap.utils.toArray(".story-beat-card").forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 86%",
                end: "bottom 15%",
                toggleActions: "restart none none reverse",
              },
            },
          );
        });
      });
    }, el);

    return () => {
      ctx.revert();
      resetStoryStore();
    };
  }, [use3D]);

  const onSelectAct = useCallback((progress) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const maxScroll = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetY = top + maxScroll * progress;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.35 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, []);

  const onFail = useCallback(() => setFailed(true), []);
  const onLost = useCallback(() => setLost(true), []);
  const onRestored = useCallback(() => setLost(false), []);

  if (!use3D) {
    return <StoryFallback ready={ready} />;
  }

  return (
    <section
      id="top"
      ref={stageRef}
      className="relative bg-pearl"
    >
      {/* Sticky full-viewport WebGL stage: physically stays strictly inside #top and scrolls cleanly away before SpecBar/AgeShelf */}
      <div
        className="pointer-events-none sticky top-[4.5rem] z-10 h-[calc(100vh-4.5rem)] w-full overflow-hidden"
        aria-hidden="true"
      >
        <div className="pointer-events-auto h-full w-full">
          <ErrorBoundary onError={onFail} fallback={null}>
            <Suspense fallback={null}>
              <StoryCanvas
                active={onScreen}
                tier={tier}
                onReady={onSceneReady}
                onLost={onLost}
                onRestored={onRestored}
              />
            </Suspense>
          </ErrorBoundary>
        </div>
      </div>

      <ChapterRail visible={railVisible && onScreen} onSelectAct={onSelectAct} />

      {/* Editorial 4-Act Narrative Layer pulled up over the sticky canvas */}
      <div className="pointer-events-none relative z-20 -mt-[calc(100vh-4.5rem)] mx-auto max-w-6xl px-5 sm:px-8">
        {/* ACT I: THE QUIET PEBBLE */}
        <div className="flex min-h-[calc(100vh-4.5rem)] flex-col justify-center pb-16 pt-10 lg:max-w-[44%]">
          <div className="pointer-events-auto">
            <SplitReveal
              as="p"
              mode="chars"
              triggerOnScroll={false}
              ready={ready}
              delay={0.08}
              text="Indian Children’s & Parenting Press • Ages 2–7+"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-canopy"
            />

            <SplitReveal
              as="h1"
              mode="words"
              triggerOnScroll={false}
              ready={ready}
              delay={0.18}
              text="Stories small hands won’t want to put down."
              className="mt-4 font-display text-[clamp(2.6rem,4.6vw,4.25rem)] font-medium leading-[1.05] tracking-tight text-espresso"
            />

            <SplitReveal
              as="p"
              mode="words"
              triggerOnScroll={false}
              ready={ready}
              delay={0.34}
              text="From one small pebble, an Indian picture-book world unfolds. Scroll to open the book, or click it to peek inside."
              className="mt-5 max-w-md text-lg leading-relaxed text-soft"
            />

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3.5"
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <button
                type="button"
                onClick={() => scrollToElement("#shelf")}
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold text-pearl transition-all hover:-translate-y-0.5 hover:bg-canopy"
              >
                <span>Explore Books</span>
                <ArrowRight size={16} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => onSelectAct(0.34)}
                className="inline-flex items-center gap-2 rounded-full border border-[#231F1B]/20 bg-pearl/90 px-6 py-3.5 text-sm font-semibold text-espresso backdrop-blur-sm transition-colors hover:border-espresso"
              >
                <span>Begin the Story</span>
                <ArrowDown size={15} weight="bold" />
              </button>
            </motion.div>

            <motion.div
              className="mt-7 flex items-center gap-4 text-xs font-medium text-soft"
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ delay: 0.68, duration: 0.6 }}
            >
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("pebble:toggle-book"))}
                className="inline-flex items-center gap-1.5 font-semibold text-canopy transition-colors hover:text-espresso"
              >
                <BookOpenText size={15} weight="duotone" />
                <span>Click book to peek inside</span>
              </button>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-espresso/25" />
              <span>Paperback + Instant eBook</span>
            </motion.div>
          </div>
        </div>

        {/* ACT II: THE MONSOON POP-UP */}
        <div className="flex min-h-[115vh] flex-col justify-center lg:max-w-[40%]">
          <div className="story-beat-card pointer-events-auto">
            <SplitReveal
              as="p"
              mode="chars"
              text="Chapter II • Crafted for Little Hands"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-coral"
            />
            <SplitReveal
              as="h2"
              mode="words"
              text="Soy-based inks, thick matte paper, and warm Indian worlds."
              className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-espresso sm:text-4xl"
            />
            <SplitReveal
              as="p"
              mode="words"
              text="Every spread is illustrated for slow reading aloud—monsoon puddles, paper boats, mango orchards, and neighbourhood lanes printed on child-safe, glare-free stock."
              className="mt-4 text-base leading-relaxed text-soft"
            />
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECF7EF] px-3 py-1.5 text-xs font-semibold text-canopy">
                <Leaf size={14} weight="duotone" />
                300 GSM Matte Paper
              </span>
              <span className="rounded-full bg-[#FDEEE9] px-3 py-1.5 text-xs font-semibold text-coral">
                Non-toxic Soy Inks
              </span>
              <span className="rounded-full bg-[#FEF6DC] px-3 py-1.5 text-xs font-semibold text-[#8A6100]">
                Rounded Corners
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                storyStore.gustImpulse = 1;
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-teal/12 px-4 py-2 text-xs font-semibold text-teal transition-all hover:bg-teal hover:text-pearl active:scale-95"
            >
              <CloudRain size={15} weight="duotone" />
              <span>Tap for a monsoon gust</span>
            </button>
          </div>
        </div>

        {/* ACT III: THREE READING WORLDS */}
        <div className="flex min-h-[120vh] flex-col justify-between py-20">
          <div className="story-beat-card pointer-events-auto mx-auto max-w-xl text-center">
            <SplitReveal
              as="p"
              mode="chars"
              text="Chapter III • Stories That Grow With Them"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-canopy"
            />
            <SplitReveal
              as="h2"
              mode="words"
              text="Three reading stages, one warm shelf."
              className="mt-2.5 font-display text-3xl font-medium leading-tight tracking-tight text-espresso sm:text-4xl"
            />
            <SplitReveal
              as="p"
              mode="words"
              text="Hover a stage to spotlight its 3D book, or click to jump straight to that shelf."
              className="mt-3 text-sm leading-relaxed text-soft sm:text-base"
            />
          </div>

          <div
            className="story-beat-card pointer-events-auto mx-auto grid w-full max-w-3xl gap-6 sm:grid-cols-3"
            onMouseLeave={() => {
              storyStore.galleryHoverFocus = null;
            }}
          >
            {AGE_PILLS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => {
                  storyStore.galleryHoverFocus = idx;
                }}
                onFocus={() => {
                  storyStore.galleryHoverFocus = idx;
                }}
                onClick={() => selectAgeAndScroll(item.id)}
                className="group flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${item.accent}`}>
                  {item.label}
                </span>
                <span className="mt-2 font-display text-base font-medium text-espresso group-hover:text-canopy">
                  {item.title}
                </span>
                <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-soft group-hover:text-espresso">
                  <span>Browse stage</span>
                  <ArrowRight size={12} weight="bold" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ACT IV: READ & HOLD (Clean finale — sticky 3D stage releases smoothly right after this beat into SpecBar & AgeShelf) */}
        <div className="flex min-h-[105vh] flex-col justify-center pb-16 lg:max-w-[40%]">
          <div className="story-beat-card pointer-events-auto">
            <SplitReveal
              as="p"
              mode="chars"
              text="Chapter IV • Read & Hold Editions"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-teal"
            />
            <SplitReveal
              as="h2"
              mode="words"
              text="Read the eBook on the way home, then hold the same book at bedtime."
              className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-espresso sm:text-4xl"
            />
            <SplitReveal
              as="p"
              mode="words"
              text="Every paperback pairs with an instant eBook so stories travel with you in the car or train—and wait on the pillow at night, completely screen-free."
              className="mt-4 text-base leading-relaxed text-soft"
            />
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF6DC] px-3.5 py-1.5 text-xs font-semibold text-[#8A6100]">
                <Sparkle size={14} weight="duotone" className="text-mango" />
                Save ₹70 on Read &amp; Hold Bundles
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F6F7] px-3.5 py-1.5 text-xs font-semibold text-teal">
                <DeviceTabletSpeaker size={14} weight="duotone" />
                Instant eBook Access
              </span>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToElement("#shelf")}
                className="inline-flex items-center gap-2 rounded-full bg-canopy px-5 py-2.5 text-sm font-semibold text-pearl shadow-sm transition-all hover:-translate-y-0.5 hover:bg-espresso"
              >
                <span>Explore the Shelf</span>
                <ArrowDown size={15} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = !bedtimeLamp;
                  setBedtimeLamp(next);
                  storyStore.bedtimeMode = next ? 1 : 0;
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF6DC] px-4 py-2.5 text-xs font-semibold text-[#8A6100] transition-all hover:bg-[#FCE8A6]"
              >
                {bedtimeLamp ? (
                  <>
                    <Sun size={15} weight="duotone" />
                    <span>Preview Daylight</span>
                  </>
                ) : (
                  <>
                    <MoonStars size={15} weight="duotone" />
                    <span>Bedtime Lamp</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
