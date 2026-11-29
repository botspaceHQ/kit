import type { Painting } from "@botspace/tokens"
import { Beat, Timeline } from "../components/timeline.tsx"
import { Frame, Tile, type Ground, type PaintingSrc } from "../components/tile.tsx"
import { Phone, QuickReplies, SkinBody, SkinBubble, SkinCard, SkinComposer, SkinHeader } from "../components/skins.tsx"
import { InboxBubble, InboxEvent, InboxWindow } from "../components/inbox.tsx"
import { Glyph, brandGlyphs } from "../lib/glyphs.tsx"

/*
 * Ready-made scenes: product visuals for website tiles, posts and videos. No titles inside: the
 * headline lives on the page or in the post copy. One story per image. Each is one timeline; the
 * still is the last frame. Sample data is illustrative.
 */

export type SceneProps = {
  /** Controlled time 0 to 1 (Studio, export). */
  t?: number
  play?: "inview" | "once" | "still"
  ground?: Ground
  /** For the ghibli ground. */
  paintingSrc?: PaintingSrc
  painting?: Painting
  /** "square" 540 x 540, "portrait" 540 x 675 (LinkedIn). */
  format?: "square" | "portrait"
  className?: string
}

const size = (f: SceneProps["format"]) => (f === "portrait" ? { width: 540, height: 675 } : { width: 540, height: 540 })

/** Support on WhatsApp: a missing parcel, resolved in the chat. */
export function SupportScene({ t, play, ground = "grid-green", paintingSrc, painting, format, className }: SceneProps) {
  const sz = size(format)
  return (
    <Timeline t={t} play={play} seconds={6} className={className}>
      <Tile ground={ground} paintingSrc={paintingSrc} painting={painting} seed="support" {...sz}>
        <Phone skin="whatsapp" x={125} y={72} w={290}>
          <SkinHeader skin="whatsapp" name="Kora Linen" tone="green" />
          <SkinBody>
            <Beat at={0.05}>
              <SkinBubble skin="whatsapp" from="customer">
                Hi, order #58213 says delivered but I haven't got it
              </SkinBubble>
            </Beat>
            <Beat at={0.3}>
              <SkinBubble skin="whatsapp" from="business">
                Sorry, Arjun. Delhivery has it at the Pune hub. I've raised it, and a replacement ships today.
              </SkinBubble>
            </Beat>
            <Beat at={0.55}>
              <QuickReplies skin="whatsapp" options={["Track replacement"]} />
            </Beat>
            <Beat at={0.75}>
              <SkinBubble skin="whatsapp" from="customer">
                That was quick, thank you!
              </SkinBubble>
            </Beat>
          </SkinBody>
        </Phone>
      </Tile>
    </Timeline>
  )
}

/** Click-to-WhatsApp: an ad tap becomes a held order. */
export function CtwaScene({ t, play, ground = "grid-blue", paintingSrc, painting, format, className }: SceneProps) {
  const sz = size(format)
  return (
    <Timeline t={t} play={play} seconds={7} className={className}>
      <Tile ground={ground} paintingSrc={paintingSrc} painting={painting} seed="ctwa" {...sz}>
        <Phone skin="whatsapp" x={60} y={92} w={290}>
          <SkinHeader skin="whatsapp" name="Kora Linen" tone="green" />
          <SkinBody>
            <Beat at={0.3}>
              <SkinBubble skin="whatsapp" from="customer">
                Is the sage kurta there in M?
              </SkinBubble>
            </Beat>
            <Beat at={0.5}>
              <SkinBubble skin="whatsapp" from="business" tail={false}>
                Yes, 6 left in M. Shall I hold one for you?
              </SkinBubble>
            </Beat>
            <Beat at={0.6}>
              <SkinCard skin="whatsapp" title="Sage linen kurta · M" meta="₹2,340" tone="green" />
            </Beat>
            <Beat at={0.82}>
              <SkinBubble skin="whatsapp" from="customer">
                Yes please, I'll pay now
              </SkinBubble>
            </Beat>
          </SkinBody>
        </Phone>
        <AdCard x={300} y={56} w={196} at={0.05} />
      </Tile>
    </Timeline>
  )
}

function AdCard({ x, y, w, at }: { x: number; y: number; w: number; at: number }) {
  return (
    <div className="absolute" style={{ left: x, top: y, width: w }}>
      <Beat at={at} kind="pop">
        <div className="smooth flex flex-col gap-2 bg-white p-3 font-sans text-ink" style={{ ["--r" as string]: "16px" }}>
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-full bg-green text-[12px] font-medium text-white">K</span>
            <span className="flex flex-col leading-tight">
              <span className="text-[12.5px] font-medium">Kora Linen</span>
              <span className="text-[10.5px] text-slate-500">Sponsored</span>
            </span>
          </div>
          <p className="text-[12px] leading-snug">Linen edit, made for Indian summers.</p>
          <div className="h-24 rounded-[8px] bg-yellow-container" />
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] text-slate-500">Open in WhatsApp</span>
            <span className="flex items-center gap-1 rounded-full bg-green-container px-2.5 py-1 text-[11px] font-medium" style={{ color: "#123621" }}>
              <Glyph d={brandGlyphs.whatsapp} size={11} color="#123621" />
              Send message
            </span>
          </div>
        </div>
      </Beat>
    </div>
  )
}

/** Instagram DM: a sizing question answered on the brand's account. */
export function InstagramScene({ t, play, ground = "magenta", paintingSrc, painting, format, className }: SceneProps) {
  const sz = size(format)
  return (
    <Timeline t={t} play={play} seconds={6} className={className}>
      <Tile ground={ground} paintingSrc={paintingSrc} painting={painting} seed="instagram" {...sz}>
        <Phone skin="instagram" x={125} y={72} w={290}>
          <SkinHeader skin="instagram" name="Guldaan Home" tone="rose" />
          <SkinBody>
            <Beat at={0.05}>
              <SkinBubble skin="instagram" from="customer">
                Does the jaipur quilt come in king size?
              </SkinBubble>
            </Beat>
            <Beat at={0.35}>
              <SkinBubble skin="instagram" from="business">
                It does, in indigo and rust. King is ₹4,890 with free shipping to Bengaluru.
              </SkinBubble>
            </Beat>
            <Beat at={0.55}>
              <SkinCard skin="instagram" title="Jaipur block-print quilt" meta="King · Indigo" tone="blue" />
            </Beat>
            <Beat at={0.8}>
              <SkinBubble skin="instagram" from="customer">
                Indigo please 😍
              </SkinBubble>
            </Beat>
          </SkinBody>
        </Phone>
      </Tile>
    </Timeline>
  )
}

/** Web chat on the store, on a painting: an order question answered with the order itself. */
export function WebchatScene({ t, play, ground = "ghibli", paintingSrc, painting = "flower-shop", format, className }: SceneProps) {
  const sz = size(format)
  return (
    <Timeline t={t} play={play} seconds={6} className={className}>
      <Tile ground={ground} paintingSrc={paintingSrc} painting={painting} seed="webchat" {...sz}>
        <Phone skin="webchat" x={125} y={72} w={290} h={sz.height - 72 - 40}>
          <SkinHeader skin="webchat" name="Saaf Skin" tone="purple" />
          <SkinBody>
            <Beat at={0.05}>
              <SkinBubble skin="webchat" from="customer">
                When will my sunscreen arrive?
              </SkinBubble>
            </Beat>
            <Beat at={0.3}>
              <SkinBubble skin="webchat" from="business">
                Order #40917 left Shiprocket's Delhi hub this morning. It reaches you tomorrow.
              </SkinBubble>
            </Beat>
            <Beat at={0.5}>
              <SkinCard skin="webchat" title="Order #40917" meta="2 items · Out for delivery" tone="yellow" />
            </Beat>
            <Beat at={0.72}>
              <QuickReplies skin="webchat" options={["Change address", "Talk to the team"]} />
            </Beat>
          </SkinBody>
          <SkinComposer />
        </Phone>
      </Tile>
    </Timeline>
  )
}

/** The inbox overview: one story selected, the rest quiet context. Wide tile, 960 x 600. */
export function InboxScene({ t, play, ground = "dark", paintingSrc, painting, className }: Omit<SceneProps, "format">) {
  return (
    <Timeline t={t} play={play} seconds={6} className={className}>
      <Tile ground={ground} paintingSrc={paintingSrc} painting={painting} seed="inbox" width={960} height={600}>
        <Frame x={40} y={56} w={880} h={500}>
          <InboxWindow
            contact={{ name: "Rohan Mehta", tone: "blue", channel: "instagram" }}
            rows={[
              { name: "Rohan Mehta", tone: "blue", channel: "instagram", preview: "Sorry about that, Rohan. I've booked a…", selected: true },
              { name: "Ananya Kapoor", tone: "green", channel: "whatsapp", preview: "Can the blouse be altered before…" },
              { name: "Meera Iyer", tone: "rose", channel: "email", preview: "Re: Order #58210 not delivered" },
              { name: "Visitor 2041", tone: "yellow", channel: "webchat", preview: "Is the sage kurta back in M?" },
              { name: "Kabir Singh", tone: "magenta", channel: "whatsapp", preview: "Thanks, got it!" },
              { name: "Neha Patil", tone: "green", channel: "whatsapp", preview: "Is COD available for Pune?" },
            ]}
          >
            <Beat at={0.05}>
              <InboxBubble from="customer">Wrong shade came. I ordered olive and got mustard. Order #58213</InboxBubble>
            </Beat>
            <Beat at={0.35}>
              <InboxBubble from="ai">
                Sorry about that, Rohan. I've booked a pickup for tomorrow, and the olive one ships today with Delhivery.
              </InboxBubble>
            </Beat>
            <Beat at={0.7}>
              <InboxEvent>Closed by AI Agent</InboxEvent>
            </Beat>
          </InboxWindow>
        </Frame>
      </Tile>
    </Timeline>
  )
}

export const scenes = {
  support: { name: "Support on WhatsApp", Component: SupportScene, seconds: 6, ground: "grid-green" as Ground },
  ctwa: { name: "Click-to-WhatsApp ad", Component: CtwaScene, seconds: 7, ground: "grid-blue" as Ground },
  instagram: { name: "Instagram DM", Component: InstagramScene, seconds: 6, ground: "magenta" as Ground },
  webchat: { name: "Web chat on a painting", Component: WebchatScene, seconds: 6, ground: "ghibli" as Ground },
  inbox: { name: "Inbox overview (wide)", Component: InboxScene, seconds: 6, ground: "dark" as Ground },
} as const
export type SceneId = keyof typeof scenes
