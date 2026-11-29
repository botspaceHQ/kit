// Drawing kit for BotSpace icons: solid duotone. icons/README.md has the full spec.
// An icon is an ordered list of parts, each on the light layer (the body) or the dark layer (the
// accent). scripts/draw-icons.ts renders definitions to icons/svg/<id>.svg. Drawn SVGs from Figma
// can sit next to them in icons/svg as long as they follow the same two colours.

export const LIGHT = "#C1C7CE"
export const DARK = "#1A1B1C"

/** Spec values on the 48 grid. */
export const SPEC = {
  canvas: 48,
  square: 40, // squares sit at 4..44
  circle: 21, // circle radius, centred
  wide: [40, 32], // landscape keyline at (4, 8)
  tall: [32, 40], // portrait keyline at (8, 4)
  radius: { large: 6, medium: 4 }, // shapes >= 32 px / 16-31 px; smaller shapes are pills
  pill: 5, // detail pill height
  dot: 3, // detail dot radius
  stroke: 5, // line objects (handles, bands)
  glyph: 6, // action marks (check, arrow, plus) on a container
  badge: { cx: 37, cy: 37, r: 9, cut: 12, glyph: 3.5 },
  tilt: -15, // degrees, only for things that ring or move
} as const

export type Part =
  | { layer: "l" | "d"; d: string; w?: undefined; round?: number }
  | { layer: "l" | "d"; d: string; w: number }
export type Badge =
  | "plus" | "minus" | "check" | "close" | "clock" | "lock" | "back" | "forward" | "heart" | "star" | "coin"
  // Modifiers: a bare dark glyph in the corner, cut out of the body without a disc.
  | "search" | "edit" | "settings" | "up" | "down"
export type Icon = {
  id: string
  name?: string
  tags?: string[]
  category?: string
  sub?: string
  parts: Part[]
  transform?: string
  /** Also ship it in the @botspace/marketing package as a DuoIcon (website and dashboard menus). */
  site?: boolean
  /** Default accent for a site icon: decoration only, it never stands for an agent or role. */
  accent?: "ink" | "blue" | "yellow" | "magenta" | "green" | "purple" | "rose"
  /** Variants: each badge makes a copy `<id>-<badge>` with the badge in the corner. */
  badges?: Partial<Record<Badge, { name: string; tags?: string[] }>>
}

/** Filled shape. `round` softens sharp corners by stroking the shape in its own colour. */
export const L = (d: string, round?: number): Part => ({ layer: "l", d, round })
export const D = (d: string, round?: number): Part => ({ layer: "d", d, round })
/** Round-capped stroke. */
export const LS = (d: string, w: number = SPEC.stroke): Part => ({ layer: "l", d, w })
export const DS = (d: string, w: number = SPEC.stroke): Part => ({ layer: "d", d, w })

const f = (n: number) => +n.toFixed(2)

export const rr = (x: number, y: number, w: number, h: number, r: number) => {
  r = Math.min(r, w / 2, h / 2)
  return `M${f(x + r)} ${f(y)}h${f(w - 2 * r)}a${f(r)} ${f(r)} 0 0 1 ${f(r)} ${f(r)}v${f(h - 2 * r)}a${f(r)} ${f(r)} 0 0 1 ${f(-r)} ${f(r)}h${f(-(w - 2 * r))}a${f(r)} ${f(r)} 0 0 1 ${f(-r)} ${f(-r)}v${f(-(h - 2 * r))}a${f(r)} ${f(r)} 0 0 1 ${f(r)} ${f(-r)}z`
}
export const ci = (cx: number, cy: number, r: number) => `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0z`
/** Detail pill, SPEC.pill tall unless given. */
export const pill = (x: number, y: number, w: number, h: number = SPEC.pill) => rr(x, y, w, h, h / 2)
export const dot = (cx: number, cy: number, r: number = SPEC.dot) => ci(cx, cy, r)

export const star = (cx: number, cy: number, R: number, r: number, n = 5) =>
  "M" +
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI / n) * i - Math.PI / 2
    const rad = i % 2 ? r : R
    return `${f(cx + rad * Math.cos(a))} ${f(cy + rad * Math.sin(a))}`
  }).join("L") +
  "z"

/** Four-point sparkle with concave sides. */
export const sparkle = (cx: number, cy: number, R: number) => {
  const k = R * 0.24
  const p = (x: number, y: number) => `${f(x)} ${f(y)}`
  return `M${p(cx, cy - R)}C${p(cx + k, cy - k)} ${p(cx + k, cy - k)} ${p(cx + R, cy)}C${p(cx + k, cy + k)} ${p(cx + k, cy + k)} ${p(cx, cy + R)}C${p(cx - k, cy + k)} ${p(cx - k, cy + k)} ${p(cx - R, cy)}C${p(cx - k, cy - k)} ${p(cx - k, cy - k)} ${p(cx, cy - R)}z`
}

/** Gear outline with flat teeth; pass round to soften. */
export const gear = (cx: number, cy: number, R: number, r: number, teeth = 8) => {
  const pts: string[] = []
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * step - Math.PI / 2
    for (const [da, rad] of [[-0.5, r], [-0.22, r], [-0.16, R], [0.16, R], [0.22, r], [0.5, r]] as const) {
      const t = a + da * step
      pts.push(`${f(cx + rad * Math.cos(t))} ${f(cy + rad * Math.sin(t))}`)
    }
  }
  return "M" + pts.join("L") + "z"
}

/** Badge glyphs, drawn in the light colour on a dark disc at SPEC.badge. */
const B = SPEC.badge
export const badgeGlyph: Record<Exclude<Badge, Modifier>, Part[]> = {
  plus: [LS(`M${B.cx - 4} ${B.cy}h8M${B.cx} ${B.cy - 4}v8`, B.glyph)],
  minus: [LS(`M${B.cx - 4} ${B.cy}h8`, B.glyph)],
  check: [LS(`M${B.cx - 4.2} ${B.cy + 0.2}l2.8 2.8 5.4-5.6`, B.glyph)],
  close: [LS(`M${B.cx - 3.2} ${B.cy - 3.2}l6.4 6.4M${B.cx + 3.2} ${B.cy - 3.2}l-6.4 6.4`, B.glyph)],
  clock: [LS(`M${B.cx} ${B.cy - 4.5}V${B.cy}l3 2.2`, 3)],
  lock: [L(rr(B.cx - 4.5, B.cy - 1, 9, 6.5, 1.8)), LS(`M${B.cx - 2.4} ${B.cy - 1}v-1.4a2.4 2.4 0 0 1 4.8 0V${B.cy - 1}`, 2)],
  back: [LS(`M${B.cx + 4} ${B.cy}h-7.5M${B.cx - 0.5} ${B.cy - 3.5}l-3.5 3.5 3.5 3.5`, 3)],
  forward: [LS(`M${B.cx - 4} ${B.cy}h7.5M${B.cx + 0.5} ${B.cy - 3.5}l3.5 3.5-3.5 3.5`, 3)],
  heart: [L(`M${B.cx} ${B.cy + 4.6}s-5-3.2-5-6.6a2.8 2.8 0 0 1 5-1.7 2.8 2.8 0 0 1 5 1.7c0 3.4-5 6.6-5 6.6z`)],
  star: [L(star(B.cx, B.cy, 5.2, 2.4), 1.2)],
  coin: [LS(ci(B.cx, B.cy, 3.4), 2.8)],
}

/** Modifiers sit in the same corner as badges but have no disc: the glyph itself is dark and a
 * 3 px cut follows its outline. Use them for the action done to the object (find, edit, set up,
 * move up or down). */
export type Modifier = "search" | "edit" | "settings" | "up" | "down"
export const modifierGlyph: Record<Modifier, Part[]> = {
  search: [D(ci(35, 35, 7.5)), L(ci(35, 35, 3.6)), DS("M40.5 40.5 44 44", 5)],
  edit: [DS("M31.5 42.5 42.5 31.5", 6.5), D("M28.4 45.6l1.2-5.6 4.4 4.4z", 1)],
  settings: [D(gear(37, 37, 9, 6.6, 8), 1.2), L(ci(37, 37, 2.8))],
  up: [DS("M37 44.5V30.5M31 36.5l6-6 6 6", 5)],
  down: [DS("M37 29.5v14M31 37.5l6 6 6-6", 5)],
}
export const isModifier = (b: Badge): b is Modifier => b in modifierGlyph
