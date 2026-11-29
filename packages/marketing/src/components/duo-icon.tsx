import { duoIcons, type DuoIconName, type DuoPart } from "../lib/duo-icons.gen.ts"
import { duoColors, type DuoAccent, type Mode } from "../lib/duo-roles.ts"

export type DuoIconProps = {
  name: DuoIconName
  /** Brand accent: the light layer takes its container role, the dark layer its on-container role. */
  accent?: DuoAccent
  /** Colour scheme of the ground the icon sits on. */
  mode?: Mode
  size?: number
  /** Override the layer colours, for example with CSS variables. */
  light?: string
  dark?: string
  /** Accessible name. Without it the icon is decorative. */
  title?: string
  className?: string
}

/** BotSpace solid duotone icon (product and channel set). Server-component safe. */
export function DuoIcon({ name, accent = "ink", mode = "light", size = 24, light, dark, title, className }: DuoIconProps) {
  const c = duoColors(accent, mode)
  const col = { l: light ?? c.light, d: dark ?? c.dark }
  const icon = duoIcons[name] as { t?: string; p: readonly DuoPart[] }
  const paths = icon.p.map(([layer, d, w, round], i) =>
    w ? (
      <path key={i} d={d} stroke={col[layer]} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path key={i} d={d} fill={col[layer]} {...(round ? { stroke: col[layer], strokeWidth: round, strokeLinejoin: "round" as const } : {})} />
    ),
  )
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      className={className}
      style={{ flexShrink: 0 }}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      {icon.t ? <g transform={icon.t}>{paths}</g> : paths}
    </svg>
  )
}
