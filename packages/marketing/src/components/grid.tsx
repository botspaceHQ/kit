import type { ComponentProps } from "react"
import { cx } from "../lib/cx.ts"

/**
 * The perspective grid floor behind the hero: sky lines on ink, receding to a horizon glow.
 * Place it inside a relative, overflow-hidden ink ground. The lines drift toward the viewer;
 * under reduced motion they stand still.
 */
export function GridFloor({ className, glow = true, drift = true }: { className?: string; glow?: boolean; drift?: boolean }) {
  return (
    <div aria-hidden className={cx("pointer-events-none absolute inset-x-0 bottom-0 h-[62%]", className)}>
      {/* The horizon glow straddles the top edge, so it fades both ways instead of ending in a line. */}
      {glow && (
        <div className="absolute inset-x-0 top-0 h-48 -translate-y-1/2 bg-[radial-gradient(45%_50%_at_50%_50%,rgb(197_231_255/0.2),transparent)]" />
      )}
      <div className="absolute inset-0 overflow-hidden [perspective:520px] [perspective-origin:50%_0%]">
        <div
          className={cx(
            "absolute -inset-x-[60%] top-0 h-[220%] origin-top bg-grid grid-on-ink [transform:rotateX(64deg)]",
            "[mask-image:linear-gradient(to_bottom,transparent,black_22%,black)]",
            drift && "motion-safe:animate-grid-drift"
          )}
        />
      </div>
    </div>
  )
}

/** A flat grid ground. For image frames only: never put copy on it. */
export function GridField({ onInk, className, ...props }: ComponentProps<"div"> & { onInk?: boolean }) {
  return <div aria-hidden className={cx("pointer-events-none absolute inset-0 bg-grid", onInk ? "grid-on-ink" : "grid-on-accent", className)} {...props} />
}
