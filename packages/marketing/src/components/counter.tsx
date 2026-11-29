"use client"

import { useEffect, useRef, useState } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

/**
 * A number that counts up when it scrolls into view, such as resolutions this month.
 * With `tick`, it keeps rising slowly afterwards, like a live counter.
 * The server render and any counter already on screen at load show `to`, so crawlers and audits
 * read the real number. Only a counter that starts below the fold counts up from `from` when it
 * scrolls in. Under reduced motion it shows the final value. For Remotion or a still, pass `value`.
 */
export function Counter({
  to,
  from = 0,
  value,
  seconds = 1.6,
  tick,
  locale = "en-US",
  format,
  prefix = "",
  suffix = "",
  className,
}: {
  to: number
  from?: number
  /** Controlled: show this value, with no animation. */
  value?: number
  seconds?: number
  /** Keep counting: add `by` every `every` milliseconds after the count-up. */
  tick?: { every: number; by: number }
  locale?: string
  format?: Intl.NumberFormatOptions
  prefix?: string
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = useReducedMotion()
  const [n, setN] = useState(to)
  // "pending": waiting below the fold at `from`. "settled": showing `to`, ready to tick.
  const [phase, setPhase] = useState<"init" | "pending" | "settled">("init")

  // On mount: a counter below the fold drops to `from` and waits; one already visible stays at `to`.
  useEffect(() => {
    if (value !== undefined || phase !== "init") return
    const r = ref.current?.getBoundingClientRect()
    const below = !!r && (r.top > window.innerHeight || r.bottom < 0)
    if (below && !reduced) {
      setN(from)
      setPhase("pending")
    } else setPhase("settled")
  }, [value, phase, reduced, from])

  useEffect(() => {
    if (phase !== "pending" || !inView) return
    if (reduced) {
      setN(to)
      setPhase("settled")
      return
    }
    const c = animate(from, to, { duration: seconds, ease: [0.22, 1, 0.36, 1], onUpdate: setN, onComplete: () => setPhase("settled") })
    return () => c.stop()
  }, [phase, inView, reduced, from, to, seconds])
  const settled = phase === "settled"

  useEffect(() => {
    if (!tick || !settled || value !== undefined) return
    const t = setInterval(() => setN((x) => x + tick.by), tick.every)
    return () => clearInterval(t)
  }, [tick, settled, value])

  const shown = value ?? n
  const text = new Intl.NumberFormat(locale, { maximumFractionDigits: 0, ...format }).format(shown)
  return (
    <span ref={ref} className={["font-tabular", className].filter(Boolean).join(" ")}>
      {prefix}
      {text}
      {suffix}
    </span>
  )
}
