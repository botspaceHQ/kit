// Writes everything that carries a BotSpace value, from src/tokens.ts and src/product.ts
// (colours come from src/scheme.ts, which scripts/scheme.ts generates from src/seed.ts):
//   dist/theme.css                                   Tailwind v4 theme for bot.space and the marketing kit
//   dist/tokens.json                                 the same values as W3C design tokens (DTCG 2025.10), for Figma and other tools
//   ../product/src/styles/botspace-tokens.css        the dashboard kit's colour tokens
// tsc writes dist/tokens.js. Run: node scripts/build.ts  (add --check to fail instead of writing the product CSS)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { surface, accents, chat, grid, ink, motion, radius, sky, slate, status, type, white, fonts, m3Light, m3Dark, palettes, accentPalettes, seed } from "../src/tokens.ts"
import { productDark, productHeader, productLight, type ProductToken } from "../src/product.ts"

const root = fileURLToPath(new URL("../", import.meta.url))
const version = (await import("../package.json", { with: { type: "json" } })).default.version
const bezier = (e: readonly number[]) => `cubic-bezier(${e.join(", ")})`

const lines: string[] = []
const add = (name: string, value: string, note = "") => lines.push(`  --${name}: ${value};${note ? ` /* ${note} */` : ""}`)

add("color-ink", ink, "Primary. Text, main buttons, the hero ground.")
add("color-white", white)
add("color-sky", sky, "Grid lines on ink and the hero highlight only.")
for (const [step, v] of Object.entries(slate)) add(`color-slate-${step}`, v)
for (const [name, a] of Object.entries(accents)) {
  add(`color-${name}`, a.base, `Accent role colour. Marks and illustration, not body text.`)
  add(`color-${name}-field`, a.field, `Plain tile ground and icon body (dark-scheme role colour).`)
  add(`color-on-${name}-field`, a.onField, `Detail on field, e.g. an icon's inner part (dark-scheme On colour).`)
  add(`color-${name}-container`, a.container, `Accent ground for sections, tiles, images.`)
}
for (const [name, s] of Object.entries(status)) {
  add(`color-status-${name}`, s.fill, "Status only.")
  add(`color-status-${name}-foreground`, s.text)
}
// Material 3 roles under the M3 docs' names: bg-surface-container-high, text-on-surface, border-outline-variant.
const roleNotes: Record<string, string> = {
  primary: "M3 primary (the seed blue). Main buttons use ink, not this.",
  surface: "Chat area and panels in product imagery.",
  "surface-container": "App canvas; the surface tile ground.",
}
for (const [role, hex] of Object.entries(m3Light)) add(`color-${role}`, hex, roleNotes[role])
add("color-surface-high", surface.high, "Short name for surface-container-high.")
add("color-ground-dark", surface.dark, "The dark tile ground.")
add("color-chat-out", chat.out, "Agent message in product imagery.")
add("color-chat-in", chat.in, "Customer message in product imagery.")
for (const [name, [size, lh, ls]] of Object.entries(type)) {
  add(`text-${name}`, size)
  add(`text-${name}--line-height`, lh)
  add(`text-${name}--letter-spacing`, ls)
}
for (const [name, v] of Object.entries(radius)) add(`radius-${name}`, v)
add("spacing-grid", grid.cell, "One grid cell (50px). size-grid, w-grid, p-grid.")
for (const [name, e] of Object.entries(motion.ease)) add(`ease-${name}`, bezier(e))

const vars: string[] = []
const v = (name: string, value: string) => vars.push(`  --${name}: ${value};`)
v("grid-cell", grid.cell)
v("grid-line", grid.line)
v("grid-line-on-ink", grid.lineOnInk)
v("grid-line-on-accent", grid.lineOnAccent)
for (const [name, ms] of Object.entries(motion.duration)) v(`motion-${name.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}`, `${ms}ms`)

// The dark scheme: put .scheme-dark on any element (a section, a tile, <html>) and every M3 role under it
// switches to its dark value. Brand colours (ink, sky, accents) stay as they are.
const darkRoles = Object.entries(m3Dark).map(([role, hex]) => `  --color-${role}: ${hex};`).join("\n")

const css = `/* @botspace/tokens ${version}. Generated from src/tokens.ts. Do not edit.
   Colours: Material 3, seed ${seed}. Role names match https://m3.material.io/styles/color/roles.
   Use after Tailwind:  @import "tailwindcss";  @import "@botspace/tokens/theme.css";
   Fonts are the app's job: set --font-styrene and --font-inter (next/font variable) on <html>. */

/* static: every variable is emitted, so creatives can use var(--color-*) in inline styles. */
@theme static {
${lines.join("\n")}
}

/* Fonts resolve per element, so next/font variables set on <html> or <body> both work. */
@theme inline {
  --font-display: ${fonts.display};
  --font-sans: ${fonts.sans};
}

:root {
${vars.join("\n")}
}

.scheme-dark {
${darkRoles}
  color-scheme: dark;
}
`
mkdirSync(root + "dist", { recursive: true })
writeFileSync(root + "dist/theme.css", css)
console.log("tokens: wrote dist/theme.css")

// ---- Product kit colour tokens ------------------------------------------------------------------
const block = (sel: string, groups: readonly (readonly ProductToken[])[]) =>
  `${sel} {\n` +
  groups.map((g) => g.map(([n, v, note]) => `    --${n}: ${v};${note ? ` /* ${note} */` : ""}`).join("\n")).join("\n\n") +
  "\n}\n"
const productCss = `${productHeader}\n\n${block(":root", productLight)}\n${block(".dark", productDark)}`
const productPath = root + "../product/src/styles/botspace-tokens.css"
if (process.argv.includes("--check")) {
  if (readFileSync(productPath, "utf8") !== productCss) {
    console.error("tokens: packages/product/src/styles/botspace-tokens.css is out of date. Edit packages/tokens/src/product.ts and run npm run build -w @botspace/tokens.")
    process.exit(1)
  }
} else {
  writeFileSync(productPath, productCss)
  console.log("tokens: wrote ../product/src/styles/botspace-tokens.css")
}

// Brand and product must agree where they share a meaning.
const lightMap = Object.fromEntries(productLight.flat().map(([n, v]) => [n, v.toLowerCase()]))
const same: [string, string, string][] = [
  ["primary", lightMap.primary, ink],
  ["success", lightMap.success, status.success.fill],
  ["success-foreground", lightMap["success-foreground"], status.success.text],
  ["warning", lightMap.warning, status.warning.fill],
  ["info", lightMap.info, status.info.fill],
  ["danger", lightMap.danger, status.danger.fill],
  ["sidebar", lightMap.sidebar, surface.base],
]
for (const [n, a, b] of same)
  if (a !== b.toLowerCase()) {
    console.error(`tokens: product --${n} ${a} differs from the brand value ${b}`)
    process.exit(1)
  }

// ---- W3C design tokens (DTCG 2025.10) -----------------------------------------------------------
type Node = { [k: string]: Node | string | number | readonly unknown[] }
const color = (hex: string, description?: string): Node => ({ $type: "color", $value: hex, ...(description ? { $description: description } : {}) })
const group = <T,>(o: Record<string, T>, f: (v: T, k: string) => Node): Node => Object.fromEntries(Object.entries(o).map(([k, x]) => [k, f(x, k)]))
const dtcg: Node = {
  $schema: "https://www.designtokens.org/schemas/2025.10/format.json",
  $description: `@botspace/tokens ${version}. Generated from src/tokens.ts. Do not edit.`,
  color: {
    ink: color(ink, "Primary. Text, main buttons, the hero ground."),
    white: color(white),
    sky: color(sky, "Grid lines on ink and the hero highlight only."),
    slate: group(slate, (x) => color(x)),
    accent: group(accents, (a) => ({
      base: color(a.base, "Marks and illustration. Not body text."),
      field: color(a.field, "Plain tile ground and icon body."),
      onField: color(a.onField, "Detail on field (dark-scheme On colour)."),
      container: color(a.container, "Ground for sections, tiles, images. Never mapped to a role."),
    })),
    status: group(status, (x) => ({ fill: color(x.fill, "Status only."), text: color(x.text) })),
    surface: group(surface, (x) => color(x)),
    chat: group(chat, (x) => color(x)),
  },
  m3: {
    $description: `Material 3 colour roles from seed ${seed}. Names match https://m3.material.io/styles/color/roles.`,
    light: group(m3Light, (x) => color(x)),
    dark: group(m3Dark, (x) => color(x)),
    palette: group({ ...palettes, ...accentPalettes } as Record<string, Record<string, string>>, (r) => group(r, (x) => color(x))),
  },
  product: {
    light: Object.fromEntries(productLight.flat().map(([n, v, note]) => [n, color(v, note)])),
    dark: Object.fromEntries(productDark.flat().map(([n, v, note]) => [n, color(v, note)])),
  },
  font: group(fonts, (x) => ({ $type: "fontFamily", $value: x })),
  dimension: {
    grid: { $type: "dimension", $value: { value: parseFloat(grid.cell), unit: "px" }, $description: "One grid cell." },
  },
  duration: group(motion.duration, (ms) => ({ $type: "duration", $value: { value: ms, unit: "ms" } })),
  easing: group(motion.ease, (e) => ({ $type: "cubicBezier", $value: [...e] })),
}
writeFileSync(root + "dist/tokens.json", JSON.stringify(dtcg, null, 2) + "\n")
console.log("tokens: wrote dist/tokens.json")
