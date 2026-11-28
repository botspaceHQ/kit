// BotSpace brand tokens. The one source for values shared by the marketing site, the marketing kit,
// creatives (OG images, Remotion videos) and, over time, the product kit.
// scripts/build.ts writes dist/theme.css (Tailwind v4 @theme) and dist/index.js from this file.
// Rules (Mayur, 28 Nov 2026):
// - Ink #1A1B1C is the primary colour. There is no blue primary.
// - Sky is only for grid lines and the hero highlight.
// - The six accents are grounds for sections, tiles and images. They are never mapped to agent
//   roles or features. Use them freely for rhythm.
// - Status colours are for status only (resolved, pending, failed, info).
// - Take only role and container values from colors.bot.space. Its mid-ramp steps go neon.

export const ink = "#1A1B1C"
export const white = "#FFFFFF"

/** Brand sky. Grid lines on ink and the hero highlight. Nothing else. */
export const sky = "#C5E7FF"

/** Cool blue-grey neutral ramp (Material neutral). Replaces Tailwind's default slate. */
export const slate = {
  50: "#F6FAFE",
  100: "#F0F4F8",
  200: "#E5E8ED",
  300: "#DDE3EA",
  400: "#C1C7CE",
  500: "#8B9297",
  600: "#5A6268",
  700: "#41484D",
  800: "#2B3136",
  900: "#181C1F",
} as const

/** The six accents. `base` is the Material role colour (tone 40), `container` the ground (tone 90). */
export const accents = {
  blue: { base: "#465D91", container: "#D9E2FF" },
  yellow: { base: "#616118", container: "#E8E78F" },
  magenta: { base: "#804D7A", container: "#FFD7F5" },
  green: { base: "#1E6B4F", container: "#A7F2CF" },
  purple: { base: "#6A548D", container: "#ECDCFF" },
  rose: { base: "#8C4A5D", container: "#FFD9E1" },
} as const
export type Accent = keyof typeof accents
export const accentNames = Object.keys(accents) as Accent[]

/** Status only. Same values as the product kit, so a "Resolved" chip looks the same everywhere. */
export const status = {
  success: { fill: "#C0EFB0", text: "#285020" },
  warning: { fill: "#FFDCC7", text: "#6E390E" },
  info: { fill: "#9EEFFF", text: "#004E59" },
  danger: { fill: "#FFDAD6", text: "#93000A" },
} as const
export type Status = keyof typeof status

/** Chat bubbles in product imagery. Same values as the product kit. */
export const chat = {
  out: "#CEF6E6",
  in: "#EEF1F5",
} as const

/**
 * Fonts. The app loads them (next/font in the site, @fontsource in tools) and sets
 * --font-styrene and --font-inter. These stacks fall back when it does not.
 * Styrene for display only. Inter for everything else. No mono: numbers use Inter tabular figures.
 */
export const fonts = {
  display: `var(--font-styrene, "Styrene A Web", "Styrene A"), var(--font-inter, "Inter"), "Inter Variable", ui-sans-serif, system-ui, sans-serif`,
  sans: `var(--font-inter, "Inter"), "Inter Variable", ui-sans-serif, system-ui, sans-serif`,
} as const

/** Fluid marketing type scale: [size, line-height, letter-spacing]. */
export const type = {
  "display-2xl": ["clamp(3rem, 1.8rem + 5vw, 6rem)", "1", "-0.035em"],
  "display-xl": ["clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem)", "1.04", "-0.03em"],
  "display-lg": ["clamp(2rem, 1.4rem + 2.4vw, 3.5rem)", "1.08", "-0.025em"],
  "display-md": ["clamp(1.625rem, 1.3rem + 1.3vw, 2.5rem)", "1.12", "-0.02em"],
  "display-sm": ["1.5rem", "1.2", "-0.015em"],
  lead: ["clamp(1.125rem, 1rem + 0.4vw, 1.375rem)", "1.5", "-0.005em"],
  eyebrow: ["0.8125rem", "1.2", "0.08em"],
} as const

export const radius = {
  chip: "0.375rem",
  card: "1.25rem",
  tile: "2rem",
  frame: "2.5rem",
  pill: "9999px",
} as const

/** The brand grid. One cell size everywhere, so grids line up across sections and images. */
export const grid = {
  cell: "56px",
  line: "1px",
  lineOnInk: "rgb(197 231 255 / 0.22)",
  lineOnAccent: "rgb(26 27 28 / 0.09)",
} as const

/** Motion. Everything respects prefers-reduced-motion by jumping to the final frame. */
export const motion = {
  duration: { fast: 160, base: 320, slow: 640, chatStep: 1100, marquee: 40000, cycle: 9000 },
  ease: {
    brand: [0.22, 1, 0.36, 1],
    emphasized: [0.2, 0, 0, 1],
    exit: [0.4, 0, 1, 1],
  },
} as const

export const tokens = { ink, white, sky, slate, accents, status, chat, fonts, type, radius, grid, motion }
export default tokens
