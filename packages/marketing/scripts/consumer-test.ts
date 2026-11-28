// Proves the packages work for an app: packs @botspace/tokens and @botspace/marketing, copies
// test/consumer (a clean Vite app with the three CSS lines from the README) to a temp folder,
// installs both tarballs, type-checks and builds it, then checks that Tailwind compiled the
// kit's classes (via @source) and the brand tokens (via theme.css).
// Run after both packages are built: node scripts/consumer-test.ts [--keep]
import { execSync } from "node:child_process"
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("../", import.meta.url))
const dir = mkdtempSync(join(tmpdir(), "marketing-consumer-"))
const run = (cmd: string, cwd: string) => execSync(cmd, { cwd, stdio: "inherit" })
const pack = (pkg: string) =>
  execSync(`npm pack --silent --pack-destination "${dir}"`, { cwd: root + pkg, encoding: "utf8" }).trim().split("\n").pop()!

cpSync(root + "test/consumer", dir, { recursive: true })
const tokens = pack("../tokens")
const marketing = pack(".")
run(`npm install --no-audit --no-fund --loglevel=error "./${tokens}" "./${marketing}"`, dir)
run("npm run build", dir)

const assets = join(dir, "dist/assets")
const css = readdirSync(assets).filter((f) => f.endsWith(".css")).map((f) => readFileSync(join(assets, f), "utf8")).join("")
// bg-grid and rounded-tile come only from the kit's dist files; --color-ink from theme.css;
// bs-cycle from styles.css.
const expected = [".bg-grid", ".rounded-tile", "--color-ink:", "--color-rose-container:", "@keyframes bs-cycle", ".font-display"]
const missing = expected.filter((c) => !css.includes(c))
if (missing.length) throw new Error(`Missing from the app CSS (check @source and the imports): ${missing.join(", ")}`)

console.log(`Consumer test passed: ${tokens} and ${marketing} install, type-check and build in ${dir}`)
if (!process.argv.includes("--keep")) rmSync(dir, { recursive: true, force: true })
