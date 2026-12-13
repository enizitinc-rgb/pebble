import { EnvelopeSimple, WhatsappLogo } from "@phosphor-icons/react";
import Logo from "./Logo.jsx";

const COLS = [
  [
    "Shop",
    [
      ["Ages 2–3", "#shelf"],
      ["Ages 4–5", "#shelf"],
      ["Ages 6–7+", "#shelf"],
      ["Find a book", "#matchmaker"],
    ],
  ],
  [
    "Pebble Tree",
    [
      ["Our story", "#top"],
      ["Publish with us", "#publish"],
      ["Delivery & returns", "#trust"],
    ],
  ],
];

export default function Footer() {
  return (
    <>
      <footer id="publish" className="border-t border-[#231F1B]/[0.08] bg-[#EFEAE0]">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#top" aria-label="Pebble Tree home" className="inline-block">
              <Logo animate="idle" className="h-16 w-auto" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-soft">
              Indian children&rsquo;s &amp; parenting press crafting tactile picture books and instant eBooks for ages 2&ndash;7+.
            </p>
          </div>

          {COLS.map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold text-espresso">{heading}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-soft">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="transition-colors hover:text-coral">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold text-espresso">
              Are you an author or illustrator?
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-soft">
              Send us your manuscript or illustration portfolio—we love discovering fresh Indian voices.
            </p>
            <a
              href="mailto:submissions@pebbletree.in"
              className="mt-3.5 inline-flex items-center gap-1.5 text-sm font-semibold text-canopy underline decoration-canopy/40 underline-offset-4 transition-colors hover:text-coral hover:decoration-coral"
            >
              <EnvelopeSimple size={16} weight="duotone" />
              <span>submissions@pebbletree.in</span>
            </a>
          </div>
        </div>

        <p className="border-t border-line/80 px-5 pb-24 pt-6 text-center text-xs text-soft sm:pb-20">
          © 2026 Pebble Tree Press. All rights reserved.
        </p>
      </footer>

      {/* Floating Canopy Green WhatsApp support button */}
      <a
        href="https://wa.me/910000000000?text=Hi%20Pebble%20Tree"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Pebble Tree support on WhatsApp"
        style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}
        className="fixed right-5 z-40 flex items-center gap-2 rounded-full bg-canopy px-4 py-3 text-sm font-semibold text-pearl shadow-[0_14px_28px_-10px_rgba(47,143,70,0.65)] transition-all hover:-translate-y-0.5 hover:bg-[#247337]"
      >
        <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
        <span className="hidden sm:inline">Chat with us</span>
      </a>
    </>
  );
}
