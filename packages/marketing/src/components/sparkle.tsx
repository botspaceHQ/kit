import type { CSSProperties } from "react"
import type { Accent } from "@botspace/tokens"
import { cx } from "../lib/cx.ts"
import { accentMark } from "../lib/tones.ts"

/** The four-point sparkle from the brand images. Decorative only. */
export function Sparkle({
  accent,
  size = 20,
  twinkle = false,
  className,
  style,
}: {
  /** Colour. Leave empty to use currentColor. */
  accent?: Accent
  size?: number
  twinkle?: boolean
  className?: string
  style?: CSSProperties
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={style}
      className={cx("shrink-0", accent && accentMark[accent], twinkle && "motion-safe:animate-twinkle", className)}
    >
      <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  )
}
