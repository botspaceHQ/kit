// Renders the icon definitions in icons/draw/*.icons.ts to icons/svg/<id>.svg, plus one copy per
// badge (<id>-<badge>.svg), and records names and tags in icons/tags.json.
// Run: node scripts/draw-icons.ts   (then node scripts/icons.ts rebuilds the page data)
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs"
import { fileURLToPath, pathToFileURL } from "node:url"
import { DARK, LIGHT, SPEC, badgeGlyph, ci, isModifier, modifierGlyph, type Badge, type Icon, type Part } from "../icons/draw/kit.ts"

const root = fileURLToPath(new URL("../", import.meta.url))
const out = root + "icons/svg/"
mkdirSync(out, { recursive: true })

const color = (p: Part) => (p.layer === "l" ? LIGHT : DARK)
function part(p: Part): string {
  if (p.w) return `<path d="${p.d}" stroke="${color(p)}" stroke-width="${p.w}" stroke-linecap="round" stroke-linejoin="round"/>`
  if (p.round) return `<path d="${p.d}" fill="${color(p)}" stroke="${color(p)}" stroke-width="${p.round}" stroke-linejoin="round"/>`
  return `<path d="${p.d}" fill="${color(p)}"/>`
}

const B = SPEC.badge
export function render(icon: Icon, badge?: Badge): string {
  let body = icon.parts.map(part).join("")
  if (icon.transform) body = `<g transform="${icon.transform}">${body}</g>`
  if (badge && isModifier(badge)) {
    // The cut follows the glyph's own outline, 3 px wide.
    const glyph = modifierGlyph[badge]
    const cut = glyph
      .map((p) => `<path d="${p.d}" fill="${p.w ? "none" : "#000"}" stroke="#000" stroke-width="${(p.w ?? p.round ?? 0) + 6}" stroke-linecap="round" stroke-linejoin="round"/>`)
      .join("")
    body =
      `<mask id="bs-cut-${badge}" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48"><rect width="48" height="48" fill="#fff"/>${cut}</mask>` +
      `<g mask="url(#bs-cut-${badge})">${body}</g>` +
      glyph.map(part).join("")
  } else if (badge) {
    // The mask cuts a ring around the badge so it reads on any ground. Mask colours are not
    // icon colours; the recolourer skips <mask> blocks.
    body =
      `<mask id="bs-cut-${badge}" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48"><rect width="48" height="48" fill="#fff"/><circle cx="${B.cx}" cy="${B.cy}" r="${B.cut}" fill="#000"/></mask>` +
      `<g mask="url(#bs-cut-${badge})">${body}</g>` +
      part({ layer: "d", d: ci(B.cx, B.cy, B.r) }) +
      badgeGlyph[badge].map(part).join("")
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none">${body}</svg>\n`
}

type Meta = { name?: string; category?: string; sub?: string; tags?: string[] }
const tagsFile = root + "icons/tags.json"
const meta: Record<string, Meta> = existsSync(tagsFile) ? JSON.parse(readFileSync(tagsFile, "utf8")) : {}

let count = 0
for (const f of readdirSync(root + "icons/draw").filter((f) => f.endsWith(".icons.ts")).sort()) {
  const mod = (await import(pathToFileURL(root + "icons/draw/" + f).href)) as { icons: Icon[] }
  for (const icon of mod.icons) {
    writeFileSync(out + icon.id + ".svg", render(icon))
    meta[icon.id] = { name: icon.name, category: icon.category, sub: icon.sub, tags: icon.tags }
    count++
    for (const [b, v] of Object.entries(icon.badges ?? {}) as [Badge, { name: string; tags?: string[] }][]) {
      const id = `${icon.id}-${b}`
      writeFileSync(out + id + ".svg", render(icon, b))
      meta[id] = { name: v.name, category: icon.category, sub: icon.sub, tags: [...(icon.tags ?? []), ...(v.tags ?? [])] }
      count++
    }
  }
}
for (const m of Object.values(meta)) for (const k of Object.keys(m) as (keyof Meta)[]) if (m[k] === undefined) delete m[k]
writeFileSync(tagsFile, JSON.stringify(meta, Object.keys(meta).length ? undefined : undefined, 2) + "\n")
console.log(`draw-icons: ${count} icons written`)
