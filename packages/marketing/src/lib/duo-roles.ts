// Icon layer colours for the BotSpace accents, from the accent role tokens in @botspace/tokens.
// One pair on every surface, light or dark (Mayur, 30 Nov 2026): the body is the accent's dark-scheme colour
// (`field`, e.g. Blue) and the detail its dark-scheme On colour (`onField`, e.g. On Blue). Role colours only,
// never tonal steps. `mode` is kept for the ground the icon sits on, and for ink.
// Accents are grounds and icon colours only. A colour never stands for an agent or a role.

import { accents, palettes } from "@botspace/tokens"

export type Roles = { container: string; onContainer: string }
export type Swatch = { id: string; label: string; base: string; light: Roles; dark: Roles }

type Tones = Record<number, string>
const nv = palettes["neutral-variant"] as Tones
const accent = (id: keyof typeof accents, label: string): Swatch => {
  const a = accents[id]
  const pair = { container: a.field, onContainer: a.onField }
  return { id, label, base: a.base, light: pair, dark: pair }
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
