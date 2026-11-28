import type { ReactNode } from "react"
import { cx } from "../lib/cx.ts"

/** A phone with a chat screen, for product imagery. Put ChatBubbles or a ChatDemo inside. */
export function PhoneFrame({
  title = "Your store",
  subtitle = "AI agent",
  avatar,
  children,
  className,
}: {
  /** The brand name in the chat header. */
  title?: ReactNode
  subtitle?: ReactNode
  avatar?: ReactNode
  children?: ReactNode
  className?: string
}) {
  return (
    <div className={cx("w-[17.5rem] shrink-0 rounded-[2.75rem] bg-ink p-2.5 shadow-[0_30px_80px_rgb(26_27_28/0.25)]", className)}>
      <div className="flex h-[34rem] flex-col overflow-hidden rounded-[2.25rem] bg-white text-ink">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 pt-7 pb-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-green-container text-sm font-semibold">
            {avatar ?? "B"}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">{title}</span>
            <span className="text-xs text-slate-600">{subtitle}</span>
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2 overflow-hidden bg-slate-50 p-3">{children}</div>
      </div>
    </div>
  )
}

/** One chat message. The agent's messages are on the right, like the brand's own outgoing messages. */
export function ChatBubble({
  from,
  children,
  meta,
  className,
}: {
  from: "customer" | "agent"
  children: ReactNode
  /** Small line under the message: a time, or a StatusChip. */
  meta?: ReactNode
  className?: string
}) {
  const agent = from === "agent"
  return (
    <div className={cx("flex flex-col gap-1", agent ? "items-end" : "items-start", className)}>
      <div
        className={cx(
          "max-w-[85%] rounded-2xl px-3 py-2 text-[0.8125rem] leading-snug text-ink",
          agent ? "rounded-br-md bg-chat-out" : "rounded-bl-md bg-chat-in"
        )}
      >
        {children}
      </div>
      {meta && <div className="px-1 text-[0.6875rem] text-slate-600">{meta}</div>}
    </div>
  )
}

/** Three dots while the agent writes. */
export function TypingDots({ className }: { className?: string }) {
  return (
    <div className={cx("flex w-fit gap-1 rounded-2xl rounded-br-md bg-chat-out px-3 py-2.5", className)} aria-label="AI agent is typing">
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-1.5 rounded-full bg-ink/60 motion-safe:animate-typing" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </div>
  )
}
