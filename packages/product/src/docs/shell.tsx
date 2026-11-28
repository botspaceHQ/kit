import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * The kit.bot.space top bar: Brand, Product and Marketing tabs. The Brand and Marketing tabs are
 * the marketing package's preview, which draws the same bar in packages/marketing/demo/shell.tsx.
 * Keep the two in step.
 */

const TABS = [
  { id: "brand", label: "Brand", href: "/brand/" },
  { id: "product", label: "Product", href: "/" },
  { id: "marketing", label: "Marketing", href: "/marketing/" },
] as const

export function KitTopBar({ actions }: { actions?: React.ReactNode }) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-4 border-b bg-background px-4 text-foreground">
      <a
        href="/brand/"
        className="hidden shrink-0 items-center gap-1.5 text-[15px] font-semibold sm:flex"
      >
        BotSpace <span className="font-normal text-muted-foreground">Kit</span>
      </a>
      <nav
        className="flex h-full items-stretch gap-1 sm:ml-4"
        aria-label="Kit sections"
      >
        {TABS.map((t) => (
          <a
            key={t.id}
            href={t.href}
            aria-current={t.id === "product" ? "page" : undefined}
            className={cn(
              "relative flex items-center px-3 text-sm font-medium transition-colors",
              t.id === "product"
                ? "text-foreground after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t.label}
          </a>
        ))}
      </nav>
      {actions && (
        <div className="ml-auto flex items-center gap-2">{actions}</div>
      )}
    </header>
  )
}
