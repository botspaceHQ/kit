import type { ComponentProps, ReactNode } from "react"
import { cx } from "../lib/cx.ts"
import { Container, Display, Eyebrow, Lead } from "./layout.tsx"
import { GridFloor } from "./grid.tsx"

/**
 * The black hero. Copy sits on flat ink; the perspective grid floor starts below it and holds only
 * the product imagery. Text never sits on the grid (Mayur, 29 Nov 2026).
 * Put a CycleButton in `actions` and product imagery (PhoneFrame, MediaFrame) in `children`.
 */
export function Hero({
  eyebrow,
  title,
  lead,
  actions,
  children,
  align = "center",
  className,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  actions?: ReactNode
  /** Product imagery under the copy. */
  children?: ReactNode
  align?: "center" | "left"
  className?: string
}) {
  return (
    <section className={cx("relative isolate overflow-hidden bg-ink pt-28 text-white md:pt-36", !children && "pb-0", className)}>
      <Container className={cx("flex flex-col gap-6", align === "center" && "items-center text-center")}>
        {eyebrow && <Eyebrow className="text-sky opacity-100">{eyebrow}</Eyebrow>}
        <Display as="h1" size="2xl" className="max-w-5xl">
          {title}
        </Display>
        {lead && <Lead className="max-w-2xl">{lead}</Lead>}
        {actions && <div className={cx("mt-2 flex flex-wrap gap-3", align === "center" && "justify-center")}>{actions}</div>}
      </Container>
      {/* The floor: below the copy, behind imagery only. Without imagery it is a band of floor. */}
      <div className={cx("relative mt-14 md:mt-20", children ? "pb-20 md:pb-28" : "h-48 md:h-64")}>
        <GridFloor className="-z-10" />
        {children && <Container className="relative">{children}</Container>}
      </div>
    </section>
  )
}

/** A word or phrase in the hero headline, in sky. Hero only. */
export function Highlight({ className, ...props }: ComponentProps<"span">) {
  return <span className={cx("text-sky", className)} {...props} />
}
