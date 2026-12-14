import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { List, ShoppingBag, X } from "@phosphor-icons/react";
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

export default function Navbar({ ready }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [activeId, setActiveId] = useState("");
  const [hoveredId, setHoveredId] = useState("");
  const lastY = useRef(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onAdd = () => setCartCount((c) => c + 1);
    window.addEventListener("pebble:add-to-cart", onAdd);
    return () => window.removeEventListener("pebble:add-to-cart", onAdd);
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
      className={`sticky top-0 z-50 transition-[transform,background-color,border-color] duration-200 ease-out focus-within:translate-y-0 ${
        hidden && !menu ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled || menu
          ? "border-b border-ink/10 bg-pearl"
          : "border-b border-transparent bg-pearl"
      }`}
    >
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
                  className={`relative inline-flex items-center rounded-lg px-3.5 py-2 transition-colors duration-150 ${
                    isHighlighted ? "text-espresso" : "text-soft hover:text-espresso"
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
          <a
            href="#shelf"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-canopy px-4 text-sm font-medium text-pearl transition-colors duration-150 hover:bg-[#14261D] active:scale-[0.98]"
          >
            <ShoppingBag size={16} weight="regular" />
            <span>Shop books</span>
            <AnimatePresence mode="popLayout">
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE }}
                  className="ml-1 rounded bg-pearl/20 px-1.5 py-0.5 font-mono text-xs font-medium tabular-nums text-pearl"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </a>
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

      {/* Smooth canopy reading-progress hairline */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-canopy"
        style={{ scaleX }}
      />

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
