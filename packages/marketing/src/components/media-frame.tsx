import type { ReactNode } from "react"
import type { Accent } from "@botspace/tokens"
import { cx } from "../lib/cx.ts"
import { accentBg } from "../lib/tones.ts"
import { GridField } from "./grid.tsx"
import { Sparkle } from "./sparkle.tsx"

const aspects = { square: "aspect-square", wide: "aspect-[16/10]", tall: "aspect-[4/5]", auto: "" }

/**
 * An accent ground with the brand grid and sparkles that holds an image: a product shot, a phone,
 * a painted illustration. Images and product UI only. Copy goes outside the frame (see AccentTile).
 */
export function MediaFrame({
  accent = "blue",
  grid = true,
  sparkles = true,
  aspect = "wide",
  children,
  className,
}: {
  accent?: Accent
  grid?: boolean
  sparkles?: boolean
  aspect?: keyof typeof aspects
  /** An <img>, a PhoneFrame, an illustration, StatChips. Not text. */
  children?: ReactNode
  className?: string
}) {
  return (
    <div className={cx("relative isolate flex items-center justify-center overflow-hidden rounded-tile", accentBg[accent], aspects[aspect], className)}>
      {grid && <GridField className="-z-10 [mask-image:radial-gradient(80%_80%_at_50%_50%,black,transparent)]" />}
      {sparkles && (
        <>
          <Sparkle size={22} twinkle className="absolute top-[12%] left-[10%] -z-10 text-white" />
          <Sparkle size={14} twinkle className="absolute right-[14%] bottom-[18%] -z-10 text-white [animation-delay:1.2s]" />
          <Sparkle size={10} className="absolute top-[22%] right-[22%] -z-10 text-ink/30" />
        </>
      )}
      {children}
    </div>
  )
}

/** Places a child at a corner of a MediaFrame, floating gently. For StatChips. */
export function Float({
  at = "top-right",
  children,
  delay = 0,
}: {
  at?: "top-left" | "top-right" | "bottom-left" | "bottom-right"
  children: ReactNode
  /** Seconds, to offset several floats. */
  delay?: number
}) {
  const pos = {
    "top-left": "top-[8%] left-[6%]",
    "top-right": "top-[10%] right-[6%]",
    "bottom-left": "bottom-[10%] left-[6%]",
    "bottom-right": "bottom-[8%] right-[6%]",
  }[at]
  return (
    <div className={cx("absolute z-10 motion-safe:animate-float", pos)} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  )
}
