"use client"

import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

/*
 * One timeline per visual (brand v2 motion: the frame stays put, the product changes state inside it).
 * A scene is a pure function of t, which runs 0 to 1. At t = 1 everything is on screen: that is the
 * still. The same scene plays in view on the website, scrubs in the Studio, and renders frame by frame
 * for MP4 (Remotion: <Timeline t={frame / durationInFrames}>, or the kit's export script).
 *
 *   <Timeline seconds={6}>
 *     <Beat at={0.1}>…customer message…</Beat>
 *     <Beat at={0.35}>…AI reply with <Typed at={0.4} text="…" />…</Beat>
 *     <Count at={0.7} to={318} />
 *   </Timeline>
 */

const TimeCtx = createContext(1)
export const useT = () => useContext(TimeCtx)

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3)
const backOut = (x: number, k = 1.4) => 1 + (k + 1) * Math.pow(x - 1, 3) + k * Math.pow(x - 1, 2)

export type TimelineProps = {
  /** Length of one pass, in seconds. */
  seconds?: number
  /** Controlled time, 0 to 1 (Studio scrubber, Remotion, export). Stops the clock. */
  t?: number
  /** inview: play when visible, loop with a hold. once: play once when visible. still: show the last frame.
   *  Beats fade in, so a page audit taken mid-play reads low contrast: use still above the fold. */
  play?: "inview" | "once" | "still"
  /** Seconds to hold the last frame before looping. */
  hold?: number
  children: ReactNode
  className?: string
}

export function Timeline({ seconds = 6, t: controlled, play = "inview", hold = 2, children, className }: TimelineProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduced = useReducedMotion()
  // Start on the still, so server HTML, thumbnails and no-JS readers see the finished frame.
  const [own, setOwn] = useState(1)
  const done = useRef(false)

  useEffect(() => {
    if (controlled !== undefined || reduced || play === "still" || !inView) return
    if (play === "once" && done.current) return
    let stop = false
    let ctl: ReturnType<typeof animate> | undefined
    const run = () => {
      if (stop) return
      ctl = animate(0, 1, {
        duration: seconds,
        ease: "linear",
        onUpdate: setOwn,
        onComplete: () => {
          done.current = true
          if (play === "inview" && !stop) setTimeout(run, hold * 1000)
        },
      })
    }
    run()
    return () => {
      stop = true
      ctl?.stop()
    }
  }, [controlled, reduced, play, inView, seconds, hold])

  return (
    <div ref={ref} className={className}>
      <TimeCtx.Provider value={controlled ?? (reduced || play === "still" ? 1 : own)}>{children}</TimeCtx.Provider>
    </div>
  )
}

/** Progress 0 to 1 of a beat that starts at `at` and lasts `dur` (both in t). */
export function useBeat(at: number, dur = 0.08) {
  return easeOut(clamp01((useT() - at) / dur))
}

/** Shows its children at `at`. rise: fade and lift. fade. pop: fade and settle from 90%. slide: from the left. */
export function Beat({
  at,
  dur = 0.08,
  kind = "rise",
  className,
  style,
  children,
}: {
  at: number
  dur?: number
  kind?: "rise" | "fade" | "pop" | "slide"
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  const t = useT()
  const raw = clamp01((t - at) / (kind === "pop" ? dur * 1.6 : dur))
  const p = kind === "pop" ? Math.min(1, raw * 2.2) : easeOut(raw)
  const s = kind === "pop" ? backOut(raw) : p
  const d = 1 - s
  const transform =
    kind === "rise" ? `translateY(${d * 10}px)` : kind === "pop" ? `scale(${0.9 + s * 0.1})` : kind === "slide" ? `translateX(${d * -12}px)` : undefined
  return (
    <div className={className} style={{ ...style, opacity: p, transform, visibility: p === 0 ? "hidden" : undefined }}>
      {children}
    </div>
  )
}

/** A number that counts up during its beat. Indian grouping by default (1,20,000). */
export function Count({ at, dur = 0.2, to, from = 0, format }: { at: number; dur?: number; to: number; from?: number; format?: (n: number) => string }) {
  const p = useBeat(at, dur)
  const n = from + (to - from) * p
  return <span className="font-tabular">{format ? format(n) : Math.round(n).toLocaleString("en-IN")}</span>
}

/** Text that types in, for composer drafts and replies. */
export function Typed({ at, dur = 0.15, text }: { at: number; dur?: number; text: string }) {
  const p = clamp01((useT() - at) / dur)
  return <>{text.slice(0, Math.round(text.length * p))}</>
}
