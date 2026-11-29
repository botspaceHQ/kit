import { useEffect, useState, type ComponentType } from "react"
import pkg from "../package.json"
import { ComponentsPage } from "./components-page.tsx"
import { GuidelinesPage, ImageryPage, MotionPage, ProductPage, SkinsPage, StudioPage, TilesPage } from "./brand-pages.tsx"
import { RenderView } from "./render.tsx"
import { LogoPage, WritingPage } from "./guideline-pages.tsx"
import { IconsPage } from "./icons-page.tsx"
import { KitShell, type KitTab, type NavGroup } from "./shell.tsx"

// This app serves two tabs of kit.bot.space: Brand (/brand/) and Marketing (/marketing/). Page ids
// are unique across both, so old links such as /brand/#components still open the right page.
const PAGES: Record<string, { label: string; Page: ComponentType; tab: Exclude<KitTab, "product">; group: string }> = {
  guidelines: { label: "Guidelines", Page: GuidelinesPage, tab: "brand", group: "Foundations" },
  logo: { label: "Logo", Page: LogoPage, tab: "brand", group: "Foundations" },
  writing: { label: "Writing", Page: WritingPage, tab: "brand", group: "Foundations" },
  imagery: { label: "Imagery", Page: ImageryPage, tab: "brand", group: "Visual" },
  motion: { label: "Motion", Page: MotionPage, tab: "brand", group: "Visual" },
  components: { label: "Components", Page: ComponentsPage, tab: "marketing", group: "Build" },
  tiles: { label: "Tiles", Page: TilesPage, tab: "marketing", group: "Build" },
  product: { label: "Product shots", Page: ProductPage, tab: "marketing", group: "Build" },
  skins: { label: "Channel skins", Page: SkinsPage, tab: "marketing", group: "Build" },
  icons: { label: "Icons", Page: IconsPage, tab: "marketing", group: "Build" },
  studio: { label: "Studio", Page: StudioPage, tab: "marketing", group: "Make" },
}

const groupsFor = (tab: KitTab): NavGroup[] => {
  const groups: NavGroup[] = []
  for (const [id, p] of Object.entries(PAGES)) {
    if (p.tab !== tab) continue
    let g = groups.find((x) => x.label === p.group)
    if (!g) groups.push((g = { label: p.group, items: [] }))
    g.items.push({ id, label: p.label })
  }
  return groups
}

const current = (): string => {
  const h = location.hash.slice(1).split("?")[0]
  if (h in PAGES) return h
  return location.pathname.startsWith("/marketing") ? "components" : "guidelines"
}

export function App() {
  const [page, setPage] = useState(current)
  useEffect(() => {
    const on = () => {
      setPage(current())
      window.scrollTo(0, 0)
    }
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  const { Page, label, tab } = PAGES[page]
  useEffect(() => {
    document.title = `${label} · ${tab === "brand" ? "Brand" : "Marketing"} · BotSpace Kit`
  }, [label, tab])
  if (new URLSearchParams(location.search).has("render")) return <RenderView />
  return (
    <KitShell tab={tab} version={pkg.version} groups={groupsFor(tab)} page={page} title={label}>
      <Page />
    </KitShell>
  )
}
