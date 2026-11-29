// The inputs to the BotSpace colour system. Everything else is generated from these.
// The system is Material 3 (https://m3.material.io/styles/color/system/overview), built with
// @material/material-color-utilities. scripts/scheme.ts reads this file and writes src/scheme.ts.
// Change a value here, run `npm run build -w @botspace/tokens`, and every role, ramp and accent follows.
// This is the system behind colors.bot.space and the Framer site: regenerating from these inputs gives
// every one of their scheme colours exactly (checked 29 Nov 2026).

/**
 * The source colour. Tonal Spot keeps only its hue (236°, a faint blue) and sets the strength itself,
 * so this near-black still gives the sky-blue primary and the blue-tinted neutrals.
 */
export const seed = "#1A1B1C"

/**
 * Where the on-screen black (ink) comes from. "dark-surface" is the dark scheme's surface, #0F1417,
 * the tinted black on Framer (Mayur, 29 Nov 2026). "seed" uses the source colour itself, #1A1B1C.
 */
export const inkFrom: "dark-surface" | "seed" = "dark-surface"

/** Material scheme variant and contrast level (0 is standard, 0.5 medium, 1 high). */
export const variant = "tonalSpot"
export const contrast = 0

/** Chroma for every accent palette. Matches Tonal Spot's primary, so accents sit at the same strength. */
export const accentChroma = 36

/**
 * Accents, as in Material Theme Builder's custom colours. Each becomes a full tonal palette at
 * `accentChroma`. `hue` is the raw HCT hue; `harmonize: true` turns it toward the source colour by up
 * to 15° (Material's Blend.harmonize), as the "H" accents on colors.bot.space do.
 * The first six are the brand accents; success, warning and info are status only.
 * Danger uses the scheme's own error palette.
 */
export const accentSources = {
  blue: { hue: 282.75, harmonize: true },
  yellow: { hue: 111.1, harmonize: false },
  magenta: { hue: 334.4, harmonize: false },
  green: { hue: 152.5, harmonize: true },
  purple: { hue: 304.5, harmonize: false },
  rose: { hue: 2.3, harmonize: false },
  success: { hue: 142.2, harmonize: false },
  warning: { hue: 52.2, harmonize: false },
  info: { hue: 197.55, harmonize: true },
} as const
