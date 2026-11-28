/* Export a scene as a PNG still or an MP4, from the built preview (npm run build first).
   node scripts/export.ts --scene support [--ground grid-green] [--painting flower-shop]
                          [--format square|portrait] [--video] [--fps 30] [--out file]
   Still = the last frame (t = 1). Video = every frame of the timeline plus a 1.5 s hold, H.264, yuv420p,
   which LinkedIn, Instagram and the website all accept. Needs Playwright's Chromium and ffmpeg. */
import { spawn } from "node:child_process"
import { existsSync, mkdirSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { parseArgs } from "node:util"
import { createRequire } from "node:module"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const { values: a } = parseArgs({
  options: {
    scene: { type: "string", default: "support" },
    ground: { type: "string" },
    painting: { type: "string" },
    format: { type: "string", default: "square" },
    video: { type: "boolean", default: false },
    fps: { type: "string", default: "30" },
    out: { type: "string" },
  },
})

const SECONDS: Record<string, number> = { support: 6, ctwa: 7, instagram: 6, webchat: 6, inbox: 6 }
const seconds = SECONDS[a.scene!]
if (!seconds) throw new Error(`Unknown scene "${a.scene}". Pick one of ${Object.keys(SECONDS).join(", ")}.`)
const page = resolve(root, "preview/index.html")
if (!existsSync(page)) throw new Error("No preview build. Run npm run build first.")

const q = new URLSearchParams({ render: a.scene!, format: a.format! })
if (a.ground) q.set("ground", a.ground)
if (a.painting) q.set("painting", a.painting)
const name = [a.scene, a.ground, a.format === "portrait" ? "portrait" : ""].filter(Boolean).join("-")
const out = resolve(a.out ?? `exports/${name}.${a.video ? "mp4" : "png"}`)
mkdirSync(dirname(out), { recursive: true })

// Playwright is not a dependency of the kit: use the one on this machine (npm i -g playwright && npx playwright install chromium).
let chromium: typeof import("playwright").chromium
try {
  chromium = createRequire(import.meta.url)("playwright").chromium
} catch {
  throw new Error("Playwright not found. Run: npm i -g playwright && npx playwright install chromium")
}
const browser = await chromium.launch()
const tab = await browser.newPage({ viewport: { width: 1920, height: 2400 }, deviceScaleFactor: 1 })
await tab.goto(`${pathToFileURL(page).href}?${q}`)
await tab.waitForFunction(() => typeof window.__setT === "function")
await tab.evaluate(() => document.fonts.ready)
const el = tab.locator("#render")
const setT = (t: number) => tab.evaluate((t) => window.__setT!(t), t)

if (!a.video) {
  await setT(1)
  await el.screenshot({ path: out })
} else {
  const fps = Number(a.fps)
  const frames = Math.round(seconds * fps)
  const hold = Math.round(1.5 * fps)
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-i", "-",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart",
    "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2", out], { stdio: ["pipe", "inherit", "inherit"] })
  const done = new Promise<void>((ok, no) => ff.on("close", (c) => (c === 0 ? ok() : no(new Error(`ffmpeg exited ${c}`)))))
  for (let i = 0; i <= frames + hold; i++) {
    await setT(Math.min(1, i / frames))
    const png = await el.screenshot({ type: "png" })
    if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once("drain", r))
  }
  ff.stdin.end()
  await done
}
await browser.close()
console.log(`wrote ${out}`)
