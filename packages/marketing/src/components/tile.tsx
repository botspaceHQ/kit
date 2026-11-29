import { Children, isValidElement, type CSSProperties, type ReactNode } from "react"
import { accents, frame as F, grid as G, paintings, surface, type Accent, type Painting } from "@botspace/tokens"
import { cx } from "../lib/cx.ts"

/*
 * The tile: the canvas every product visual sits on (brand v2, locked 5 Oct 2026).
 * It is drawn at a fixed design size (540 x 540 by default) and scales to its container with pure CSS,
 * so it is server-safe, renders the same in a Remotion frame, and its grid lines up with the brand grid.
 *
 *   dark            near-black #181C1F, grid and stars: the home look
 *   grid-<accent>   accent role colour, grid and stars
 *   <accent>        accent field colour, plain, no grid
 *   surface         Surface Container, plain: for white UI, always with a frame
 *   ghibli          one painting, no grid
 *
 * Stars sit on grid crossings, at most one on each side, at repeatable random spots (the seed), and
 * never touch the product: every direct child with x, y, w props (Frame, Phone) is kept clear.
 */

export type Ground = "dark" | "surface" | "ghibli" | Accent | `grid-${Accent}`
export type Rect = { x: number; y: number; w: number; h?: number }

const STAR = { ratio: 0.659, clearance: 24, edge: 26 }
const STAR_PATH =
  "M50 0C53 0 54.5 0 57.8 4.7C61.8 10.4 66.4 27.9 69.2 30.8C72.1 33.6 89.6 38.2 95.3 42.2C100 45.5 100 47 100 50C100 53 100 54.5 95.3 57.8C89.6 61.8 72.1 66.4 69.2 69.2C66.4 72.1 61.8 89.6 57.8 95.3C54.5 100 53 100 50 100C47 100 45.5 100 42.2 95.3C38.2 89.6 33.6 72.1 30.8 69.2C27.9 66.4 10.4 61.8 4.7 57.8C0 54.5 0 53 0 50C0 47 0 45.5 4.7 42.2C10.4 38.2 27.9 33.6 30.8 30.8C33.6 27.9 38.2 10.4 42.2 4.7C45.5 0 47 0 50 0Z"

const shift = (hex: string, d: number) =>
  "#" + [1, 3, 5].map((i) => Math.max(0, Math.min(255, parseInt(hex.slice(i, i + 2), 16) + d)).toString(16).padStart(2, "0")).join("")

type GroundSpec = { bg: string; line?: string; grid: boolean; dark: boolean; frame: string }

export function groundSpec(ground: Ground): GroundSpec {
  if (ground === "dark") return { bg: surface.dark, line: shift(surface.dark, 12), grid: true, dark: true, frame: F.light }
  if (ground === "surface") return { bg: surface.container, grid: false, dark: false, frame: F.painting }
  if (ground === "ghibli") return { bg: surface.container, grid: false, dark: false, frame: F.painting }
  if (ground.startsWith("grid-")) {
    const a = accents[ground.slice(5) as Accent]
    return { bg: a.base, line: shift(a.base, 20), grid: true, dark: true, frame: F.light }
  }
  return { bg: accents[ground as Accent].field, grid: false, dark: false, frame: F.light }
}

/** Repeatable randomness: the same seed always gives the same stars. */
function rng(seed: string) {
  let h = 1779033703 ^ seed.length
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

export function placeStars(W: number, H: number, solids: Rect[], seed: string, cell = 50) {
  const [ax, ay] = G.anchor
  const ox = ax % cell
  const oy = ay % cell
  const size = STAR.ratio * cell
  const half = size / 2
  const c = half + STAR.clearance
  const left: [number, number][] = []
  const right: [number, number][] = []
  for (let x = ox; x <= W; x += cell)
    for (let y = oy; y <= H; y += cell) {
      if (x - half < STAR.edge || y - half < STAR.edge || x + half > W - STAR.edge || y + half > H - STAR.edge) continue
      if (solids.some((s) => x + c > s.x && x - c < s.x + s.w && y + c > s.y && y - c < s.y + (s.h ?? H - s.y))) continue
      ;(x < W / 2 ? left : right).push([x, y])
    }
  const rand = rng(seed)
  const pick = (l: [number, number][]) => (l.length ? [l[Math.floor(rand() * l.length)]] : [])
  return { size, stars: [...pick(left), ...pick(right)] }
}

function solidsOf(children: ReactNode): Rect[] {
  const out: Rect[] = []
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return
    const p = child.props as Partial<Rect> & { solid?: boolean }
    if (p.solid === false) return
    if (typeof p.x === "number" && typeof p.y === "number" && typeof p.w === "number") out.push({ x: p.x, y: p.y, w: p.w, h: p.h })
  })
  return out
}

/** A painting file: a URL, or an image import object such as Next's StaticImageData ({ src, width, height }). */
export type PaintingSrc = string | { src: string }

export type TileProps = {
  ground: Ground
  /** Painting for the ghibli ground: a library name (sets the focus; pair it with `paintingSrc`), or any image URL. */
  painting?: Painting | (string & {})
  /** The painting file: a URL, or the import of @botspace/marketing/paintings/<name>.webp (a string or a { src } object). */
  paintingSrc?: PaintingSrc
  /** CSS background-position for the painting. */
  focus?: string
  /** Design size. 540 x 540 square; 540 x 675 for LinkedIn portrait. */
  width?: number
  height?: number
  seed?: string
  stars?: boolean
  /** Extra areas to keep stars away from, beyond children with x, y, w. */
  clear?: Rect[]
  /** Product: Frame, Phone, or anything absolutely placed in design px. */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

export function Tile({
  ground,
  painting = "flower-shop",
  paintingSrc,
  focus,
  width: W = 540,
  height: H = 540,
  seed,
  stars = true,
  clear = [],
  children,
  className,
  style,
}: TileProps) {
  const g = groundSpec(ground)
  const cell = parseFloat(G.cell)
  const line = parseFloat(G.line)
  const [ax, ay] = G.anchor
  const inner: CSSProperties = {
    position: "absolute",
    left: 0,
    top: 0,
    width: W,
    height: H,
    transformOrigin: "0 0",
    // A unitless ratio from two lengths, in pure CSS: the tile scales to its container.
    scale: `tan(atan2(100cqw, ${W}px))`,
    backgroundColor: g.bg,
    ["--bs-frame" as string]: g.frame,
  }
  if (ground === "ghibli") {
    // A library name alone is not a URL: without a file the ground shows its flat colour.
    const src = typeof paintingSrc === "object" ? paintingSrc.src : (paintingSrc ?? (/[/.:]/.test(painting) ? painting : undefined))
    if (src) inner.backgroundImage = `url("${src}")`
    inner.backgroundSize = "cover"
    inner.backgroundPosition = focus ?? (paintings as Record<string, string>)[painting] ?? "50% 50%"
  } else if (g.grid) {
    inner.backgroundImage = `linear-gradient(${g.line} ${line}px, transparent ${line}px), linear-gradient(90deg, ${g.line} ${line}px, transparent ${line}px)`
    inner.backgroundSize = `${cell}px ${cell}px`
    inner.backgroundPosition = `${(ax % cell) - line / 2}px ${(ay % cell) - line / 2}px`
  }
  const placed = g.grid && stars ? placeStars(W, H, [...solidsOf(children), ...clear], seed ?? ground, cell) : null
  return (
    <div
      className={cx("relative isolate w-full overflow-hidden", className)}
      style={{ containerType: "inline-size", aspectRatio: `${W} / ${H}`, ...style }}
      data-ground={ground}
      data-dark={g.dark || undefined}
    >
      <div style={inner}>
        {placed?.stars.map(([x, y]) => (
          <svg
            key={`${x}-${y}`}
            aria-hidden
            viewBox="0 0 100 100"
            style={{ position: "absolute", left: x - placed.size / 2, top: y - placed.size / 2, width: placed.size, height: placed.size }}
          >
            <path d={STAR_PATH} fill={g.line} />
          </svg>
        ))}
        {children}
      </div>
    </div>
  )
}

/**
 * The soft white frame around a product window on a tile. Light UI gets the light frame; dark UI
 * gets `soft`. Corners are Figma-smoothed. Place it in design px.
 */
export function Frame({
  x,
  y,
  w,
  h,
  variant = "auto",
  radius = 20,
  surface: bg = "#FFFFFF",
  children,
  className,
}: Rect & {
  variant?: "auto" | "soft" | "none"
  /** Figma radius of the outer frame. */
  radius?: number
  /** Fill of the window inside the frame. */
  surface?: string
  children?: ReactNode
  className?: string
  /** Set false to let stars sit behind it. */
  solid?: boolean
}) {
  const pad = variant === "none" ? 0 : F.width
  return (
    <div
      className={cx("smooth absolute", className)}
      style={{
        left: x,
        top: y,
        width: w,
        height: h,
        padding: pad,
        background: variant === "soft" ? F.soft : variant === "none" ? "transparent" : "var(--bs-frame)",
        ["--r" as string]: `${radius}px`,
      }}
    >
      <div className="smooth relative h-full w-full overflow-hidden" style={{ background: bg, ["--r" as string]: `${Math.max(radius - 3.3, 4)}px` }}>
        {children}
      </div>
    </div>
  )
}
