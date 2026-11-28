"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { motion as m } from "@botspace/tokens"
import { ChatBubble, TypingDots } from "./phone.tsx"

export type ChatLine = {
  from: "customer" | "agent"
  text: ReactNode
  /** Small line under the message, such as a StatusChip. */
  meta?: ReactNode
  /** Milliseconds before this line shows. Defaults to the brand chat step. */
  wait?: number
}

/**
 * A conversation that plays out: the customer writes, the AI agent types and answers.
 * It starts when it scrolls into view and loops. Under reduced motion every line shows at once.
 * For Remotion or a still, pass `step` (lines shown) and drive it from the frame.
 */
export function ChatDemo({
  lines,
  step: controlled,
  loop = true,
  restartAfter = 2400,
}: {
  lines: ChatLine[]
  /** Controlled: how many lines show. The demo stops its own clock. */
  step?: number
  loop?: boolean
  /** Milliseconds to hold the full chat before it starts again. */
  restartAfter?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  // The wrapper fills its parent, so it has a size to observe even before the first line shows.
  const inView = useInView(ref, { amount: 0.2 })
  const reduced = useReducedMotion()
  const [own, setOwn] = useState(0)
  const step = controlled ?? (reduced ? lines.length : own)

  useEffect(() => {
    if (controlled !== undefined || reduced || !inView) return
    if (own >= lines.length) {
      if (!loop) return
      const t = setTimeout(() => setOwn(0), restartAfter)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setOwn((s) => s + 1), lines[own]?.wait ?? m.duration.chatStep)
    return () => clearTimeout(t)
  }, [controlled, reduced, inView, own, lines, loop, restartAfter])

  const next = lines[step]
  const typing = controlled === undefined && !reduced && next?.from === "agent" && step < lines.length

  return (
    <div ref={ref} className="flex min-h-full flex-1 flex-col justify-end gap-2" aria-live="polite">
      <AnimatePresence initial={false} mode="popLayout">
        {lines.slice(0, step).map((line, i) => (
          <motion.div
            key={i}
            layout
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: m.duration.base / 1000, ease: m.ease.brand as unknown as [number, number, number, number] }}
          >
            <ChatBubble from={line.from} meta={line.meta}>
              {line.text}
            </ChatBubble>
          </motion.div>
        ))}
        {typing && (
          <motion.div key="typing" layout className="self-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <TypingDots />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
