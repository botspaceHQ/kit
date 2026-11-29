import { useEffect, useState, type ReactNode } from "react"
import { marked } from "marked"
import { accents, accentNames, ink, sky, surface, white } from "@botspace/tokens"
import { Container, Display, Eyebrow, Lead, Mark, Wordmark, cx } from "../src/index.ts"
import { contrast } from "./contrast.ts"
import markInk from "../assets/logo/botspace-mark-ink.svg?raw"
import markWhite from "../assets/logo/botspace-mark-white.svg?raw"
import wordInk from "../assets/logo/botspace-wordmark-ink.svg?raw"
import wordWhite from "../assets/logo/botspace-wordmark-white.svg?raw"

/* Logo and Writing pages of the brand section. Writing renders docs/guidelines/*.md: the same files
   ship in the package and in DESIGN.md, so the page, agents and the website read one source. */

const chapters = import.meta.glob("../docs/guidelines/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>
const fidelity = (import.meta.glob("../docs/fidelity.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>)["../docs/fidelity.md"]
const ORDER = ["foundation-and-voice", "naming", "writing-about-ai", "website-copy", "ai-agent", "conversation-design", "mechanics", "partner-marks"]
const docs = [
  ...ORDER.map((id) => ({ id, md: chapters[`../docs/guidelines/${id}.md`] })),
  { id: "fidelity", md: fidelity },
].filter((d) => d.md)
const titleOf = (md: string) => md.match(/^# (.+)$/m)?.[1] ?? ""

function Head({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: ReactNode }) {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Display as="h1" size="xl">
        {title}
      </Display>
      <Lead>{lead}</Lead>
    </div>
  )
}

const download = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

function Asset({ label, svg, file, bg, children }: { label: string; svg: string; file: string; bg: string; children: ReactNode }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex flex-col gap-2">
      <div className="smooth grid aspect-[4/3] place-items-center rounded-tile" style={{ background: bg, color: bg === ink ? white : ink, ["--r" as string]: "24px", boxShadow: bg === white ? "inset 0 0 0 1px #DDE3EA" : undefined }}>
        {children}
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-600">{label}</span>
        <span className="flex gap-3">
          <button
            className="font-medium text-ink underline-offset-4 hover:underline"
            onClick={() => {
              navigator.clipboard?.writeText(svg).then(() => {
                setCopied(true)
                setTimeout(() => setCopied(false), 1500)
              })
            }}
          >
            {copied ? "Copied" : "Copy SVG"}
          </button>
          <a className="font-medium text-ink underline-offset-4 hover:underline" href={download(svg)} download={file}>
            Download
          </a>
        </span>
      </div>
    </div>
  )
}

export function LogoPage() {
  return (
    <Container className="flex flex-col gap-14 py-10 md:py-12">
      <Head eyebrow="Logo" title="Drawn, never typed" lead="A wordmark and a mark, in ink on light grounds and white on dark ones. Use these files; never retype BotSpace in a font." />
      <section className="grid gap-6 md:grid-cols-2">
        <Asset label="Wordmark · ink" svg={wordInk} file="botspace-wordmark-ink.svg" bg={surface.base}>
          <Wordmark height={56} />
        </Asset>
        <Asset label="Wordmark · white" svg={wordWhite} file="botspace-wordmark-white.svg" bg={ink}>
          <Wordmark height={56} />
        </Asset>
        <Asset label="Mark · ink" svg={markInk} file="botspace-mark-ink.svg" bg={white}>
          <Mark size={88} />
        </Asset>
        <Asset label="Mark · white" svg={markWhite} file="botspace-mark-white.svg" bg={ink}>
          <Mark size={88} />
        </Asset>
      </section>
      <section className="grid gap-10 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-display-sm">Clear space and size</h2>
          <p className="text-slate-600">Clear space equals the height of the mark on every side. Minimum width: wordmark 80px on screen and 20mm in print, mark 16px.</p>
          <div className="grid place-items-center rounded-tile bg-slate-50 py-12">
            <div className="p-[48px] outline-2 outline-sky outline-dashed">
              <Wordmark height={48} />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="font-display text-display-sm">Which one, and where</h2>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-slate-700">
            <li>Wordmark when the space is wider than 3:1 and at least 80px wide. Otherwise the mark.</li>
            <li>The mark fills 50% of a squircle container (app icon) and 42% of a circle (WhatsApp profile).</li>
            <li>Bottom left on posts, ads and slides. Top left on web pages and documents. Never centred, never top right.</li>
            <li>With a partner: BotSpace first, a 1px divider, the partner's own mark at the same height.</li>
          </ul>
          <div className="grid grid-cols-4 gap-3">
            {[ink, white, accents.blue.field, accents.purple.field].map((bg, i) => (
              <div key={bg} className={cx("grid aspect-square place-items-center", i % 2 ? "rounded-full" : "smooth rounded-[28px]")} style={{ background: bg, color: bg === ink ? white : ink, boxShadow: bg === white ? "inset 0 0 0 1px #DDE3EA" : undefined }}>
                <Mark size={i % 2 ? 30 : 36} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-tile bg-status-success/50 p-6">
          <h3 className="mb-3 font-medium">Do</h3>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-slate-700">
            <li>Use the SVGs on this page or from @botspace/marketing/logo/*</li>
            <li>Ink on light, white on dark</li>
            <li>Scale proportionally</li>
          </ul>
        </div>
        <div className="rounded-tile bg-status-danger/50 p-6">
          <h3 className="mb-3 font-medium">Don't</h3>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-slate-700">
            <li>Stretch, rotate, outline or recolour it in an accent</li>
            <li>Add shadows, glows, gradients or the sparkle</li>
            <li>Retype BotSpace in another font</li>
          </ul>
        </div>
      </section>
    </Container>
  )
}

const pairs: [string, string, string][] = [
  ["Ink on white", ink, white],
  ["White on ink", white, ink],
  ["Ink on sky", ink, sky],
  ["Ink on surface", ink, surface.container],
  ...accentNames.flatMap((a): [string, string, string][] => [
    [`Ink on ${a} container`, ink, accents[a].container],
    [`Ink on ${a} field`, ink, accents[a].field],
    [`White on ${a} role`, white, accents[a].base],
  ]),
]

export function ContrastBlock() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {pairs.map(([label, fg, bg]) => {
        const r = contrast(fg, bg)
        return (
          <div key={label} className="flex flex-col gap-1">
            <div className="smooth grid h-20 place-items-center rounded-card text-lg font-medium" style={{ background: bg, color: fg, ["--r" as string]: "14px", boxShadow: bg === white ? "inset 0 0 0 1px #DDE3EA" : undefined }}>
              Aa {r.toFixed(1)}
            </div>
            <span className="text-xs text-slate-600">
              {label} · {r >= 7 ? "AAA" : r >= 4.5 ? "AA" : "AA large"}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export function WritingPage() {
  const [id, setId] = useState(() => new URLSearchParams(location.hash.split("?")[1]).get("c") ?? docs[0].id)
  const doc = docs.find((d) => d.id === id) ?? docs[0]
  useEffect(() => window.scrollTo(0, 0), [id])
  return (
    <Container className="flex flex-col gap-10 py-10 md:py-12">
      <Head
        eyebrow="Writing"
        title="Words are part of the brand"
        lead={
          <>
            Voice, naming, how we write about the AI Agent, conversation design and the word list. Every chapter is plain markdown in @botspace/marketing/docs, and all of it is in one file for AI tools at{" "}
            <a className="underline underline-offset-4" href="design.md">
              design.md
            </a>
            .
          </>
        }
      />
      <div className="grid gap-10 md:grid-cols-[220px_1fr]">
        <nav className="flex gap-1 overflow-x-auto md:sticky md:top-32 md:flex-col md:self-start">
          {docs.map((d) => (
            <button
              key={d.id}
              onClick={() => {
                setId(d.id)
                history.replaceState(null, "", `#writing?c=${d.id}`)
              }}
              className={cx("shrink-0 rounded-md px-2 py-1.5 text-left text-sm", d.id === doc.id ? "bg-(--accent) font-medium text-(--foreground)" : "text-(--foreground)/85 hover:bg-(--muted)")}
            >
              {titleOf(d.md)}
            </button>
          ))}
        </nav>
        <article className="bs-prose max-w-3xl" dangerouslySetInnerHTML={{ __html: marked.parse(doc.md, { async: false }) }} />
      </div>
    </Container>
  )
}
