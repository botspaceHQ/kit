// Writes dist/theme.css (a Tailwind v4 @theme file) from src/tokens.ts. tsc writes dist/index.js.
// Run: node scripts/build.ts
import { mkdirSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { surface, accents, chat, grid, ink, motion, radius, sky, slate, status, type, white, fonts } from "../src/tokens.ts"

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
  add(`color-${name}-field`, a.field, `Plain tile ground (dark-scheme role colour).`)
  add(`color-${name}-container`, a.container, `Accent ground for sections, tiles, images.`)
}
for (const [name, s] of Object.entries(status)) {
  add(`color-status-${name}`, s.fill, "Status only.")
  add(`color-status-${name}-foreground`, s.text)
}
add("color-surface", surface.base, "Chat area and panels in product imagery.")
add("color-surface-container", surface.container, "App canvas; the surface tile ground.")
add("color-surface-high", surface.high)
add("color-surface-dim", surface.dim)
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

const css = `/* @botspace/tokens ${version}. Generated from src/tokens.ts. Do not edit.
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
`
mkdirSync(root + "dist", { recursive: true })
writeFileSync(root + "dist/theme.css", css)
console.log("tokens: wrote dist/theme.css")
