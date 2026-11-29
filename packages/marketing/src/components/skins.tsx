import type { ReactNode } from "react"
import { accents, frame as F, skins, type Accent, type Skin } from "@botspace/tokens"
import { cx } from "../lib/cx.ts"
import { Glyph, productIcons } from "../lib/glyphs.tsx"

/*
 * Channel skins for customer-side phones (brand v2, measured from bot.space and the deck, 5 Oct 2026).
 * Our own themes: WhatsApp on a plain beige wallpaper with light-green customer bubbles, Instagram
 * light (and a proposed dark), web chat, email. No status bar, timestamps, ticks, tails or doodles.
 * The phone is the customer's: customer messages are on the right, the brand's (and the AI Agent's)
 * on the left.
 */

/** The phone: a 70% white bezel with smoothed corners. Place it in design px; it may bleed off the bottom. */
export function Phone({
  x,
  y,
  w,
  h,
  skin,
  children,
}: {
  x: number
  y: number
  w: number
  /** Leave empty to run to the bottom of the tile. */
  h?: number
  skin: Skin
  children?: ReactNode
  solid?: boolean
}) {
  const s = skins[skin]
  const bezel = Math.round(w * 0.022 * 10) / 10
  return (
    <div
      className="smooth absolute"
      style={{ left: x, top: y, width: w, height: h ?? 2000, padding: bezel, background: F.bezel, ["--r" as string]: `${Math.round(w * 0.08)}px` }}
    >
      <div
        className="smooth flex h-full w-full flex-col overflow-hidden font-sans"
        style={{ background: s.wallpaper, ["--r" as string]: `${Math.round(w * 0.068)}px` }}
      >
        {children}
      </div>
    </div>
  )
}

const avatarCls = "flex shrink-0 items-center justify-center rounded-full font-medium text-white"

/** The chat header for a skin: the brand the customer is talking to. */
export function SkinHeader({
  skin,
  name,
  subtitle,
  tone = "green",
  initial,
}: {
  skin: Skin
  /** The brand's name. */
  name: string
  subtitle?: string
  /** Avatar colour (accent role colour, white initial). */
  tone?: Accent
  initial?: string
}) {
  const s = skins[skin]
  const sub =
    subtitle ?? (skin === "whatsapp" ? "Business Account" : skin.startsWith("instagram") ? "Active now" : skin === "webchat" ? "Typically replies in seconds" : "")
  const avatar = (
    <span className={avatarCls} style={{ width: 34, height: 34, fontSize: 14, background: accents[tone].base }}>
      {initial ?? name[0]}
    </span>
  )
  if (skin === "email")
    return (
      <div className="flex items-center gap-3 px-4 pt-6 pb-3" style={{ background: s.header, borderBottom: `1px solid ${s.divider}` }}>
        <Glyph d={productIcons.back} size={20} color={s.subtitle} />
        <span className="truncate text-[15px] font-medium" style={{ color: s.name }}>
          {name}
        </span>
      </div>
    )
  return (
    <div className="flex items-center gap-2.5 px-3 pt-6 pb-2.5" style={{ background: s.header, borderBottom: `1px solid ${s.divider}` }}>
      {skin !== "webchat" && <Glyph d={productIcons.back} size={20} color={s.name} />}
      {avatar}
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-[14px] font-medium" style={{ color: s.name }}>
          {name}
        </span>
        {sub && (
          <span className="truncate text-[11px]" style={{ color: s.subtitle }}>
            {sub}
          </span>
        )}
      </span>
      <span className="ml-auto">
        <Glyph d={skin === "whatsapp" ? productIcons.store : productIcons.more} size={18} color={s.name} />
      </span>
    </div>
  )
}

/** The message area under the header. Messages stack from the top with skin spacing. */
export function SkinBody({ children, className }: { children?: ReactNode; className?: string }) {
  return <div className={cx("flex flex-1 flex-col gap-2 px-3 pt-3", className)}>{children}</div>
}

/**
 * One message. `tail` marks the last bubble of a sender group: its tail-side corner tightens.
 * Instagram and web chat use pill-like customer bubbles and rounder brand bubbles, as measured.
 */
export function SkinBubble({
  skin,
  from,
  children,
  tail = true,
  className,
}: {
  skin: Skin
  from: "customer" | "business"
  children: ReactNode
  tail?: boolean
  className?: string
}) {
  const s = skins[skin]
  const customer = from === "customer"
  if (skin === "email") return <EmailMessage name={customer ? "You" : "Store"} body={children} />
  const r = skin === "whatsapp" ? 13 : customer ? 18 : 13
  const small = skin === "whatsapp" && tail ? 3 : r
  const radius = customer ? `${r}px ${r}px ${small}px ${r}px` : `${r}px ${r}px ${r}px ${small}px`
  return (
    <div className={cx("flex", customer ? "justify-end" : "justify-start", className)}>
      <div
        className="max-w-[80%] px-3 py-2 text-[13.5px] leading-snug"
        style={{ background: customer ? s.customer : s.business, color: customer ? s.customerText : s.businessText, borderRadius: radius }}
      >
        {children}
      </div>
    </div>
  )
}

/** Quick replies under a brand message: white bubbles with a cyan label on WhatsApp, outline chips on web chat. */
export function QuickReplies({ skin, options }: { skin: Skin; options: string[] }) {
  const s = skins[skin]
  if (skin === "webchat")
    return (
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <span key={o} className="rounded-full px-3 py-1.5 text-[12.5px]" style={{ background: "#FFFFFF", border: `1px solid ${skins.webchat.chipBorder}`, color: s.name }}>
            {o}
          </span>
        ))}
      </div>
    )
  return (
    <div className="flex max-w-[80%] flex-col gap-1.5">
      {options.map((o) => (
        <span
          key={o}
          className="rounded-[13px] px-3 py-2 text-center text-[13px] font-medium"
          style={{ background: skin === "whatsapp" ? "#FFFFFF" : "chip" in s ? s.chip : s.business, color: s.link }}
        >
          {o}
        </span>
      ))}
    </div>
  )
}

/** A product card in the chat, such as a catalogue item or an order. Brand side unless `from` says so. */
export function SkinCard({
  skin,
  from = "business",
  title,
  meta,
  tone = "yellow",
}: {
  skin: Skin
  from?: "customer" | "business"
  title: ReactNode
  meta?: ReactNode
  /** Thumbnail colour until real product art exists. */
  tone?: Accent
}) {
  const s = skins[skin]
  const customer = from === "customer"
  return (
    <div className={cx("flex", customer ? "justify-end" : "justify-start")}>
      <div
        className="flex max-w-[85%] items-center gap-2.5 rounded-[11px] p-2"
        style={{ background: customer ? s.customer : skin === "webchat" ? "#FFFFFF" : s.business, border: skin === "webchat" ? `1px solid ${skins.webchat.chipBorder}` : undefined }}
      >
        <span className="size-11 shrink-0 rounded-[8px]" style={{ background: accents[tone].container }} />
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="text-[13px] font-medium" style={{ color: customer ? s.customerText : s.businessText }}>
            {title}
          </span>
          {meta && (
            <span className="text-[11.5px]" style={{ color: s.subtitle }}>
              {meta}
            </span>
          )}
        </span>
      </div>
    </div>
  )
}

/** A Gmail-style message block for the email skin: no bubbles. */
export function EmailMessage({ name, detail, body, tone = "blue" }: { name: string; detail?: string; body: ReactNode; tone?: Accent }) {
  const s = skins.email
  return (
    <div className="flex gap-3 px-4 py-3" style={{ borderBottom: `1px solid ${s.divider}` }}>
      <span className={avatarCls} style={{ width: 34, height: 34, fontSize: 14, background: accents[tone].base }}>
        {name[0]}
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-[13.5px] font-medium leading-tight" style={{ color: s.name }}>
          {name}
        </span>
        {detail && (
          <span className="text-[11.5px] leading-tight" style={{ color: s.subtitle }}>
            {detail}
          </span>
        )}
        <span className="text-[13px] leading-snug" style={{ color: s.businessText }}>
          {body}
        </span>
      </div>
    </div>
  )
}

/** The web chat composer: an outline pill with a black send button. */
export function SkinComposer({ placeholder = "Write a message" }: { placeholder?: string }) {
  return (
    <div className="mx-3 mt-auto mb-4 flex items-center rounded-full py-1.5 pr-1.5 pl-4" style={{ border: "1px solid #D7DADF", background: "#F6FAFE" }}>
      <span className="flex-1 text-[13px] text-slate-600">{placeholder}</span>
      <span className="flex size-7 items-center justify-center rounded-full" style={{ background: "#181C1F" }}>
        <Glyph d={productIcons.send} size={14} color="#FFFFFF" />
      </span>
    </div>
  )
}
