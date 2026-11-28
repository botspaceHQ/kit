import type { ComponentProps, ElementType, ReactNode } from "react"
import { cx } from "../lib/cx.ts"
import { toneBg, type Tone } from "../lib/tones.ts"

type SectionProps = ComponentProps<"section"> & {
  /** Flat ground. Sections never carry the grid: text sits on flat colour. */
  tone?: Tone
  /** Vertical padding. */
  space?: "sm" | "md" | "lg"
  /** Round the section and inset it from the page edge, like the accent bands on bot.space. */
  inset?: boolean
}

const space = { sm: "py-12 md:py-16", md: "py-16 md:py-24", lg: "py-20 md:py-32" }

/** A page band on a flat ground: white, slate, ink or one of the six accents. */
export function Section({ tone = "white", space: s = "md", inset, className, ...props }: SectionProps) {
  const band = <section className={cx(toneBg[tone], space[s], inset && "rounded-tile", className)} {...props} />
  return inset ? <div className="px-3 md:px-4">{band}</div> : band
}

/** Page width and side gutters. */
export function Container({ className, size = "lg", ...props }: ComponentProps<"div"> & { size?: "md" | "lg" | "xl" }) {
  const max = { md: "max-w-4xl", lg: "max-w-6xl", xl: "max-w-7xl" }[size]
  return <div className={cx("mx-auto w-full px-4 md:px-6", max, className)} {...props} />
}

/** Small label above a heading. */
export function Eyebrow({ className, ...props }: ComponentProps<"p">) {
  return <p className={cx("font-sans text-eyebrow font-semibold uppercase opacity-70", className)} {...props} />
}

type DisplayProps = {
  as?: ElementType
  size?: "2xl" | "xl" | "lg" | "md" | "sm"
  className?: string
  children?: ReactNode
  id?: string
}

const displaySize = {
  "2xl": "text-display-2xl",
  xl: "text-display-xl",
  lg: "text-display-lg",
  md: "text-display-md",
  sm: "text-display-sm",
}

/** Headline in Styrene (falls back to Inter). */
export function Display({ as: As = "h2", size = "lg", className, ...props }: DisplayProps) {
  return <As className={cx("font-display font-medium text-balance", displaySize[size], className)} {...props} />
}

/** The paragraph under a headline. */
export function Lead({ className, ...props }: ComponentProps<"p">) {
  return <p className={cx("font-sans text-lead text-pretty opacity-80", className)} {...props} />
}

/** Eyebrow, headline and lead, stacked. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  size = "lg",
  className,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  align?: "left" | "center"
  size?: DisplayProps["size"]
  className?: string
}) {
  return (
    <div className={cx("flex max-w-3xl flex-col gap-4", align === "center" && "mx-auto items-center text-center", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Display size={size}>{title}</Display>
      {lead && <Lead>{lead}</Lead>}
    </div>
  )
}
