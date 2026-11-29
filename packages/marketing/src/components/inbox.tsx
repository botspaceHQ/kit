import type { ReactNode } from "react"
import { accents, type Accent } from "@botspace/tokens"
import { cx } from "../lib/cx.ts"
import { channelGlyph, Glyph, productIcons, type Channel } from "../lib/glyphs.tsx"

/*
 * The real BotSpace inbox, simplified (brand v2 fidelity, Mayur 5 Oct 2026): the real layout and look
 * with fewer details. Inter only, 15px. No top bar, times, chips, unread counts, scrollbars or banners.
 * List rows = avatar with channel badge, name, last message. Header = avatar, name, Close.
 * Plain composer. AI replies carry the sparkle avatar and no sender label.
 * Rules for the content are in docs/fidelity.md.
 */

const APP = {
  rail: "#DFE3E7",
  panel: "#F6FAFE",
  line: "#D1D7DE",
  selected: "#E5E8ED",
  icon: "#41484D",
  customer: "#EBEEF3",
  out: "#CFF6E7",
  aiAvatar: "#C5E7FF",
  aiGlyph: "#004C6A",
  muted: "#5A6268",
}

export type InboxRow = { name: string; tone: Accent; channel: Channel; preview: string; selected?: boolean }

export function Avatar({ name, tone, channel, size = 40 }: { name: string; tone: Accent; channel?: Channel; size?: number }) {
  return (
    <span className="relative inline-flex shrink-0">
      <span
        className="flex items-center justify-center rounded-full font-medium text-white"
        style={{ width: size, height: size, fontSize: Math.round(size * 0.4), background: accents[tone].base }}
      >
        {name[0]}
      </span>
      {channel && (
        <span className="absolute -right-0.5 -bottom-0.5 flex items-center justify-center rounded-full bg-white" style={{ width: 17, height: 17 }}>
          <Glyph d={channelGlyph[channel].d} color={channelGlyph[channel].color} size={12} />
        </span>
      )}
    </span>
  )
}

function Rail() {
  const items = ["home", "person", "inbox", "ticket", "workflow", "sparkle", "chart"] as const
  return (
    <div className="flex w-[60px] shrink-0 flex-col items-center gap-2 pt-4" style={{ background: APP.rail }}>
      {items.map((n) => (
        <span
          key={n}
          className="flex size-10 items-center justify-center rounded-[12px]"
          style={n === "inbox" ? { background: APP.panel, boxShadow: "0 2px 4px rgba(0,0,0,.1)" } : undefined}
        >
          <Glyph d={productIcons[n]} size={20} color={APP.icon} />
        </span>
      ))}
    </div>
  )
}

/** One conversation list row. */
export function InboxListRow({ row }: { row: InboxRow }) {
  return (
    <div className="flex items-center gap-3 px-3.5 py-3" style={row.selected ? { background: APP.selected, borderRadius: 12 } : undefined}>
      <Avatar name={row.name} tone={row.tone} channel={row.channel} />
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-[15px] font-medium text-ink">{row.name}</span>
        <span className="truncate text-[14px]" style={{ color: APP.muted }}>
          {row.preview}
        </span>
      </span>
    </div>
  )
}

/**
 * The inbox window: rail, list and one conversation. Put InboxBubble and InboxEvent children in the
 * thread (wrap them in Beat for motion). Size it with the Frame around it.
 */
export function InboxWindow({
  rows,
  contact,
  children,
  composer,
  listWidth = 290,
  rail = true,
}: {
  /** 5 or 6 rows. The story's row is first and selected. */
  rows: InboxRow[]
  contact: { name: string; tone: Accent; channel: Channel }
  /** 2 or 3 messages and at most one event line. */
  children?: ReactNode
  composer?: ReactNode
  listWidth?: number
  rail?: boolean
}) {
  return (
    <div className="flex h-full w-full bg-white font-sans text-ink">
      {rail && <Rail />}
      <div className="flex shrink-0 flex-col gap-0.5 px-2" style={{ width: listWidth, borderRight: `1px solid ${APP.line}` }}>
        <div className="flex items-center gap-1 px-3.5 pt-4 pb-2 text-[15px] font-medium">
          All <Glyph d={productIcons.expand} size={18} color={APP.icon} />
        </div>
        {rows.map((r) => (
          <InboxListRow key={r.name} row={r} />
        ))}
      </div>
      <InboxConversation contact={contact} composer={composer}>
        {children}
      </InboxConversation>
    </div>
  )
}

/** The conversation pane alone: the "conversation only" format for the website. */
export function InboxConversation({
  contact,
  children,
  composer,
  className,
}: {
  contact: { name: string; tone: Accent; channel: Channel }
  children?: ReactNode
  composer?: ReactNode
  className?: string
}) {
  return (
    <div className={cx("flex min-w-0 flex-1 flex-col", className)} style={{ background: APP.panel }}>
      <div className="flex items-center gap-3 bg-white px-4 py-3" style={{ borderBottom: `1px solid ${APP.line}` }}>
        <Avatar name={contact.name} tone={contact.tone} channel={contact.channel} size={36} />
        <span className="text-[15px] font-medium">{contact.name}</span>
        <span className="ml-auto rounded-full bg-ink px-4 py-1.5 text-[13px] font-medium text-white">Close</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-4 pt-4">{children}</div>
      {composer ?? <InboxComposer />}
    </div>
  )
}

/** One message in the inbox thread. `ai` gets the sparkle avatar, no label. */
export function InboxBubble({ from, children, name }: { from: "customer" | "ai" | "team"; children: ReactNode; name?: string }) {
  if (from === "customer")
    return (
      <div className="flex justify-start">
        <div className="max-w-[78%] rounded-[8px] px-3 py-2 text-[15px] leading-snug" style={{ background: APP.customer }}>
          {children}
        </div>
      </div>
    )
  return (
    <div className="flex items-end justify-end gap-2">
      <div className="max-w-[78%] rounded-[8px] px-3 py-2 text-[15px] leading-snug" style={{ background: APP.out }}>
        {children}
      </div>
      {from === "ai" ? (
        <span className="flex size-[30px] shrink-0 items-center justify-center rounded-full" style={{ background: APP.aiAvatar }}>
          <Glyph d={productIcons.sparkle} size={16} color={APP.aiGlyph} />
        </span>
      ) : (
        <Avatar name={name ?? "Team"} tone="blue" size={30} />
      )}
    </div>
  )
}

/** An event line, such as "Closed by AI Agent". At most one per image. */
export function InboxEvent({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-end gap-1.5 text-[13px]" style={{ color: APP.muted }}>
      <Glyph d={productIcons.check} size={16} color={APP.muted} />
      {children}
    </div>
  )
}

/** The plain composer: "Reply…" and send. Pass `draft` to show text being written. */
export function InboxComposer({ draft }: { draft?: ReactNode }) {
  return (
    <div className="m-3 mt-auto flex items-center gap-2 rounded-[12px] bg-white px-4 py-3" style={{ border: `1px solid ${APP.line}` }}>
      <span className={cx("flex-1 text-[15px]", !draft && "text-slate-600")}>{draft ?? "Reply…"}</span>
      <span className="flex size-8 items-center justify-center rounded-full bg-ink">
        <Glyph d={productIcons.send} size={15} color="#FFFFFF" />
      </span>
    </div>
  )
}
