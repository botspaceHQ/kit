// Builds the Icons page data: node scripts/icons.ts
// Reads icons/svg/*.svg (the team's icons; icons/samples/ stands in while that is empty), adds
// categories and tags (demo/icons/taxonomy.ts, icons/tags.json overrides) and writes
// demo/icons/data.gen.json, which the Icons page imports. The file is generated, never committed.
//
// kit.bot.space is public, so the page is behind a passcode. With ICONS_PASSCODE set, the catalogue
// is encrypted (AES-GCM, key from PBKDF2-SHA256) and the build holds only ciphertext: without the
// passcode nobody can read the icons from the page source. In CI without the secret the icons are
// left out entirely. Locally without it they are shown openly, for development.
// Note: the SVG sources in icons/ are in this public repo, so the passcode gates the site only.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { webcrypto as crypto } from "node:crypto"
import { fileURLToPath } from "node:url"
import { classify, type Override } from "../demo/icons/catalog.ts"

export const ITERATIONS = 250_000
const root = fileURLToPath(new URL("../", import.meta.url))
const own = root + "icons/svg/"
const dir = existsSync(own) && readdirSync(own).some((f) => f.endsWith(".svg")) ? own : root + "icons/samples/"
const overrides: Record<string, Override> = existsSync(root + "icons/tags.json") ? JSON.parse(readFileSync(root + "icons/tags.json", "utf8")) : {}

const icons = readdirSync(dir)
  .filter((f) => f.endsWith(".svg"))
  .sort()
  .map((f) => {
    const id = f.slice(0, -4)
    const svg = readFileSync(dir + f, "utf8").trim()
    if (!/viewBox=/.test(svg)) throw new Error(`icons: ${f} has no viewBox`)
    return classify(id, svg, overrides[id])
  })
const samples = dir !== own

const b64 = (b: ArrayBuffer | Uint8Array) => Buffer.from(b instanceof Uint8Array ? b : new Uint8Array(b)).toString("base64")

async function encrypt(text: string, passcode: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(passcode), "PBKDF2", false, ["deriveKey"])
  const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: ITERATIONS, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"])
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(text))
  return { salt: b64(salt), iv: b64(iv), iterations: ITERATIONS, data: b64(data) }
}

const passcode = process.env.ICONS_PASSCODE
const payload = JSON.stringify({ samples, icons })
let out: object
if (passcode) out = { state: "locked", ...(await encrypt(payload, passcode)) }
else if (process.env.CI) out = { state: "unconfigured" }
else out = { state: "open", samples, icons }

writeFileSync(root + "demo/icons/data.gen.json", JSON.stringify(out))
console.log(`icons: ${icons.length} ${samples ? "samples" : "icons"}, ${"state" in out ? (out as { state: string }).state : ""}`)
