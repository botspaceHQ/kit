// Checks the built package: client parts keep "use client", static parts do not, and no file
// builds class names at runtime (Tailwind could not see them through @source).
// Run after build:lib: node scripts/check.ts
import { readdirSync, readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("../", import.meta.url))
const CLIENT = new Set(["perspective-grid.js", "chat-demo.js", "step-list.js", "counter.js", "reveal.js", "timeline.js"])
const dir = root + "dist/components/"
const errors: string[] = []
for (const f of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
  const js = readFileSync(dir + f, "utf8")
  const client = js.startsWith('"use client"')
  if (CLIENT.has(f) && !client) errors.push(`${f} must start with "use client"`)
  if (!CLIENT.has(f) && client) errors.push(`${f} is static and must not be a client component`)
  if (!CLIENT.has(f) && /from "motion/.test(js)) errors.push(`${f} imports motion but is static`)
  if (/`[^`]*(bg|text|border)-\$\{/.test(js)) errors.push(`${f} builds a class name at runtime`)
}

// Every approved text/ground pair must pass WCAG AA (4.5:1).
const { accents, ink, white, sky, surface, skins } = await import("@botspace/tokens")
const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
const pairs: [string, string, string][] = [
  ["ink on white", ink, white],
  ["ink on sky", ink, sky],
  ["ink on surface", ink, surface.container],
  ...Object.entries(accents).flatMap(([n, a]): [string, string, string][] => [
    [`ink on ${n} container`, ink, a.container],
    [`ink on ${n} field`, ink, a.field],
    [`white on ${n} role`, white, a.base],
  ]),
]
// Channel skins: links sit on quick replies, subtitles on the header.
for (const [n, s] of Object.entries(skins) as [string, Record<string, string>][]) {
  pairs.push([`${n} link on quick reply`, s.link, n === "whatsapp" ? white : (s.chip ?? s.business)])
  pairs.push([`${n} subtitle on header`, s.subtitle, s.header])
}
for (const [label, fg, bg] of pairs) if (ratio(fg, bg) < 4.5) errors.push(`contrast: ${label} is ${ratio(fg, bg).toFixed(2)}:1, below AA`)

// Retired names and faces never come back. The old agent name is spelled from char codes so it
// appears nowhere in the repo, this check included.
const retiredName = new RegExp(`\\b${String.fromCharCode(82, 101, 120)}\\b`, "i")
const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]))
for (const f of ["src", "demo", "docs", "scripts", "README.md", "CHANGELOG.md"].flatMap((p) => (p.includes(".") ? [root + p] : walk(root + p)))) {
  if (!/\.(tsx?|md|css)$/.test(f)) continue
  const t = readFileSync(f, "utf8")
  if (retiredName.test(t)) errors.push(`${f}: the AI Agent has no name (found the retired agent name)`)
  if (!f.endsWith("scripts/check.ts") && /Roboto/.test(t)) errors.push(`${f}: fonts are Styrene and Inter only (found "Roboto")`)
}

if (errors.length) {
  console.error(errors.join("\n"))
  process.exit(1)
}
console.log("marketing: package check passed")
