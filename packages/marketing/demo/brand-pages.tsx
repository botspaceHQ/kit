import { useEffect, useRef, useState, type ReactNode } from "react"
import { accents, accentNames, paintings, skins, status, surface, type Painting } from "@botspace/tokens"
import {
  Beat,
  Container,
  Count,
  Display,
  Eyebrow,
  Frame,
  InboxScene,
  Lead,
  Phone,
  QuickReplies,
  EmailMessage,
  SkinBody,
  SkinBubble,
  SkinComposer,
  SkinHeader,
  StatusChip,
  Tile,
  Timeline,
  Typed,
  SupportScene,
  scenes,
  type Ground,
  type SceneId,
} from "../src/index.ts"
import { paintingSrc } from "./paintings.ts"
import { ContrastBlock } from "./guideline-pages.tsx"

/* The brand section of kit.bot.space: guidelines, tiles, skins, product fidelity, motion, imagery, Studio. */

function Page({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <Container className="flex flex-col gap-12 py-10 md:py-12">
      <div className="flex max-w-3xl flex-col gap-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Display as="h1" size="xl">
          {title}
        </Display>
        {lead && <Lead>{lead}</Lead>}
      </div>
      {children}
    </Container>
  )
}

function Block({ title, children, note }: { title: string; children: ReactNode; note?: ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-display-sm font-medium">{title}</h2>
        {note && <p className="max-w-3xl text-base text-slate-600">{note}</p>}
      </div>
      {children}
    </section>
  )
}

function Rules({ items }: { items: ReactNode[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-3 md:grid-cols-2">
      {items.map((r, i) => (
        <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
          <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
          <span>{r}</span>
        </li>
      ))}
    </ul>
  )
}

function Swatch({ name, hex, dark }: { name: string; hex: string; dark?: boolean }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-card ring-1 ring-slate-300">
      <div className="flex h-20 items-end p-3 text-xs font-semibold" style={{ background: hex, color: dark ? "#fff" : "#1A1B1C" }}>
        {name}
      </div>
      <div className="bg-white px-3 py-2 text-xs font-tabular text-slate-600">{hex}</div>
    </div>
  )
}

/* ---------------------------------------------------------------- Guidelines */

export function GuidelinesPage() {
  return (
    <Page
      eyebrow="Brand guidelines"
      title="The AI agent built for e-commerce"
      lead="BotSpace makes one AI agent for e-commerce brands. It sells and supports today; socials and operations come next. Brands set it up themselves and pay per outcome: a resolution or a moderation."
    >
      <Block title="How we talk about the product">
        <Rules
          items={[
            "One AI agent, singular, with no name. Write “the AI agent”. Never “Rex”.",
            "Live today: sales and support. Coming soon: socials and operations. Never show what is coming as live.",
            "Pricing is per outcome. An outcome is a resolution or a moderation. Revenue influenced can be shown, not charged.",
            "A product, self-serve first. Not an agency and not a “builder”. Our team can run it for a brand, but that is not the lead.",
            "Counts and ₹ amounts in examples are fine and marked as examples. No rates or percentages about AI performance without an approved base.",
            "Realistic Indian D2C detail: first names, ₹ with Indian grouping (₹1,20,000 or ₹1.2L), Delhivery, Shiprocket, order numbers, cities.",
          ]}
        />
      </Block>

      <Block title="Voice">
        <Rules
          items={[
            "Plain and specific. Say the result: “orders sync from Shopify in real time”, not “seamless”.",
            "British and Indian English: colour, organise, catalogue.",
            "No em or en dashes, no emoji in our own copy (customers' chat messages can have them), no “X. Y. Z.” headlines.",
            "Words we avoid: seamless, elevate, unlock, supercharge, delve, dive in, game-changer, revolutionise.",
            "No titles inside visuals. The headline lives on the page, the slide or in the post copy.",
            "End with the outcome: “Closed by AI Agent”, “Order placed · ₹1,640”.",
          ]}
        />
      </Block>

      <Block title="Colour" note="Black is primary. Sky is for grid lines and the hero highlight only. The six accents are grounds for sections, tiles and images, and are never mapped to the agent, a role or a feature. Status colours are for status only, inside product UI.">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Swatch name="Ink · primary" hex="#1A1B1C" dark />
          <Swatch name="Sky · grid and highlight" hex="#C5E7FF" />
          <Swatch name="Dark ground" hex={surface.dark} dark />
          <Swatch name="Surface container" hex={surface.container} />
        </div>
        <div className="flex flex-col gap-3">
          {accentNames.map((a) => (
            <div key={a} className="grid grid-cols-3 gap-3">
              <Swatch name={`${a} · role`} hex={accents[a].base} dark />
              <Swatch name={`${a} · field`} hex={accents[a].field} />
              <Swatch name={`${a} · container`} hex={accents[a].container} />
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(status) as (keyof typeof status)[]).map((s) => (
            <StatusChip key={s} status={s}>
              {s}: status only
            </StatusChip>
          ))}
        </div>
      </Block>

      <Block title="Contrast" note="Every approved text and ground pair, measured (WCAG 2). The kit's tests fail if a pair drops below AA. Ink on every container and field passes; white only goes on ink and the deep role colours.">
        <ContrastBlock />
      </Block>

      <Block title="Type" note="Two typefaces. Styrene A for headlines and big numbers, Regular weight, tight tracking. Inter for everything else, including all product UI. The dashboard is Inter only. Numbers use Inter tabular figures. This page falls back to Inter where Styrene is not loaded.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-tile bg-slate-100 p-8">
            <span className="text-xs font-semibold tracking-wide text-slate-600 uppercase">Styrene A · display</span>
            <span className="font-display text-display-lg">Every order, answered</span>
          </div>
          <div className="flex flex-col gap-3 rounded-tile bg-slate-100 p-8">
            <span className="text-xs font-semibold tracking-wide text-slate-600 uppercase">Inter · text and UI</span>
            <span className="text-lead">The AI agent checks the order, follows your policy and closes the chat. Order #58213 · ₹2,340</span>
          </div>
        </div>
      </Block>

      <Block title="Grid" note="The grid is identity. 50px cells, 2px lines. It lives behind product imagery and in the hero floor below the copy. Text never sits on it, the hero included: copy always sits on flat colour.">
        <div className="grid gap-4 md:grid-cols-3">
          <Tile ground="dark" seed="g1" />
          <Tile ground="grid-purple" seed="g2" />
          <div className="flex flex-col justify-end gap-2 rounded-tile bg-purple-container p-8">
            <h3 className="font-display text-display-sm">Text sits on flat colour</h3>
            <p className="text-slate-700">Cards with copy never carry the grid.</p>
          </div>
        </div>
      </Block>
    </Page>
  )
}

/* ---------------------------------------------------------------- Tiles */

const GROUNDS: Ground[] = ["dark", ...accentNames.map((a) => `grid-${a}` as Ground), ...accentNames, "surface", "ghibli"]

export function TilesPage() {
  return (
    <Page
      eyebrow="Tiles"
      title="The canvas every visual sits on"
      lead="Pick a ground by name, put product inside, and the grid and stars place themselves. Tiles are drawn at 540 px and scale to fit, so they line up on the site, in posts and in video."
    >
      <Block title="Rules">
        <Rules
          items={[
            "Grounds: dark, grid-<accent>, <accent> (plain field), surface, ghibli. Status colours never become grounds.",
            "Grid: 50 px cells, 2 px lines. Lines and stars are one colour: the ground +20 per channel, +12 on dark.",
            "At most two stars, one each side, on grid crossings, at repeatable random spots. Never behind or touching product. No room, no star.",
            "Product sits in a soft white frame: 7.2 px white at 71.5%, 80% on paintings and surface, 12% around dark UI.",
            "Corners are Figma corner smoothing 100%: superellipse(2.29) at 2.21x the Figma radius.",
            "Text and cards stay 40 px from every edge. Only a phone or chat may bleed off the bottom, through empty space.",
          ]}
        />
      </Block>
      <Block title="Grounds">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {GROUNDS.map((g) => (
            <figure key={g} className="flex flex-col gap-2">
              <Tile ground={g} seed={g} paintingSrc={paintingSrc["flower-shop"]}>
                <Frame x={150} y={150} w={240} h={240} variant={g === "dark" ? "auto" : "auto"} />
              </Tile>
              <figcaption className="text-sm font-medium">{g}</figcaption>
            </figure>
          ))}
        </div>
      </Block>
    </Page>
  )
}

/* ---------------------------------------------------------------- Skins */

export function SkinsPage() {
  const phone = (children: ReactNode, ground: Ground, skin: keyof typeof skins, h?: number) => (
    <Tile ground={ground} seed={skin}>
      <Phone skin={skin} x={125} y={60} w={290} h={h}>
        {children}
      </Phone>
    </Tile>
  )
  return (
    <Page
      eyebrow="Channel skins"
      title="Our own channel themes"
      lead="Customer-side phones in BotSpace's own skins, measured from bot.space and the deck. The phone is the customer's, so their messages are on the right. No status bar, timestamps, ticks or tails, and never Intercom's doodle wallpaper."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <figure className="flex flex-col gap-2">
          {phone(
            <>
              <SkinHeader skin="whatsapp" name="Kora Linen" />
              <SkinBody>
                <SkinBubble skin="whatsapp" from="customer">Do you ship to Kochi?</SkinBubble>
                <SkinBubble skin="whatsapp" from="business">Yes, in 3 to 4 days with Delhivery. Free above ₹999.</SkinBubble>
                <QuickReplies skin="whatsapp" options={["Shop new arrivals"]} />
              </SkinBody>
            </>,
            "grid-green",
            "whatsapp"
          )}
          <figcaption className="text-sm"><b>WhatsApp.</b> Beige wallpaper #EAE6E0, customer #DCF6C5, brand white, links cyan #1EABE9, no verified badge.</figcaption>
        </figure>
        <figure className="flex flex-col gap-2">
          {phone(
            <>
              <SkinHeader skin="instagram" name="Guldaan Home" tone="rose" />
              <SkinBody>
                <SkinBubble skin="instagram" from="customer">Is this cushion cover washable?</SkinBubble>
                <SkinBubble skin="instagram" from="business">It is. Cold machine wash, and it keeps its colour.</SkinBubble>
              </SkinBody>
            </>,
            "magenta",
            "instagram"
          )}
          <figcaption className="text-sm"><b>Instagram.</b> White surface, customer deep magenta #804D7A, brand #E5E8ED.</figcaption>
        </figure>
        <figure className="flex flex-col gap-2">
          {phone(
            <>
              <SkinHeader skin="instagram-dark" name="Guldaan Home" tone="rose" />
              <SkinBody>
                <SkinBubble skin="instagram-dark" from="customer">Is this cushion cover washable?</SkinBubble>
                <SkinBubble skin="instagram-dark" from="business">It is. Cold machine wash, and it keeps its colour.</SkinBubble>
              </SkinBody>
            </>,
            "dark",
            "instagram-dark"
          )}
          <figcaption className="text-sm"><b>Instagram dark.</b> Proposed: each light role mapped to its dark-scheme token. Needs sign-off before use.</figcaption>
        </figure>
        <figure className="flex flex-col gap-2">
          {phone(
            <>
              <SkinHeader skin="webchat" name="Saaf Skin" tone="purple" />
              <SkinBody>
                <SkinBubble skin="webchat" from="business">Hi! Ask me about orders, returns or products.</SkinBubble>
                <QuickReplies skin="webchat" options={["Track my order", "Returns"]} />
                <SkinBubble skin="webchat" from="customer">Track my order</SkinBubble>
              </SkinBody>
              <SkinComposer />
            </>,
            "surface",
            "webchat",
            420
          )}
          <figcaption className="text-sm"><b>Web chat.</b> White panel, customer ink #181C1F, brand #E5E8ED, outline chips, pill composer.</figcaption>
        </figure>
        <figure className="flex flex-col gap-2">
          {phone(
            <>
              <SkinHeader skin="email" name="Re: Order #58210 not delivered" />
              <EmailMessage name="Meera Iyer" detail="to support" body="My order was marked delivered yesterday but nothing arrived." tone="rose" />
              <EmailMessage name="Saaf Skin" detail="to me" body="Sorry, Meera. Shiprocket confirms a failed drop. A new parcel ships today." tone="purple" />
            </>,
            "grid-yellow",
            "email"
          )}
          <figcaption className="text-sm"><b>Email.</b> Gmail-style blocks, hairlines #C2C6C9, no bubbles.</figcaption>
        </figure>
      </div>
    </Page>
  )
}

/* ---------------------------------------------------------------- Product */

export function ProductPage() {
  return (
    <Page
      eyebrow="Product mockups"
      title="The real dashboard, simplified"
      lead="The real layout and look with fewer details. Source: docs/fidelity.md in @botspace/marketing, copied as written from the brand system."
    >
      <InboxScene play="once" />
      <Block title="Trimming rules">
        <Rules
          items={[
            "One story per image. Its row is selected at the top of the list; the rest is quiet context.",
            "Lists: 5 or 6 rows. No 999+, banners, viewer dots, scrollbars, empty states or typos.",
            "Thread: 2 or 3 messages plus at most one event line. The story message is never truncated.",
            "List previews end with an ellipsis at a word and match the thread (the selected row shows the last message).",
            "The tile edge never cuts text. A bleed falls through padding or empty space: under the last row's text, or below the composer.",
            "Real-sounding Indian D2C data: names, Rs amounts, order numbers, couriers.",
            "No top bar. List rows: avatar with channel badge, name, last message. No times, chips or unread counts.",
            "AI replies carry the sparkle avatar and no sender label. The app's near-black primary, Inter at 15px.",
          ]}
        />
      </Block>
    </Page>
  )
}

/* ---------------------------------------------------------------- Motion */

export function MotionPage() {
  const [t, setT] = useState(1)
  return (
    <Page
      eyebrow="Motion"
      title="The frame stays put. The product changes inside it."
      lead="Every visual is one timeline. Beat shows a part, Count counts a number up, Typed types text in. The still is the last frame, so a PNG, a LinkedIn post and an MP4 come from the same scene."
    >
      <div className="grid items-start gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <SupportScene t={t} />
          <label className="flex items-center gap-3 text-sm font-medium" htmlFor="motion-scrub">
            t = {t.toFixed(2)}
            <input id="motion-scrub" type="range" min={0} max={1} step={0.01} value={t} onChange={(e) => setT(+e.target.value)} className="flex-1 accent-ink" />
          </label>
        </div>
        <div className="flex flex-col gap-6">
          <Rules
            items={[
              <><b>Beat</b> at a point on the timeline: rise, fade, pop or slide in. Layout is reserved, so nothing jumps.</>,
              <><b>Count</b> runs a number up during its beat, with Indian grouping.</>,
              <><b>Typed</b> types a draft or reply in.</>,
              "On the website a timeline plays when it scrolls into view and loops with a hold on the last frame.",
              "Reduced motion, thumbnails and server HTML show the last frame.",
              "Remotion and the export script drive it frame by frame: <Timeline t={frame / total}>.",
            ]}
          />
          <div className="rounded-tile bg-slate-100 p-6">
            <Timeline seconds={4}>
              <p className="text-sm text-slate-600">Resolved this month (example data)</p>
              <p className="font-display text-display-lg">
                <Count at={0.1} dur={0.6} to={48210} />
              </p>
              <Beat at={0.7}>
                <p className="text-base">
                  <Typed at={0.7} dur={0.25} text="Billed per resolution." />
                </p>
              </Beat>
            </Timeline>
          </div>
        </div>
      </div>
    </Page>
  )
}

/* ---------------------------------------------------------------- Imagery */

export function ImageryPage() {
  return (
    <Page
      eyebrow="Imagery"
      title="Painted, warm, a little Ghibli"
      lead="All art is Ghibli-style painting: soft daylight, everyday Indian shopfronts and landscapes, no stock photos, no 3D and no photoreal AI people. Paintings are tile grounds: product sits on them in the 80% frame."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {(Object.keys(paintings) as Painting[]).map((p) => (
          <figure key={p} className="flex flex-col gap-2">
            <img src={paintingSrc[p]} alt={`Painting: ${p.replace("-", " ")}`} className="aspect-[3/2] w-full rounded-tile object-cover" />
            <figcaption className="text-sm font-medium">
              {p} <span className="font-normal text-slate-600">· @botspace/marketing/paintings/{p}.webp</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Page>
  )
}

/* ---------------------------------------------------------------- Studio */

export function StudioPage() {
  const [id, setId] = useState<SceneId>("support")
  const [ground, setGround] = useState<Ground>(scenes.support.ground)
  const [painting, setPainting] = useState<Painting>("flower-shop")
  const [format, setFormat] = useState<"square" | "portrait">("square")
  const [t, setT] = useState(1)
  const [playing, setPlaying] = useState(false)
  const [busy, setBusy] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const scene = scenes[id]
  const wide = id === "inbox"

  useEffect(() => {
    if (!playing) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = ((now - start) / 6000) % 1.25
      setT(Math.min(1, p))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const download = async () => {
    if (!stage.current) return
    setBusy(true)
    setPlaying(false)
    setT(1)
    try {
      const { toPng } = await import("html-to-image")
      const node = stage.current.firstElementChild as HTMLElement
      const url = await toPng(node, { pixelRatio: 1080 / node.offsetWidth })
      const a = document.createElement("a")
      a.href = url
      a.download = `${id}-${ground}-${format}.png`
      a.click()
    } finally {
      setBusy(false)
    }
  }

  const Scene = scene.Component
  const select = "h-10 rounded-pill border border-slate-300 bg-white px-4 text-sm"
  return (
    <Page eyebrow="Studio" title="Make a visual" lead="Pick a scene, a ground and a format. Play it, scrub it, and save the still. For MP4 and LinkedIn video, run the export script with the same choices.">
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div ref={stage} className={wide ? "w-full" : "mx-auto w-full max-w-[540px]"}>
          <Scene t={t} ground={ground} paintingSrc={paintingSrc[painting]} painting={painting} format={format} />
        </div>
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="studio-scene">
            Scene
            <select
              id="studio-scene"
              className={select}
              value={id}
              onChange={(e) => {
                const next = e.target.value as SceneId
                setId(next)
                setGround(scenes[next].ground)
              }}
            >
              {(Object.keys(scenes) as SceneId[]).map((s) => (
                <option key={s} value={s}>
                  {scenes[s].name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="studio-ground">
            Ground
            <select id="studio-ground" className={select} value={ground} onChange={(e) => setGround(e.target.value as Ground)}>
              {GROUNDS.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          {ground === "ghibli" && (
            <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="studio-painting">
              Painting
              <select id="studio-painting" className={select} value={painting} onChange={(e) => setPainting(e.target.value as Painting)}>
                {(Object.keys(paintings) as Painting[]).map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
          )}
          {!wide && (
            <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="studio-format">
              Format
              <select id="studio-format" className={select} value={format} onChange={(e) => setFormat(e.target.value as "square" | "portrait")}>
                <option value="square">Square 1080 x 1080</option>
                <option value="portrait">LinkedIn portrait 1080 x 1350</option>
              </select>
            </label>
          )}
          <label className="flex items-center gap-3 text-sm font-medium" htmlFor="studio-scrub">
            <span className="w-14 font-tabular">t {t.toFixed(2)}</span>
            <input
              id="studio-scrub"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={t}
              onChange={(e) => {
                setPlaying(false)
                setT(+e.target.value)
              }}
              className="flex-1 accent-ink"
            />
          </label>
          <div className="flex gap-2">
            <button type="button" className="h-11 flex-1 rounded-pill bg-ink text-sm font-semibold text-white" onClick={() => setPlaying((p) => !p)}>
              {playing ? "Pause" : "Play"}
            </button>
            <button type="button" className="h-11 flex-1 rounded-pill border border-slate-300 text-sm font-semibold" onClick={download} disabled={busy}>
              {busy ? "Saving…" : "Save PNG"}
            </button>
          </div>
          <div className="rounded-card bg-slate-100 p-4 text-xs leading-relaxed">
            <p className="mb-1 font-semibold">Video</p>
            <code className="break-all">
              node scripts/export.ts --scene {id} --ground {ground}
              {format === "portrait" && !wide ? " --format portrait" : ""} --video
            </code>
          </div>
        </div>
      </div>
    </Page>
  )
}
