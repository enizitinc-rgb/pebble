import { lazy, useCallback, useEffect, useState } from "react";
import { LayoutGroup } from "motion/react";
import Preloader from "./components/Preloader.jsx";
import Navbar from "./components/Navbar.jsx";
import TopBanner from "./components/TopBanner.jsx";
import Hero from "./components/Hero.jsx";
import MarqueeRibbon from "./components/MarqueeRibbon.jsx";
import WaveDivider from "./components/WaveDivider.jsx";
import SmoothScroll from "./components/SmoothScroll.jsx";
import AmbientBackdrop from "./components/AmbientBackdrop.jsx";
import LazySection from "./components/LazySection.jsx";
import { lockScroll, unlockScroll } from "./lib/scrollLock.js";

const AgeShelf = lazy(() => import("./components/AgeShelf.jsx"));
const BookBentoGrid = lazy(() => import("./components/BookBentoGrid.jsx"));
const AboutUs = lazy(() => import("./components/AboutUs.jsx"));
const WhyReadAndHold = lazy(() => import("./components/WhyReadAndHold.jsx"));
const Matchmaker = lazy(() => import("./components/Matchmaker.jsx"));
const TrustBar = lazy(() => import("./components/TrustBar.jsx"));
const Footer = lazy(() => import("./components/Footer.jsx"));

const MIN_MS = 750;
const MAX_MS = 1200;
const THEME_KEY = "pebble-theme";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "editorial" || saved === "storybook") return saved;
  } catch {
    // ignore storage errors
  }
  return "storybook";
}

export default function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const [minDone, setMinDone] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  const onSceneReady = useCallback(() => setSceneReady(true), []);
  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "storybook" ? "editorial" : "storybook"));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const a = setTimeout(() => setMinDone(true), MIN_MS);
    const b = setTimeout(() => setTimedOut(true), MAX_MS);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  const ready = timedOut || (sceneReady && minDone);

  useEffect(() => {
    if (ready) return;
    lockScroll();
    return unlockScroll;
  }, [ready]);

  return (
    <LayoutGroup>
      <a
        href="#shelf"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-espresso focus:px-4 focus:py-2 focus:text-sm focus:text-pearl"
      >
        Skip to books
      </a>
      <SmoothScroll />
      <AmbientBackdrop theme={theme} />
      <Preloader done={ready} />
      <Navbar ready={ready} theme={theme} onToggleTheme={toggleTheme} />
      <main id="scroll-root" className="relative z-10">
        <div className="flex min-h-[calc(100svh-4.75rem)] flex-col bg-pearl/78">
          <TopBanner />
          <Hero ready={ready} onSceneReady={onSceneReady} />
        </div>
        <MarqueeRibbon />
        <LazySection id="shelf" minHeight="720px" tone="pearl">
          <AgeShelf />
        </LazySection>
        <WaveDivider fill="rgb(var(--c-linen))" bg="rgb(var(--c-pearl))" variant={0} />
        <LazySection id="library-wall" minHeight="620px" tone="linen">
          <BookBentoGrid />
        </LazySection>
        <WaveDivider fill="rgb(var(--c-pearl))" bg="rgb(var(--c-linen))" variant={1} flip />
        <LazySection id="about" minHeight="680px" tone="pearl">
          <AboutUs />
        </LazySection>
        <WaveDivider fill="rgb(var(--c-linen))" bg="rgb(var(--c-pearl))" variant={2} />
        <LazySection id="read-and-hold" minHeight="620px" tone="linen">
          <WhyReadAndHold />
        </LazySection>
        <WaveDivider fill="rgb(var(--c-pearl))" bg="rgb(var(--c-linen))" variant={0} flip />
        <LazySection id="matchmaker" minHeight="520px" tone="pearl">
          <Matchmaker />
        </LazySection>
        <WaveDivider fill="rgb(var(--c-mint))" bg="rgb(var(--c-pearl))" variant={1} />
        <LazySection id="trust" minHeight="260px" tone="mint">
          <TrustBar />
        </LazySection>
        <WaveDivider fill="rgb(var(--c-sand))" bg="rgb(var(--c-mint))" variant={2} flip />
      </main>
      <div className="relative z-10">
        <LazySection id="publish" minHeight="320px" tone="sand">
          <Footer />
        </LazySection>
      </div>
    </LayoutGroup>
  );
}
