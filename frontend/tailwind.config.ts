import type { Config } from "tailwindcss";

// Every colour, font, radius and duration comes from docs/theme-v5.css (FinLens v5), never a hex here.
// Colours that change between light and dark read a CSS variable, so every utility — including
// opacity variants like bg-brand-soft/60 — switches together (html.dark, or .theme-dark on a block).
const themed = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Card / panel background. Use bg-white only for things that must stay white (logo tiles).
        surface: themed("surface"),
        // page background: white on data pages, obsidian in dark mode
        page: themed("page"),
        // fixed v5 palette (same in both modes)
        obsidian: themed("v5-obsidian"),
        navy: themed("v5-navy"),
        scarlet: themed("v5-scarlet"),
        cloud: themed("v5-cloud"),
        // Champagne Gold: Professional and partner areas only
        gold: { DEFAULT: themed("v5-gold"), dark: themed("v5-gold-hover"), soft: themed("gold-soft"), ink: themed("gold-ink") },
        brand: {
          // Action Red: main buttons (white text); dark = its hover
          DEFAULT: themed("brand"),
          dark: themed("brand-hover"),
          light: themed("brand-light"),
          soft: themed("brand-soft"),
          tint: themed("brand-tint"),
        },
        sky: {
          DEFAULT: themed("sky"),
          deep: themed("sky-deep"),
          line: themed("sky-line"),
        },
        ink: {
          DEFAULT: themed("ink"),
          body: themed("ink-body"),
          muted: themed("ink-muted"),
          faint: themed("ink-faint"),
        },
        line: {
          DEFAULT: themed("line"),
          subtle: themed("line-subtle"),
        },
        sun: {
          DEFAULT: themed("sun"),
          soft: themed("sun-soft"),
          ink: themed("sun-ink"),
        },
        chat: { DEFAULT: themed("chat"), fg: themed("chat-fg") },
        linegreen: { DEFAULT: themed("v5-line-green"), hover: themed("v5-line-green-hover") },
        // Profit / loss: always with ↑ / ↓. DEFAULT is for text on surfaces; solid is a fill under white text.
        income: { DEFAULT: themed("income"), solid: themed("v5-profit") },
        expense: { DEFAULT: themed("expense"), solid: themed("v5-loss") },
        // Status tiles: soft = background, line = border / icon chip, ink = text on soft.
        success: { soft: themed("success-soft"), line: themed("success-line"), ink: themed("success-ink") },
        danger: { soft: themed("danger-soft"), line: themed("danger-line"), ink: themed("danger-ink") },
        shadow: themed("shadow"),
      },
      // Action Red text is lighter in dark mode so it keeps 4.5:1 (see --brand-fg).
      textColor: {
        brand: { DEFAULT: themed("brand-fg") },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "var(--font-sans)", "system-ui", "sans-serif"],
        logo: ["var(--font-logo)"],
      },
      borderRadius: {
        card: "var(--radius-card)",
        btn: "var(--radius-btn)",
      },
      transitionDuration: {
        DEFAULT: "var(--motion-fast)",
        fast: "var(--motion-fast)",
        base: "var(--motion-base)",
        slow: "var(--motion-slow)",
      },
      keyframes: {
        wiggle: { "0%,100%": { transform: "rotate(-3deg)" }, "50%": { transform: "rotate(3deg)" } },
        bob: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        pop: { "0%": { transform: "scale(.6)", opacity: "0" }, "70%": { transform: "scale(1.06)", opacity: "1" }, "100%": { transform: "scale(1)" } },
        typing: { "0%,60%,100%": { transform: "translateY(0)", opacity: ".4" }, "30%": { transform: "translateY(-4px)", opacity: "1" } },
      },
      animation: {
        wiggle: "wiggle .5s ease-in-out 2",
        bob: "bob 4s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        pop: "pop var(--motion-slow) ease-out both",
        typing: "typing 1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
