// Material colour roles for the BotSpace accents, generated from the tone-40 base in
// @botspace/tokens with @material/material-color-utilities
// TonalPalette. Light: container = tone 90, onContainer = tone 10. Dark: container = tone 30,
// onContainer = tone 90. The light containers match the tokens exactly.
// Accents are grounds and icon colours only. A colour never stands for an agent or a role.

export type Roles = { container: string; onContainer: string }
export type Swatch = { id: string; label: string; base: string; light: Roles; dark: Roles }

export const swatches: Swatch[] = [
  { id: "ink", label: "Ink", base: "#1A1B1C", light: { container: "#C1C7CE", onContainer: "#1A1B1C" }, dark: { container: "#41484D", onContainer: "#F0F4F8" } },
  { id: "blue", label: "Blue", base: "#465D91", light: { container: "#D9E2FF", onContainer: "#001944" }, dark: { container: "#2E4578", onContainer: "#D9E2FF" } },
  { id: "yellow", label: "Yellow", base: "#616118", light: { container: "#E8E78F", onContainer: "#1D1D00" }, dark: { container: "#494900", onContainer: "#E8E78F" } },
  { id: "magenta", label: "Magenta", base: "#804D7A", light: { container: "#FFD7F5", onContainer: "#340833" }, dark: { container: "#653561", onContainer: "#FFD7F5" } },
  { id: "green", label: "Green", base: "#1E6B4F", light: { container: "#A7F2CF", onContainer: "#002115" }, dark: { container: "#005139", onContainer: "#A7F2CF" } },
  { id: "purple", label: "Purple", base: "#6A548D", light: { container: "#ECDCFF", onContainer: "#240E45" }, dark: { container: "#513C73", onContainer: "#ECDCFF" } },
  { id: "rose", label: "Rose", base: "#8C4A5D", light: { container: "#FFD9E1", onContainer: "#3A071B" }, dark: { container: "#703346", onContainer: "#FFD9E1" } },
]

export type Mode = "light" | "dark"
export const ground = { light: "#FFFFFF", dark: "#181C1F" }

export type DuoAccent = "ink" | "blue" | "yellow" | "magenta" | "green" | "purple" | "rose"
/** Light and dark layer colours for an accent in a scheme. */
export function duoColors(accent: DuoAccent, mode: Mode = "light"): { light: string; dark: string } {
  const s = swatches.find((x) => x.id === accent) ?? swatches[0]
  return { light: s[mode].container, dark: s[mode].onContainer }
}
