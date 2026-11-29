// Icon layer colours for the BotSpace accents, read from the tonal palettes in @botspace/tokens.
// Light ground: the body takes the container role (tone 90) and the detail its on-container (tone 10).
// Dark ground: the body takes tone 60 and the detail tone 95, so the detail layer is the brightest and
// parts that sit straight on the ground (an arrow, a handle) never sink into it (Mayur, 30 Nov).
// Accents are grounds and icon colours only. A colour never stands for an agent or a role.

import { accentPalettes, palettes } from "@botspace/tokens"

export type Roles = { container: string; onContainer: string }
export type Swatch = { id: string; label: string; base: string; light: Roles; dark: Roles }

type Tones = Record<number, string>
const roles = (p: Tones) => ({ light: { container: p[90], onContainer: p[10] }, dark: { container: p[60], onContainer: p[95] } })
const nv = palettes["neutral-variant"] as Tones
const accent = (id: keyof typeof accentPalettes, label: string): Swatch => {
  const p = accentPalettes[id] as Tones
  return { id, label, base: p[40], ...roles(p) }
}

/** Ink is the neutral pair (the source colours of the icon files); the rest are the brand accents. */
export const swatches: Swatch[] = [
  { id: "ink", label: "Ink", base: "#1A1B1C", light: { container: nv[80], onContainer: "#1A1B1C" }, dark: { container: nv[60], onContainer: nv[95] } },
  accent("blue", "Blue"),
  accent("yellow", "Yellow"),
  accent("magenta", "Magenta"),
  accent("green", "Green"),
  accent("purple", "Purple"),
  accent("rose", "Rose"),
]

export type Mode = "light" | "dark"
export const ground = { light: "#FFFFFF", dark: "#181C1F" }

export type DuoAccent = "ink" | "blue" | "yellow" | "magenta" | "green" | "purple" | "rose"
/** Light and dark layer colours for an accent in a scheme. */
export function duoColors(accent: DuoAccent, mode: Mode = "light"): { light: string; dark: string } {
  const s = swatches.find((x) => x.id === accent) ?? swatches[0]
  return { light: s[mode].container, dark: s[mode].onContainer }
}
