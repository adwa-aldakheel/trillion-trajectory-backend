import type { Config } from "tailwindcss";

// Tailwind = the styling system. These tokens are the ABtaker brand system
// (indigo / navy / mint). Token names are kept stable across the rebrand so
// class usages don't churn; only their values changed from the old palette.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F4F5FA", // page background (cool lavender-white)
        ink: "#010126", // near-black navy — text / dark panels
        rust: "#4A33EE", // PRIMARY accent (indigo) / Route A
        navy: "#002AAD", // Route B (blue)
        plum: "#7A5AF8", // Route C (violet)
        teal: "#00A86B", // Architecture / positive (mint-green)
        clay: "#E5484D", // negative / warning (red)
        gold: "#5FE3B8", // highlight/accent on dark panels (mint)
        sand: "#E2E4F2", // borders (cool light)
        stone: "#6E7191", // muted text (cool gray)
        mud: "#3D3D54", // secondary body text
        oat: "#ECEBFB", // soft chip / divider (light indigo)
        wheat: "#A9A9C4", // muted text on dark
        cream: "#F4F5FA", // light text / surfaces on dark
      },
      fontFamily: {
        // Family names with spaces/digits MUST be quoted in the emitted CSS —
        // e.g. `Source Serif 4` unquoted is invalid (a bare `4` isn't a valid
        // identifier), which makes the browser drop the whole declaration.
        sans: ['"Work Sans"', "system-ui", "-apple-system", "sans-serif"],
        serif: ['"Source Serif 4"', "Georgia", "serif"],
        mono: ['"DM Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { content: "1180px" },
    },
  },
  plugins: [],
} satisfies Config;
