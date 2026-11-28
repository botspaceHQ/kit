import type { ReactNode } from "react"
import type { Accent } from "@botspace/tokens"
import { cx } from "../lib/cx.ts"
import { accentBg } from "../lib/tones.ts"
import { MediaFrame } from "./media-frame.tsx"

/**
 * A feature tile: an image on the grid above, copy on flat accent below. The copy never sits on
 * the grid. Without `media` the tile is flat colour only.
 */
export function AccentTile({
  accent,
  eyebrow,
  title,
  children,
  media,
  mediaAspect = "wide",
  soon,
  className,
}: {
  accent: Accent
  eyebrow?: ReactNode
  title: ReactNode
  /** Body copy. */
  children?: ReactNode
  /** Image or product UI, shown in a MediaFrame on the grid. */
  media?: ReactNode
  mediaAspect?: "square" | "wide" | "tall"
  /** Marks a capability that is not live yet. */
  soon?: boolean
  className?: string
}) {
  return (
    <article className={cx("flex flex-col overflow-hidden rounded-tile text-ink", accentBg[accent], className)}>
      {media && (
        <MediaFrame accent={accent} aspect={mediaAspect} className="rounded-none">
          {media}
        </MediaFrame>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6 md:p-8">
        {(eyebrow || soon) && (
          <div className="flex items-center gap-2">
            {eyebrow && <p className="text-eyebrow font-semibold uppercase opacity-70">{eyebrow}</p>}
            {soon && <span className="rounded-chip bg-ink/10 px-2 py-0.5 text-xs font-semibold">Coming soon</span>}
          </div>
        )}
        <h3 className="font-display text-display-sm font-medium text-balance">{title}</h3>
        {children && <div className="text-base leading-relaxed opacity-80">{children}</div>}
      </div>
    </article>
  )
}

/** A big number on flat accent, with tabular figures. */
export function NumberTile({
  accent,
  value,
  label,
  className,
}: {
  accent: Accent
  /** A string, or a Counter for a live number. */
  value: ReactNode
  label: ReactNode
  className?: string
}) {
  return (
    <div className={cx("flex flex-col justify-between gap-10 rounded-tile p-6 text-ink md:p-8", accentBg[accent], className)}>
      <p className="font-display text-display-xl font-medium font-tabular">{value}</p>
      <p className="text-base opacity-80">{label}</p>
    </div>
  )
}
