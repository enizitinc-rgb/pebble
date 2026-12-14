export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pearl: "#FAF8F4",
        linen: "#F3EEE4",
        sand: "#EAE3D5",
        ink: "#1F1B16",
        espresso: "#1F1B16",
        soft: "#5E554A",
        muted: "#7B7266",
        line: "#E3DCD0",
        canopy: "#1E3529",
        mango: "#C69738",
        coral: "#B6543A",
        teal: "#386E73",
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
