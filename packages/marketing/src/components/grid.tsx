import type { ComponentProps, CSSProperties } from "react"
import { sky } from "@botspace/tokens"
import { cx } from "../lib/cx.ts"

export { PerspectiveGrid, PerspectiveGrid as GridFloor, type PerspectiveGridProps } from "./perspective-grid.tsx"

/**
 * The flat section grid, ported from the Framer draft: sky lines, 1 px, at 0.28, in 60 px cells
 * (48 px below 1200 px wide, 28 px below 810 px). A mask fades it, not a colour overlay, so it
 * melts into whatever surface is behind it. It fills its relative parent. Imagery only: never put
 * copy on it. Server-component safe.
 */
export function FlatGrid({
  lineColor = sky,
  lineOpacity = 0.28,
  thickness = 1,
  fadeTop = 45,
  fadeBottom = 100,
  radial = false,
  className,
  style,
}: {
  lineColor?: string
  lineOpacity?: number
  thickness?: number
  /** The grid is fully visible from here, in % of the height. */
  fadeTop?: number
  /** The grid fades out from here to the bottom, in % of the height. */
  fadeBottom?: number
  /** Fade to every edge from the middle, for a grid behind one object inside a section. */
  radial?: boolean
  className?: string
  style?: CSSProperties
}) {
  return (
    <div
      aria-hidden
      className={cx("bs-flat-grid pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={
        {
          "--fg-color": lineColor,
          "--fg-w": `${thickness}px`,
          "--fg-mask": radial
            ? "radial-gradient(closest-side, black 45%, transparent)"
            : `linear-gradient(to bottom, transparent 0%, black ${fadeTop}%, black ${fadeBottom}%, transparent 100%)`,
          opacity: lineOpacity,
          ...style,
        } as CSSProperties
      }
    />
  )
}

/** The tile grid ground (50 px cells, 2 px lines). For image frames and tiles only: never put copy on it. */
export function GridField({ onInk, className, ...props }: ComponentProps<"div"> & { onInk?: boolean }) {
  return <div aria-hidden className={cx("pointer-events-none absolute inset-0 bg-grid", onInk ? "grid-on-ink" : "grid-on-accent", className)} {...props} />
}
