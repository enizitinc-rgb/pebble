import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { List, Palette, ShoppingBag, X } from "@phosphor-icons/react";
import Logo from "./Logo.jsx";
import { lockScroll, unlockScroll } from "../lib/scrollLock.js";
import { EASE } from "../lib/motion.js";

const LINKS = [
  ["Books", "#shelf", "shelf"],
  ["Library", "#library-wall", "library-wall"],
  ["About us", "#about", "about"],
  ["Find a book", "#matchmaker", "matchmaker"],
  ["Publish with us", "#publish", "publish"],
];

export default function Navbar({ ready, theme = "storybook", onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [cartToast, setCartToast] = useState("");
  const [activeId, setActiveId] = useState("");
  const [hoveredId, setHoveredId] = useState("");
  const lastY = useRef(0);
  const toastTimer = useRef(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onAdd = (e) => {
      setCartCount((c) => c + 1);
      setHidden(false);
      const title = e?.detail?.title || "Book";
      setCartToast(title);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setCartToast(""), 2200);
    };
    window.addEventListener("pebble:add-to-cart", onAdd);
    return () => {
      clearTimeout(toastTimer.current);
      window.removeEventListener("pebble:add-to-cart", onAdd);
    };
  }, []);

  useEffect(() => {
    const inStoryRef = { current: true };
    const visible = new Set();

    // Observe hero & sections without calling getBoundingClientRect() on scroll
    const hero = document.getElementById("top");
    const heroIO =
      hero && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
          ([entry]) => {
            inStoryRef.current = entry.isIntersecting;
            if (entry.isIntersecting) {
              setHidden(false);
              setActiveId("");
            }
          },
          { rootMargin: "-80px 0px 0px 0px", threshold: 0 },
        )
        : null;
    if (hero && heroIO) heroIO.observe(hero);

    const secIO =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) visible.add(entry.target.id);
              else visible.delete(entry.target.id);
            }
            if (inStoryRef.current) {
              setActiveId("");
              return;
            }
            for (let i = LINKS.length - 1; i >= 0; i--) {
              if (visible.has(LINKS[i][2])) {
                setActiveId(LINKS[i][2]);
                return;
              }
            }
          },
          { rootMargin: "-180px 0px -40% 0px", threshold: 0 },
        )
        : null;

    if (secIO) {
      for (const [, , id] of LINKS) {
        const el = document.getElementById(id);
        if (el) secIO.observe(el);
      }
    }

    let raf = 0;
    const updateScroll = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y <= 64 || inStoryRef.current) {
        setHidden(false);
      } else if (y - lastY.current > 6 && y > 80) {
        setHidden(true);
      } else if (lastY.current - y > 6) {
        setHidden(false);
      }
      lastY.current = y;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateScroll);
    };

    lastY.current = window.scrollY;
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      heroIO?.disconnect();
      secIO?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    lockScroll();
    const esc = (e) => e.key === "Escape" && setMenu(false);
    const wide = matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setMenu(false);
    document.addEventListener("keydown", esc);
    wide.addEventListener("change", onWide);
    return () => {
      unlockScroll();
      document.removeEventListener("keydown", esc);
      wide.removeEventListener("change", onWide);
    };
  }, [menu]);

  const highlightId = hoveredId || activeId;

  return (
    <header
      className={`sticky top-0 z-50 bg-nav transition-[transform,background-color] duration-200 ease-out focus-within:translate-y-0 ${hidden && !menu ? "-translate-y-[calc(100%+24px)]" : "translate-y-0"
        }`}
    >
      {/* Smooth canopy reading-progress hairline along the top edge */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-canopy"
        style={{ scaleX }}
      />
      <nav
        className="mx-auto flex h-16 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-10"
        aria-label="Main"
      >
        <a
          href="#top"
          className="flex items-center focus-visible:rounded-lg"
          aria-label="Pebble Tree home"
        >
          <span className="flex h-12 min-w-[76px] items-center">
            {ready && (
              <motion.span
                layoutId="brand-logo"
                className="block"
                transition={{ duration: 0.4, ease: EASE }}
              >
                <Logo animate="idle" className="h-10 w-auto sm:h-12" />
              </motion.span>
            )}
          </span>
        </a>

        <ul
          className="hidden items-center gap-1 text-sm font-normal text-soft md:flex"
          onMouseLeave={() => setHoveredId("")}
        >
          {LINKS.map(([label, href, id]) => {
            const isHighlighted = highlightId === id;
            return (
              <li key={href}>
                <a
                  href={href}
                  onMouseEnter={() => setHoveredId(id)}
                  className={`relative inline-flex items-center rounded-lg px-3.5 py-2 transition-colors duration-150 ${isHighlighted ? "text-espresso" : "text-soft hover:text-espresso"
                    }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-highlight"
                      className="absolute inset-0 -z-10 rounded-lg bg-linen"
                      transition={{ duration: 0.25, ease: EASE }}
                    />
                  )}
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === "storybook"}
            aria-label={
              theme === "storybook"
                ? "Switch to classic warm color scheme"
                : "Switch to playful storybook color scheme"
            }
            title={
              theme === "storybook"
                ? "Switch to Classic theme"
                : "Switch to Storybook theme"
            }
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-ink/15 bg-pearl px-3 text-xs font-medium text-espresso transition-colors duration-150 hover:border-ink/25 hover:bg-linen active:scale-[0.98]"
          >
            <motion.span
              key={theme}
              initial={{ rotate: -90, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
              className="inline-flex"
              aria-hidden="true"
            >
              <Palette size={15} weight="regular" className="text-canopy" />
            </motion.span>
            <span className="hidden sm:inline">
              {theme === "storybook" ? "Storybook" : "Classic"}
            </span>
            <span className="flex items-center -space-x-1" aria-hidden="true">
              <span
                className="h-2.5 w-2.5 rounded-full ring-1 ring-pearl"
                style={{
                  backgroundColor: theme === "storybook" ? "#92C0EC" : "#1E3529",
                }}
              />
              <span
                className="h-2.5 w-2.5 rounded-full ring-1 ring-pearl"
                style={{
                  backgroundColor: theme === "storybook" ? "#FFDDC4" : "#EAE3D5",
                }}
              />
            </span>
          </button>
          <div className="relative">
            <motion.a
              href="#shelf"
              key={cartCount}
              initial={cartCount > 0 ? { scale: 0.94 } : false}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 16 }}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-canopy px-4 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-canopy-hover active:scale-[0.97]"
            >
              <ShoppingBag size={16} weight="regular" />
              <span>Shop books</span>
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 450, damping: 16 }}
                    className="ml-1 rounded bg-pearl/20 px-1.5 py-0.5 font-mono text-xs font-medium tabular-nums text-pearl"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.a>

            <AnimatePresence>
              {cartToast && (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: -6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  className="pointer-events-none absolute right-0 top-[calc(100%+12px)] z-50 whitespace-nowrap rounded-xl border border-ink/10 bg-pearl px-3.5 py-2 text-xs font-medium text-espresso shadow-[0_12px_28px_-10px_rgba(30,41,59,0.22)]"
                >
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-canopy" aria-hidden="true" />
                  Added &ldquo;{cartToast}&rdquo;
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-lg border border-ink/10 text-espresso transition-colors duration-150 hover:bg-linen md:hidden"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? <X size={18} weight="regular" /> : <List size={18} weight="regular" />}
          </button>
        </div>
      </nav>

      {/* Asymmetric wavy bottom edge with light layered paper shading */}
      {!menu && (
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-full -mt-px block h-4 w-full sm:h-6"
        >
          {/* Soft shaded under-wave */}
          <path
            d="M0,0 L1440,0 L1440,20 C1310,36 1160,10 990,26 C810,40 650,12 460,28 C280,42 130,14 0,24 Z"
            fill="rgb(var(--c-ink) / 0.045)"
          />
          <path
            d="M0,0 L1440,0 L1440,14 C1320,30 1180,6 1010,22 C830,36 660,8 470,24 C290,38 140,10 0,20 Z"
            fill="rgb(var(--c-nav))"
            fillOpacity="0.55"
          />
          {/* Main asymmetric front wave */}
          <path
            d="M0,0 L1440,0 L1440,16 C1330,6 1210,30 1040,18 C870,6 730,32 540,16 C350,4 190,30 0,14 Z"
            fill="rgb(var(--c-nav))"
          />
          <path
            d="M0,14 C190,30 350,4 540,16 C730,32 870,6 1040,18 C1210,30 1330,6 1440,16"
            fill="none"
            stroke="rgb(var(--c-ink) / 0.09)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-16 z-40 bg-pearl px-6 py-8 md:hidden"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {LINKS.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setMenu(false)}
                    className="block py-4 font-display text-2xl font-normal text-espresso transition-colors duration-150 hover:text-canopy"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
