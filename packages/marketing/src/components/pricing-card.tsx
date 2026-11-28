import type { ReactNode } from "react"
import { cx } from "../lib/cx.ts"
import { Button } from "./button.tsx"

export type PricingCardProps = {
  name: ReactNode
  /** The price, such as "$0.40". Leave empty to show only the unit. */
  price?: ReactNode
  /** What one charge is for, such as "per resolution". BotSpace charges per outcome. */
  unit?: ReactNode
  description?: ReactNode
  features?: ReactNode[]
  cta?: { label: ReactNode; href: string }
  /** The recommended plan: ink ground. */
  featured?: boolean
  /** A label on the featured plan, such as "Most brands". */
  badge?: ReactNode
  className?: string
}

/** One plan. Featured plans are ink; the rest are white. Prices are props: they live on /pricing. */
export function PricingCard({ name, price, unit, description, features = [], cta, featured, badge, className }: PricingCardProps) {
  return (
    <div
      className={cx(
        "flex flex-col gap-6 rounded-tile p-6 md:p-8",
        featured ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-slate-300",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-display-sm font-medium">{name}</h3>
        {badge && <span className="rounded-pill bg-sky px-3 py-1 text-xs font-semibold text-ink">{badge}</span>}
      </div>
      {(price || unit) && (
        <p className="flex items-baseline gap-2">
          {price && <span className="font-display text-display-lg font-medium font-tabular">{price}</span>}
          {unit && <span className="text-base opacity-70">{unit}</span>}
        </p>
      )}
      {description && <p className="text-base opacity-80">{description}</p>}
      {features.length > 0 && (
        <ul className="flex flex-col gap-3 text-sm">
          {features.map((f, i) => (
            <li key={i} className="flex gap-3">
              <Check className={featured ? "text-sky" : "text-green"} />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      )}
      {cta && (
        <Button href={cta.href} variant={featured ? "inverse" : "primary"} className="mt-auto w-full">
          {cta.label}
        </Button>
      )}
    </div>
  )
}

/** Plans side by side. */
export function PricingGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("grid gap-4 md:grid-cols-2 lg:grid-cols-3", className)}>{children}</div>
}

export function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cx("mt-0.5 size-4 shrink-0", className)} aria-hidden>
      <path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  )
}
