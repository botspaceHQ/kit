// Turns icon file names into catalogue entries: a display name, one category and subcategory, and
// search tags. Shared by scripts/icons.ts (build) and the tests.
import { rules, synonyms } from "./taxonomy.ts"

export type IconEntry = { id: string; name: string; category: string; sub: string; tags: string[]; svg: string }
export type Override = { name?: string; category?: string; sub?: string; tags?: string[] }

export const words = (id: string) => id.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)

export function classify(id: string, svg: string, o: Override = {}): IconEntry {
  const w = words(id)
  const set = new Set(w)
  const matched = rules.filter((r) => r.words.some((x) => set.has(x)))
  const first = matched[0]
  const tags = new Set<string>(w)
  for (const r of matched) {
    tags.add(r.category.toLowerCase())
    tags.add(r.sub.toLowerCase())
    for (const t of r.tags ?? []) tags.add(t)
  }
  for (const x of w) for (const s of synonyms[x] ?? []) tags.add(s)
  for (const t of o.tags ?? []) tags.add(t.toLowerCase())
  const name = o.name ?? w.map((x, i) => (i === 0 ? x[0].toUpperCase() + x.slice(1) : x)).join(" ")
  return {
    id,
    name,
    category: o.category ?? first?.category ?? "Other",
    sub: o.sub ?? first?.sub ?? "Uncategorised",
    tags: [...tags].sort(),
    svg,
  }
}

/** True when every word of the query appears in the name, a tag, the category or the subcategory. */
export function matches(icon: IconEntry, query: string) {
  const q = words(query)
  if (q.length === 0) return true
  const hay = [icon.name, icon.category, icon.sub, ...icon.tags].join(" ").toLowerCase()
  return q.every((x) => hay.includes(x))
}
