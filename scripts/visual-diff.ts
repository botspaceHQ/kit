// Screenshots every brand page and scene in two marketing preview builds and reports what changed.
// CI runs it on PRs (base vs head) and uploads the report, so a kit change is seen before it ships
// to kit.bot.space and the website. It reports; it does not fail the build, because most visual
// changes are intended.
// node scripts/visual-diff.ts <base preview dir> <head preview dir> <out dir>
// Needs playwright, pixelmatch and pngjs (CI installs them; locally use any installed copy).
import { mkdirSync, writeFileSync, appendFileSync } from "node:fs"
import { createRequire } from "node:module"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"

const require = createRequire(import.meta.url)
const { chromium } = require("playwright")
const pixelmatch = require("pixelmatch").default ?? require("pixelmatch")
const { PNG } = require("pngjs")

const [baseDir, headDir, outDir] = process.argv.slice(2).map((p) => resolve(p))
const PAGES = ["guidelines", "logo", "writing", "tiles", "skins", "product", "motion", "imagery", "components"]
const SCENES = ["support", "ctwa", "instagram", "webchat", "inbox"]
const targets = [
  ...PAGES.map((p) => ({ name: `page-${p}`, path: `index.html#${p}`, full: true })),
  ...SCENES.map((s) => ({ name: `scene-${s}`, path: `index.html?render=${s}&t=1`, full: false })),
]
mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch()
const tab = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" })
async function shot(dir: string, t: (typeof targets)[number]) {
  await tab.goto("about:blank")
  await tab.goto(pathToFileURL(`${dir}/index.html`).href + t.path.slice("index.html".length))
  await tab.evaluate(() => document.fonts.ready)
  await tab.waitForTimeout(600)
  if (!t.full) return PNG.sync.read(await tab.locator("#render").screenshot())
  return PNG.sync.read(await tab.screenshot({ fullPage: true }))
}
const pad = (img: InstanceType<typeof PNG>, w: number, h: number) => {
  const out = new PNG({ width: w, height: h })
  out.data.fill(255)
  PNG.bitblt(img, out, 0, 0, Math.min(img.width, w), Math.min(img.height, h), 0, 0)
  return out
}

const rows: { name: string; changed: number; size: string }[] = []
for (const t of targets) {
  let a, b
  try {
    a = await shot(baseDir, t)
  } catch {
    a = new PNG({ width: 1, height: 1 }) // new page or scene in head
  }
  b = await shot(headDir, t)
  const w = Math.max(a.width, b.width)
  const h = Math.max(a.height, b.height)
  const [pa, pb] = [pad(a, w, h), pad(b, w, h)]
  const diff = new PNG({ width: w, height: h })
  const n = pixelmatch(pa.data, pb.data, diff.data, w, h, { threshold: 0.1 })
  const changed = (n / (w * h)) * 100
  rows.push({ name: t.name, changed, size: `${b.width}×${b.height}` })
  if (n > 0) {
    writeFileSync(`${outDir}/${t.name}-base.png`, PNG.sync.write(pa))
    writeFileSync(`${outDir}/${t.name}-head.png`, PNG.sync.write(pb))
    writeFileSync(`${outDir}/${t.name}-diff.png`, PNG.sync.write(diff))
  }
}
await browser.close()

const md = [
  "### Visual changes (marketing preview, base vs this PR)",
  "",
  "| View | Pixels changed | Size |",
  "| --- | --- | --- |",
  ...rows.map((r) => `| ${r.name} | ${r.changed === 0 ? "none" : r.changed.toFixed(2) + "%"} | ${r.size} |`),
  "",
  rows.some((r) => r.changed > 0) ? "Base, head and diff images are in the visual-diff artifact." : "No visual change.",
].join("\n")
writeFileSync(`${outDir}/summary.md`, md + "\n")
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, md + "\n")
console.log(md)
