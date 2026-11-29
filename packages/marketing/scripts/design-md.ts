// Writes DESIGN.md: the whole BotSpace brand in one markdown file for people and AI tools
// (website agents, Claude, Cursor). Built from @botspace/tokens and docs/, so it never drifts.
// Outputs: dist/DESIGN.md (in the package) and preview/design.md + preview/guidelines/*.md
// (served at kit.bot.space/brand/). Run after vite build: node scripts/design-md.ts
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { accents, chat, seed, grid, ink, motion, radius, sky, skins, slate, status, surface, type, white } from "@botspace/tokens"

const root = fileURLToPath(new URL("../", import.meta.url))
const read = (p: string) => readFileSync(root + p, "utf8")
const pkg = JSON.parse(read("package.json"))
const tokensVersion = JSON.parse(read("../tokens/package.json")).version
const table = (head: string[], rows: (string | number)[][]) =>
  [`| ${head.join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n")

const exportsList = [...read("src/index.ts").matchAll(/export \{([^}]+)\}/g)]
  .flatMap((m) => m[1].split(","))
  .map((s) => s.trim().replace(/^type\s+/, ""))
  .filter((s) => /^[A-Z]/.test(s) && !/Props$/.test(s))

const CHAPTERS = ["foundation-and-voice", "naming", "writing-about-ai", "website-copy", "ai-agent", "conversation-design", "mechanics", "partner-marks"]
const demote = (md: string) => md.replace(/^(#+) /gm, "#$1 ")

const md = `# BotSpace design

Generated from @botspace/tokens ${tokensVersion} and @botspace/marketing ${pkg.version}. Do not edit: change the kit (github.com/botspaceHQ/kit) and this file, kit.bot.space and every site that installs the packages update with it.

BotSpace builds AI Agents for Ecommerce. Live today: sales and support. Coming next: socials and operations. Self-serve first, billed per outcome (a resolution or a moderation).

## Rules that always apply

- Colours are Material 3 (m3.material.io/styles/color/system/overview), generated from one seed (${seed}, Tonal Spot). The M3 roles are tokens under their M3 names (bg-surface-container-high, text-on-surface, border-outline-variant); .scheme-dark switches them to the dark scheme.
- Black (ink ${ink}, the dark scheme's surface) is the primary colour for text, main buttons and the hero. M3's own primary role is the seed blue; do not use it for main buttons.
- Sky ${sky} is only for grid lines on ink and the hero highlight.
- The six accents (blue, yellow, magenta, green, purple, rose) are grounds for sections, tiles and images. They are never assigned to the AI Agent, a role or a feature.
- Status colours are for status only, inside product UI.
- Two typefaces: Styrene A for display, Inter for everything else. The dashboard is Inter only. No mono.
- The grid is part of the brand: 50px cells. Text never sits on the grid, the hero included: the grid holds images and product UI only, and copy sits on flat colour.
- One AI Agent, with no name. Write "the AI Agent". Never "chatbot".
- Under prefers-reduced-motion, everything shows its final frame.
- Use the components and tokens below; do not hand-pick colours or redraw the logo.

## Build with the kit

\`\`\`bash
npm i @botspace/tokens @botspace/marketing   # website and creatives
npm i @botspace/kit                          # dashboard (product) UI
\`\`\`

\`\`\`css
@import "tailwindcss";
@import "@botspace/tokens/theme.css";
@import "@botspace/marketing/styles.css";
@source "../node_modules/@botspace/marketing/dist";
\`\`\`

Static parts are server components; only animated parts ("use client") hydrate. Components: ${exportsList.map((e) => `\`${e}\``).join(", ")}.

Assets: \`@botspace/marketing/logo/botspace-{wordmark,mark}-{ink,white}.svg\`, \`@botspace/marketing/paintings/<name>.webp\`, design tokens as W3C JSON at \`@botspace/tokens/tokens.json\`.

## Colour

${table(["Token", "Value", "Use"], [
  ["ink", ink, "Primary: text, main buttons, the hero"],
  ["white", white, "Page"],
  ["sky", sky, "Grid lines on ink, hero highlight. Nothing else."],
  ...Object.entries(slate).map(([k, v]) => [`slate-${k}`, v, "Neutral ramp"]),
])}

${table(["Accent", "Role (marks)", "Field (plain tile ground)", "Container (sections, tiles)"], Object.entries(accents).map(([k, a]) => [k, a.base, a.field, a.container]))}

${table(["Status", "Fill", "Text"], Object.entries(status).map(([k, s]) => [k, s.fill, s.text]))}

${table(["Surface", "Value"], Object.entries(surface).map(([k, v]) => [k, v]))}

Chat in product imagery: outgoing ${chat.out}, incoming ${chat.in}. Channel skins (customer phones): ${Object.keys(skins).join(", ")}.

## Type, shape, grid, motion

${table(["Style", "Size", "Line height", "Tracking"], Object.entries(type).map(([k, [s, l, t]]) => [k, `\`${s}\``, l, t]))}

Radius: ${Object.entries(radius).map(([k, v]) => `${k} ${v}`).join(", ")}. Corners use Figma smoothing (\`smooth\` utility).
Grid: ${grid.cell} cells, ${grid.line} lines.
Motion: ${Object.entries(motion.duration).map(([k, v]) => `${k} ${v}ms`).join(", ")}.

${CHAPTERS.map((c) => demote(read(`docs/guidelines/${c}.md`))).join("\n\n")}

${demote(read("docs/fidelity.md"))}
`

mkdirSync(root + "dist", { recursive: true })
writeFileSync(root + "dist/DESIGN.md", md)
if (existsSync(root + "preview")) {
  writeFileSync(root + "preview/design.md", md)
  cpSync(root + "docs/guidelines", root + "preview/guidelines", { recursive: true })
  writeFileSync(root + "preview/guidelines/fidelity.md", read("docs/fidelity.md"))
}
console.log(`marketing: wrote DESIGN.md (${Math.round(md.length / 1024)} KB)`)
