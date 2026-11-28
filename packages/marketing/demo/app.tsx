import { useEffect, useState } from "react"
import { cx } from "../src/index.ts"
import { ComponentsPage } from "./components-page.tsx"
import { GuidelinesPage, ImageryPage, MotionPage, ProductPage, SkinsPage, StudioPage, TilesPage } from "./brand-pages.tsx"
import { RenderView } from "./render.tsx"
import { LogoPage, WritingPage } from "./guideline-pages.tsx"

const PAGES = {
  guidelines: { label: "Guidelines", Page: GuidelinesPage },
  logo: { label: "Logo", Page: LogoPage },
  writing: { label: "Writing", Page: WritingPage },
  tiles: { label: "Tiles", Page: TilesPage },
  skins: { label: "Channel skins", Page: SkinsPage },
  product: { label: "Product", Page: ProductPage },
  motion: { label: "Motion", Page: MotionPage },
  imagery: { label: "Imagery", Page: ImageryPage },
  components: { label: "Components", Page: ComponentsPage },
  studio: { label: "Studio", Page: StudioPage },
} as const
type PageId = keyof typeof PAGES

const current = (): PageId => {
  const h = location.hash.slice(1).split("?")[0] as PageId
  return h in PAGES ? h : "guidelines"
}

export function App() {
  const [page, setPage] = useState<PageId>(current)
  useEffect(() => {
    const on = () => {
      setPage(current())
      window.scrollTo(0, 0)
    }
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  if (new URLSearchParams(location.search).has("render")) return <RenderView />
  const { Page } = PAGES[page]
  return (
    <>
      <header className="sticky top-0 z-50 bg-ink text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 md:px-6">
          <a href="#guidelines" className="flex shrink-0 items-center gap-2 py-4 text-[15px] font-semibold">
            BotSpace <span className="font-normal text-white/60">Brand</span>
          </a>
          <nav className="-mx-1 flex min-w-0 flex-1 gap-1 overflow-x-auto py-2">
            {(Object.keys(PAGES) as PageId[]).map((p) => (
              <a
                key={p}
                href={`#${p}`}
                className={cx("shrink-0 rounded-pill px-3 py-1.5 text-sm whitespace-nowrap", p === page ? "bg-white text-ink" : "text-white/75 hover:text-white")}
              >
                {PAGES[p].label}
              </a>
            ))}
          </nav>
          <a href="/" className="hidden shrink-0 text-sm text-white/75 hover:text-white md:block">
            Product kit
          </a>
        </div>
      </header>
      <main>
        <Page />
      </main>
    </>
  )
}
