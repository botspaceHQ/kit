import { useState, type ReactNode } from "react"
import { cx } from "../src/index.ts"

/*
 * The kit.bot.space shell: one top bar with the Brand, Product and Marketing tabs, a section
 * sidebar and a page header row. packages/product/src/docs/shell.tsx draws the same shell for the
 * Product tab, so keep the two in step. Colours come from the product tokens
 * (botspace-tokens.css, imported in demo.css), the same variables the Product tab uses.
 */

export type KitTab = "brand" | "product" | "marketing"
export type NavItem = { id: string; label: string }
export type NavGroup = { label: string; items: NavItem[] }

// Dev serves this app alone at /, so every tab stays inside it there.
const DEV = import.meta.env.DEV
export const TABS: { id: KitTab; label: string; href: string }[] = [
  { id: "brand", label: "Brand", href: DEV ? "#guidelines" : "/brand/" },
  { id: "product", label: "Product", href: "/" },
  { id: "marketing", label: "Marketing", href: DEV ? "#components" : "/marketing/" },
]

function TopBar({ tab, version, onMenu }: { tab: KitTab; version: string; onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-50 flex h-14 shrink-0 items-center gap-4 border-b border-(--border) bg-(--background) px-4 text-(--foreground)">
      <a href={TABS[0].href} className="hidden shrink-0 items-center gap-1.5 text-[15px] font-semibold sm:flex">
        BotSpace <span className="font-normal text-(--muted-foreground)">Kit</span>
      </a>
      <nav className="flex h-full items-stretch gap-1 sm:ml-4" aria-label="Kit sections">
        {TABS.map((t) => (
          <a
            key={t.id}
            href={t.href}
            aria-current={t.id === tab ? "page" : undefined}
            className={cx(
              "relative flex items-center px-3 text-sm font-medium transition-colors",
              t.id === tab
                ? "text-(--foreground) after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-(--primary)"
                : "text-(--muted-foreground) hover:text-(--foreground)"
            )}
          >
            {t.label}
          </a>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <span className="hidden rounded-md border border-(--border) px-1.5 py-0.5 text-xs font-medium sm:inline">v{version}</span>
        <button
          type="button"
          onClick={onMenu}
          aria-label="Open the page list"
          className="grid size-8 place-items-center rounded-md hover:bg-(--muted) lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  )
}

function NavList({ groups, page, query, onPick }: { groups: NavGroup[]; page: string; query: string; onPick: () => void }) {
  const q = query.trim().toLowerCase()
  return (
    <>
      {groups.map((g) => {
        const items = g.items.filter((i) => !q || i.label.toLowerCase().includes(q))
        if (items.length === 0) return null
        return (
          <div key={g.label} className="flex flex-col gap-0.5 border-b border-(--border) p-2 last:border-b-0">
            <div className="flex h-8 items-center px-2 text-xs font-medium text-(--muted-foreground)">{g.label}</div>
            {items.map((i) => (
              <a
                key={i.id}
                href={`#${i.id}`}
                onClick={onPick}
                aria-current={i.id === page ? "page" : undefined}
                className={cx(
                  "flex h-8 items-center rounded-md px-2 text-sm text-(--foreground)/85 transition-colors hover:bg-(--muted) hover:text-(--foreground)",
                  i.id === page && "bg-(--accent) font-medium text-(--foreground) hover:bg-(--accent)"
                )}
              >
                {i.label}
              </a>
            ))}
          </div>
        )
      })}
    </>
  )
}

function NavSearch({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="border-b border-(--border) p-2">
      <div className="relative">
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-(--muted-foreground)"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Find a page"
          aria-label="Find a page"
          className="h-8 w-full rounded-md border border-(--input) bg-transparent pr-2 pl-8 text-sm outline-none placeholder:text-(--muted-foreground) focus-visible:ring-2 focus-visible:ring-(--ring)"
        />
      </div>
    </div>
  )
}

function SideHeader({ title, version }: { title: string; version: string }) {
  return (
    <div className="flex h-14 shrink-0 items-center gap-2 border-b border-(--border) px-4">
      <h2 className="text-base font-semibold">{title}</h2>
      <span className="ml-auto rounded-md bg-(--secondary) px-1.5 py-0.5 font-mono text-xs">{version}</span>
    </div>
  )
}

export function KitShell({
  tab,
  version,
  groups,
  page,
  title,
  children,
}: {
  tab: KitTab
  version: string
  groups: NavGroup[]
  page: string
  title: string
  children: ReactNode
}) {
  const [query, setQuery] = useState("")
  const [menu, setMenu] = useState(false)
  const section = TABS.find((t) => t.id === tab)!.label
  const sectionOf = groups.find((g) => g.items.some((i) => i.id === page))?.label
  return (
    <div className="min-h-screen bg-(--background) text-(--foreground)">
      <TopBar tab={tab} version={version} onMenu={() => setMenu(true)} />
      <div className="flex">
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 flex-col border-r border-(--border) bg-(--sidebar) lg:flex">
          <SideHeader title={section} version={version} />
          <NavSearch value={query} onChange={setQuery} />
          <nav className="min-h-0 flex-1 overflow-y-auto" aria-label={`${section} pages`}>
            <NavList groups={groups} page={page} query={query} onPick={() => {}} />
          </nav>
        </aside>
        <div className="min-w-0 flex-1">
          <header className="sticky top-14 z-40 flex h-14 items-center gap-2 border-b border-(--border) bg-(--background) px-4">
            <h1 className="truncate text-base font-semibold">{title}</h1>
            {sectionOf && <span className="ml-auto hidden text-[13px] text-(--muted-foreground) sm:inline">{sectionOf}</span>}
          </header>
          <main>{children}</main>
        </div>
      </div>
      {menu && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label={`${section} pages`}>
          <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close the page list" onClick={() => setMenu(false)} />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-(--sidebar) shadow-xl">
            <SideHeader title={section} version={version} />
            <NavSearch value={query} onChange={setQuery} />
            <nav className="min-h-0 flex-1 overflow-y-auto">
              <NavList groups={groups} page={page} query={query} onPick={() => setMenu(false)} />
            </nav>
          </div>
        </div>
      )}
    </div>
  )
}
