export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pearl: "rgb(var(--c-pearl) / <alpha-value>)",
        linen: "rgb(var(--c-linen) / <alpha-value>)",
        sand: "rgb(var(--c-sand) / <alpha-value>)",
        mint: "rgb(var(--c-mint) / <alpha-value>)",
        nav: "rgb(var(--c-nav) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        espresso: "rgb(var(--c-espresso) / <alpha-value>)",
        soft: "rgb(var(--c-soft) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        canopy: "rgb(var(--c-canopy) / <alpha-value>)",
        "canopy-hover": "rgb(var(--c-canopy-hover) / <alpha-value>)",
        "tint-canopy": "rgb(var(--c-tint-canopy) / <alpha-value>)",
        mango: "rgb(var(--c-mango) / <alpha-value>)",
        coral: "rgb(var(--c-coral) / <alpha-value>)",
        teal: "rgb(var(--c-teal) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
