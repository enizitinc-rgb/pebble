import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { List, X } from "@phosphor-icons/react";
import Logo from "./Logo.jsx";
import { lockScroll, unlockScroll } from "../lib/scrollLock.js";
import { EASE } from "../lib/motion.js";

const LINKS = [
  ["Books", "#shelf"],
  ["Find a book", "#matchmaker"],
  ["Delivery", "#trust"],
  ["Publish with us", "#publish"],
];

export default function Navbar({ ready }) {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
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

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[#231F1B]/[0.08] bg-[#FAF9F6]/[0.98] transition-shadow duration-300 ${
        scrolled || menu ? "shadow-[0_4px_20px_-14px_rgba(35,31,27,0.16)]" : ""
      }`}
    >
      <nav
        className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8"
        aria-label="Main"
      >
        <a
          href="#top"
          className="flex items-center focus-visible:rounded-lg"
          aria-label="Pebble Tree home"
        >
          <span className="flex h-[52px] min-w-[82px] items-center">
            {ready && (
              <motion.span
                layoutId="brand-logo"
                className="block"
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              >
                <Logo animate="idle" className="h-12 w-auto sm:h-[52px]" />
              </motion.span>
            )}
          </span>
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium text-soft md:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="transition-colors hover:text-coral"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href="#shelf"
            className="rounded-full bg-canopy px-5 py-2.5 text-sm font-semibold text-pearl shadow-sm transition-all hover:-translate-y-0.5 hover:bg-espresso"
          >
            Shop Books
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-espresso transition-colors hover:bg-linen md:hidden"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu((m) => !m)}
          >
            {menu ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menu && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 bg-pearl px-5 py-8 md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <ul className="space-y-1">
              {LINKS.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setMenu(false)}
                    className="block border-b border-line py-4 font-display text-2xl text-espresso transition-colors hover:text-coral"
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
