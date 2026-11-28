"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"
import { cx } from "../lib/cx.ts"

export type Step = { title: ReactNode; detail?: ReactNode }

/**
 * Steps that tick off one by one, such as what the AI agent does with a return.
 * Starts in view and loops. Under reduced motion every step shows as done.
 * For Remotion or a still, pass `done` (steps ticked).
 */
export function StepList({
  steps,
  done: controlled,
  every = 900,
  loop = true,
  onInk = false,
  className,
}: {
  steps: Step[]
  /** Controlled: how many steps are done. */
  done?: number
  /** Milliseconds between ticks. */
  every?: number
  loop?: boolean
  /** White text for ink grounds. */
  onInk?: boolean
  className?: string
}) {
  const ref = useRef<HTMLOListElement>(null)
  const inView = useInView(ref, { amount: 0.5 })
  const reduced = useReducedMotion()
  const [own, setOwn] = useState(0)
  const done = controlled ?? (reduced ? steps.length : own)

  useEffect(() => {
    if (controlled !== undefined || reduced || !inView) return
    if (own > steps.length) return
    const last = own === steps.length
    if (last && !loop) return
    const t = setTimeout(() => setOwn(last ? 0 : own + 1), last ? every * 3 : every)
    return () => clearTimeout(t)
  }, [controlled, reduced, inView, own, steps.length, every, loop])

  return (
    <ol ref={ref} className={cx("flex flex-col gap-3", className)}>
      {steps.map((s, i) => {
        const ticked = i < done
        const active = i === done
        return (
          <li
            key={i}
            className={cx(
              "flex items-start gap-3 rounded-card px-4 py-3 transition-colors duration-300",
              onInk ? "bg-white/5 text-white" : "bg-white text-ink",
              active && (onInk ? "bg-white/10" : "ring-1 ring-slate-300")
            )}
          >
            <span
              className={cx(
                "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                ticked ? "border-transparent bg-status-success text-status-success-foreground" : onInk ? "border-white/30" : "border-slate-400"
              )}
            >
              {ticked && (
                <svg viewBox="0 0 20 20" className="size-3.5" aria-hidden>
                  <motion.path
                    d="m4.5 10.5 3.5 3.5 7.5-8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={controlled !== undefined || reduced ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </svg>
              )}
            </span>
            <span className="flex flex-col">
              <span className={cx("text-sm font-semibold", !ticked && !active && "opacity-60")}>{s.title}</span>
              {s.detail && <span className="text-sm opacity-70">{s.detail}</span>}
            </span>
            <span className="sr-only">{ticked ? "done" : "to do"}</span>
          </li>
        )
      })}
    </ol>
  )
}
