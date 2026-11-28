import type { ReactNode } from "react"
import type { Accent } from "@botspace/tokens"
import { cx } from "../lib/cx.ts"
import { accentBg } from "../lib/tones.ts"

/** A customer quote on flat colour (white or an accent). No grid behind it. */
export function ReviewCard({
  quote,
  name,
  role,
  avatar,
  rating,
  accent,
  className,
}: {
  quote: ReactNode
  name: ReactNode
  /** Role and brand, such as "Founder, Brand name". */
  role?: ReactNode
  /** Image URL. */
  avatar?: string
  /** 1 to 5 stars. */
  rating?: number
  /** Flat accent ground. White when empty. */
  accent?: Accent
  className?: string
}) {
  return (
    <figure
      className={cx(
        "flex w-[22rem] max-w-full shrink-0 flex-col gap-6 rounded-card p-6 text-ink",
        accent ? accentBg[accent] : "bg-white ring-1 ring-slate-300",
        className
      )}
    >
      {rating ? <Stars value={rating} /> : null}
      <blockquote className="text-base leading-relaxed text-pretty">{quote}</blockquote>
      <figcaption className="mt-auto flex items-center gap-3">
        {avatar && <img src={avatar} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />}
        <div className="flex flex-col">
          <span className="text-sm font-semibold">{name}</span>
          {role && <span className="text-sm opacity-70">{role}</span>}
        </div>
      </figcaption>
    </figure>
  )
}

function Stars({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className={cx("size-4", i <= value ? "text-ink" : "text-ink/20")} aria-hidden>
          <path fill="currentColor" d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8L10 1.5Z" />
        </svg>
      ))}
    </div>
  )
}
