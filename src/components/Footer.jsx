import { EnvelopeSimple, WhatsappLogo } from "@phosphor-icons/react";
import Logo from "./Logo.jsx";
import CornerReader from "./CornerReader.jsx";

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
      <footer id="publish" className="relative overflow-x-clip border-t border-ink/10 bg-sand">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-10">
          <div>
            <a href="#top" aria-label="Pebble Tree home" className="inline-block">
              <Logo animate="idle" className="h-14 w-auto" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-soft">
              Indian children&rsquo;s and parenting press publishing 100% screen-free picture books, colouring sets, and activity books for ages 2&ndash;7+.
            </p>
            <CornerReader
              variant="frog-boat"
              className="mt-5 h-14 w-28"
            />
          </div>

          {COLS.map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-sm font-medium text-espresso">{heading}</h3>
              <ul className="mt-4 space-y-3 text-sm text-soft">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="transition-colors duration-150 hover:text-espresso"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-medium text-espresso">
              Are you an author or illustrator?
            </h3>
            <p className="mt-4 text-sm leading-6 text-soft">
              Send us your manuscript or illustration portfolio. We read every submission from Indian writers and illustrators.
            </p>
            <a
              href="mailto:submissions@pebbletree.in"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-canopy underline decoration-canopy/40 underline-offset-4 transition-colors duration-150 hover:text-espresso hover:decoration-espresso"
            >
              <EnvelopeSimple size={16} weight="regular" />
              <span>submissions@pebbletree.in</span>
            </a>
          </div>
        </div>

        <p className="border-t border-ink/10 px-6 pb-24 pt-6 text-center font-mono text-xs text-muted sm:pb-20">
          © 2026 Pebble Tree Press
        </p>
      </footer>

      <a
        href="https://wa.me/910000000000?text=Hi%20Pebble%20Tree"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Pebble Tree support on WhatsApp"
        style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}
        className="fixed right-6 z-40 inline-flex h-11 items-center gap-2 rounded-lg bg-canopy px-4 text-sm font-medium text-pearl shadow-[0_8px_24px_rgba(59,94,73,0.18)] transition-colors duration-150 hover:bg-[#14261D] active:scale-[0.98]"
      >
        <WhatsappLogo size={18} weight="regular" aria-hidden="true" />
        <span className="hidden sm:inline">Chat with us</span>
      </a>
    </>
  );
}
