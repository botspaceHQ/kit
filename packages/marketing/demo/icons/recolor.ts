// Our icons are duotone: a light body layer and a dark accent layer. SVGs do not name the layers,
// so we find every colour the SVG uses, treat the lightest as the light layer and the rest as the
// dark layer. Works whatever hex values a given icon was exported with (Figma exports included).

const COLOR_ATTR = /(fill|stroke|stop-color)\s*([=:])\s*(["']?)(#[0-9a-fA-F]{3,8}|rgb\([^)]*\)|black|white)\3/g

function toRgb(c: string): [number, number, number] | null {
  const s = c.trim().toLowerCase()
  if (s === "black") return [0, 0, 0]
  if (s === "white") return [255, 255, 255]
  if (s.startsWith("rgb")) {
    const n = s.match(/[\d.]+/g)?.map(Number)
    return n && n.length >= 3 ? [n[0], n[1], n[2]] : null
  }
  let h = s.slice(1)
  if (h.length === 3 || h.length === 4) h = [...h.slice(0, 3)].map((x) => x + x).join("")
  if (h.length < 6) return null
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number]
}

function luminance([r, g, b]: [number, number, number]) {
  const f = (v: number) => {
    const x = v / 255
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}

/** The distinct colours an SVG uses, lightest first. */
export function paletteOf(svg: string): string[] {
  svg = svg.replace(/<mask[\s\S]*?<\/mask>/g, "")
  const seen = new Map<string, number>()
  for (const m of svg.matchAll(COLOR_ATTR)) {
    const rgb = toRgb(m[4])
    if (rgb) seen.set(m[4].toLowerCase(), luminance(rgb))
  }
  return [...seen.entries()].sort((a, b) => b[1] - a[1]).map(([c]) => c)
}

/**
 * Recolour a duotone SVG. The lightest colour becomes `light`, every other colour `dark`.
 * Shapes with no fill (SVG default black) get `dark` through the root fill.
 * A single-colour icon is all `dark`.
 */
export function recolor(svg: string, light: string, dark: string): string {
  // Badge masks use black and white to cut, not to paint: keep them out of the recolour.
  const masks: string[] = []
  svg = svg.replace(/<mask[\s\S]*?<\/mask>/g, (m) => `<!--mask${masks.push(m) - 1}-->`)
  const pal = paletteOf(svg)
  const lightest = pal.length > 1 ? pal[0] : null
  let out = svg.replace(COLOR_ATTR, (_all, prop, sep, q, col) => {
    const to = lightest && col.toLowerCase() === lightest ? light : dark
    return `${prop}${sep}${q}${to}${q}`
  })
  if (!/<svg[^>]*\sfill=/.test(out)) out = out.replace(/<svg\b/, `<svg fill="${dark}"`)
  return out.replace(/<!--mask(\d+)-->/g, (_m, i) => masks[+i])
}
