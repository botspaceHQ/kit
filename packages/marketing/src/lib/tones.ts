import type { Accent } from "@botspace/tokens"

// Static class maps. Tailwind finds classes by scanning files, so never build them from strings.

/** Flat accent grounds. Text on them is ink. */
export const accentBg: Record<Accent, string> = {
  blue: "bg-blue-container",
  yellow: "bg-yellow-container",
  magenta: "bg-magenta-container",
  green: "bg-green-container",
  purple: "bg-purple-container",
  rose: "bg-rose-container",
}

/** Accent role colours, for sparkles and small marks. */
export const accentMark: Record<Accent, string> = {
  blue: "text-blue",
  yellow: "text-yellow",
  magenta: "text-magenta",
  green: "text-green",
  purple: "text-purple",
  rose: "text-rose",
}

export type Tone = "white" | "slate" | "ink" | Accent

export const toneBg: Record<Tone, string> = {
  white: "bg-white text-ink",
  slate: "bg-slate-100 text-ink",
  ink: "bg-ink text-white",
  ...Object.fromEntries(Object.entries(accentBg).map(([k, v]) => [k, `${v} text-ink`])),
} as Record<Tone, string>
