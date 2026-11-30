// BotSpace brand tokens. The one source for values shared by the marketing site, the marketing kit,
// creatives (OG images, Remotion videos) and, over time, the product kit.
// scripts/build.ts writes dist/theme.css (Tailwind v4 @theme) and dist/index.js from this file.
// Colours are Material 3 (https://m3.material.io/styles/color/system/overview), generated from one seed
// in src/seed.ts by scripts/scheme.ts. Never type a hex for a brand colour here: take it from the scheme.
// Rules (Mayur, 28-29 Nov 2026):
// - Ink is the primary colour: the dark scheme's surface, a blue-tinted black (#0F1417). The source colour
//   #1A1B1C is the seed only; flip `inkFrom` in src/seed.ts to use it as the black instead.
// - The M3 roles (m3Light, m3Dark) carry the docs' names, so `surface-container-high` means what M3 says.
//   M3's own `primary` role is the seed blue; main buttons and brand marks still use ink.
// - Sky is only for grid lines and the hero highlight.
// - The six accents are grounds for sections, tiles and images. They are never mapped to agent
//   roles or features. Use them freely for rhythm.
// - Status colours are for status only (resolved, pending, failed, info).
import { accentPalettes, m3Dark, m3Light, palettes } from "./scheme.ts"
export { accentPalettes, m3Dark, m3Light, palettes } from "./scheme.ts"
export type { M3Role } from "./scheme.ts"
import { inkFrom, seed } from "./seed.ts"
export { inkFrom, seed } from "./seed.ts"

const n = palettes.neutral
const nv = palettes["neutral-variant"]

/** Primary black. The dark scheme's surface (#0F1417), or the seed itself if src/seed.ts says so. */
export const ink = inkFrom === "seed" ? seed : m3Dark.surface
export const white = "#FFFFFF"

/** Brand sky (primary tone 90). Grid lines on ink and the hero highlight. Nothing else. */
export const sky = palettes.primary[90]

/** Cool blue-grey neutral ramp from the neutral and neutral-variant palettes. Replaces Tailwind's default slate. */
export const slate = {
  50: n[98],
  100: n[96],
  200: n[92],
  300: nv[90],
  400: nv[80],
  500: nv[60],
  600: nv[40],
  700: nv[30],
  800: nv[20],
  900: n[10],
} as const

const accent = (name: keyof typeof accentPalettes) => {
  const p = accentPalettes[name]
  return { base: p[40], field: p[80], onField: p[20], container: p[90] }
}

/**
 * The six accents, each a tonal palette from a hue in src/seed.ts.
 * `base` is tone 40 (the light-scheme role colour): grid tiles and marks.
 * `field` is tone 80 (the dark-scheme role colour): plain tile grounds (Mayur, 5 Oct 2026), and the body of every icon.
 * `onField` is tone 20 (the dark-scheme On colour, e.g. On Blue): the detail on `field`. Icons use field + onField on
 * every surface, light or dark (Mayur, 30 Nov 2026).
 * `container` is tone 90 (the Container colour): page sections and website tiles.
 */
export const accents = {
  blue: accent("blue"),
  yellow: accent("yellow"),
  magenta: accent("magenta"),
  green: accent("green"),
  purple: accent("purple"),
  rose: accent("rose"),
} as const
export type Accent = keyof typeof accents
export const accentNames = Object.keys(accents) as Accent[]

/** Status only: tone 90 fill, tone 30 text. Same values as the product kit, so a "Resolved" chip looks the same everywhere. */
export const status = {
  success: { fill: accentPalettes.success[90], text: accentPalettes.success[30] },
  warning: { fill: accentPalettes.warning[90], text: accentPalettes.warning[30] },
  info: { fill: accentPalettes.info[90], text: accentPalettes.info[30] },
  danger: { fill: m3Light["error-container"], text: m3Light["on-error-container"] },
} as const
export type Status = keyof typeof status

/** Material surfaces used by product imagery and tile grounds. Shorthands for the M3 surface roles. */
export const surface = {
  base: m3Light.surface, // chat area, panels
  container: m3Light["surface-container"], // app page canvas, the `surface` tile ground
  high: m3Light["surface-container-high"],
  highest: m3Light["surface-container-highest"],
  dim: m3Light["surface-dim"],
  outlineVariant: m3Light["outline-variant"],
  dark: n[10], // the `dark` tile ground
} as const

/**
 * Channel skins for customer-side phones, measured from bot.space tiles and the Lunch & Learn deck
 * (brand repo v2/reference/channels/skins.md, decisions of 5 Oct 2026). Native channel colours that are
 * not tokens live here and nowhere else. Never use Intercom's themes. Links and subtitles are the native
 * hue darkened (or lightened on dark) just enough to pass WCAG AA on the surface they sit on.
 */
export const skins = {
  whatsapp: {
    wallpaper: "#EAE6E0", header: "#EAE6E0", divider: "#CCD2D0",
    customer: "#DCF6C5", customerText: "#102210", // outgoing (the customer's phone)
    business: "#FFFFFF", businessText: "#1A1C1B",
    link: "#117DAC", name: "#1A1A18", subtitle: "#484844",
  },
  instagram: {
    wallpaper: "#FFFFFF", header: "#FFFFFF", divider: "#E1E1E1",
    customer: "#804D7A", customerText: "#FFFFFF",
    business: "#E5E8ED", businessText: "#181C1F", chip: "#D7DADF",
    link: "#0160A0", name: "#1A1B1C", subtitle: "#61676D",
  },
  /** Proposed: maps each light role to its dark-scheme token. Not in any shipped BotSpace image yet. */
  "instagram-dark": {
    wallpaper: "#0F1417", header: "#0F1417", divider: "#262B2E",
    customer: "#804D7A", customerText: "#FFFFFF",
    business: "#262B2E", businessText: "#DFE3E7", chip: "#353A3D",
    link: "#33ACFD", name: "#DFE3E7", subtitle: "#8B9297",
  },
  webchat: {
    wallpaper: "#FFFFFF", header: "#FFFFFF", divider: "#C4C7CB",
    customer: "#181C1F", customerText: "#FFFFFF",
    business: "#E5E8ED", businessText: "#181C1F", chip: "#FFFFFF", chipBorder: "#E0E0E0",
    link: "#1E6586", name: "#1A1B1C", subtitle: "#41484D",
  },
  email: {
    wallpaper: "#FFFFFF", header: "#FFFFFF", divider: "#C2C6C9",
    customer: "#FFFFFF", customerText: "#1A1B1C",
    business: "#FFFFFF", businessText: "#1A1B1C",
    link: "#1E6586", name: "#1A1B1C", subtitle: "#41484D",
  },
} as const
export type Skin = keyof typeof skins

/** The soft white frame around product on a tile, and the phone bezel. */
export const frame = {
  width: 7.2, // px at the 540 tile
  light: "rgba(255,255,255,0.715)",
  painting: "rgba(255,255,255,0.80)", // on paintings and the surface ground
  soft: "rgba(255,255,255,0.12)", // dark product UI on dark grounds
  bezel: "rgba(255,255,255,0.70)",
} as const

/** Figma corner smoothing 100%: corner-shape superellipse(2.29) at 2.21x the Figma radius. */
export const corner = { shape: "superellipse(2.29)", scale: 2.21 } as const

/** The Ghibli painting library and each painting's default focus. Files: @botspace/marketing/paintings/<name>.webp */
export const paintings = {
  "flower-shop": "40% 50%",
  "cherry-street": "55% 50%",
  "mountain-meadow": "50% 30%",
  "bee-meadow": "50% 50%",
} as const
export type Painting = keyof typeof paintings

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

/**
 * The brand grid. One cell size everywhere, so grids line up across sections and images.
 * 50px cell, 2px lines (Mayur, 5 Oct 2026). On tiles, lines and stars are one colour: the ground +20 per
 * RGB channel on grid-* grounds, +12 on dark. The anchor crossing is (44.9, 51.7) on a 540 tile.
 */
export const grid = {
  cell: "50px",
  line: "2px",
  anchor: [44.9, 51.7],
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

export const tokens = { ink, white, sky, slate, accents, surface, m3Light, m3Dark, palettes, accentPalettes, skins, frame, corner, paintings, status, chat, fonts, type, radius, grid, motion }
export default tokens
