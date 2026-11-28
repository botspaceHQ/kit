// Builds @botspace/marketing into dist/: tsc compiles each file on its own, so a "use client"
// line stays only on the animated parts and everything else is server-component safe.
// Then styles.css is copied as source CSS: the app's Tailwind compiles it.
// Run: node scripts/build.ts
import { execSync } from "node:child_process"
import { copyFileSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("../", import.meta.url))
rmSync(root + "dist", { recursive: true, force: true })
execSync("npx tsc -p tsconfig.json", { cwd: root, stdio: "inherit" })
const version = JSON.parse(readFileSync(root + "package.json", "utf8")).version
copyFileSync(root + "src/styles.css", root + "dist/styles.css")
const css = readFileSync(root + "dist/styles.css", "utf8")
writeFileSync(root + "dist/styles.css", `/* @botspace/marketing ${version} */\n` + css)
console.log("marketing: wrote dist/")
