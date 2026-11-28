// Checks the built package: client parts keep "use client", static parts do not, and no file
// builds class names at runtime (Tailwind could not see them through @source).
// Run after build:lib: node scripts/check.ts
import { readdirSync, readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("../", import.meta.url))
const CLIENT = new Set(["chat-demo.js", "step-list.js", "counter.js", "reveal.js", "timeline.js"])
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
if (errors.length) {
  console.error(errors.join("\n"))
  process.exit(1)
}
console.log("marketing: package check passed")
