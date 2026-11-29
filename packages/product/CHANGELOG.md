# Changelog

All changes to `@botspace/kit` are in this file. The kit follows [semantic versions](https://semver.org):

- **Patch**: a fix with no visible change.
- **Minor**: a new part, a new prop or a new token.
- **Major**: a token renamed or removed, a prop removed, or a visible change to an existing part.

While the kit is at 0.x, apps pin an exact version.

## 0.1.4

### Patch Changes

- [#9](https://github.com/botspaceHQ/kit/pull/9) [`cbc695c`](https://github.com/botspaceHQ/kit/commit/cbc695ccea62d417398d956ba3b8c221f369b099) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Write "AI Agent" (capital A on Agent) and "Ecommerce" (capital E, no hyphen) everywhere: guidelines, UI copy, examples and docs.

## 0.1.3

### Patch Changes

- [#12](https://github.com/botspaceHQ/kit/pull/12) [`be0fee3`](https://github.com/botspaceHQ/kit/commit/be0fee3af454446befb60040c556ecb62ad51c03) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Colours are now Material 3, generated at build time from one source colour (#1A1B1C, Tonal Spot, standard contrast) with Google's material-color-utilities. Every M3 role is a token under its M3 name (bg-surface-container-high, text-on-surface, border-outline-variant), `.scheme-dark` switches them to the dark scheme, and the JS module exports `m3Light`, `m3Dark`, `palettes` and `accentPalettes`. Ink moves from #1A1B1C to #0F1417 (the dark scheme's surface), including the dashboard's primary and the ink logos. Accents and status colours are unchanged; Blue, Green and Info are harmonized toward the source as on colors.bot.space.

## 0.1.2

### Patch Changes

- [#2](https://github.com/botspaceHQ/kit/pull/2) [`cbfda82`](https://github.com/botspaceHQ/kit/commit/cbfda829c91788675b6e0fe792029336bb91278f) Thanks [@onemoremayur](https://github.com/onemoremayur)! - The colour tokens file is now generated from @botspace/tokens, and the reference site links to the brand section at kit.bot.space/brand.

## 0.1.1 (21 Oct 2026)

No change to components or styles.

- Releases publish with npm trusted publishing (OIDC). The release workflow uses no npm token.
- README: kit.bot.space is live.

## 0.1.0 (21 Oct 2026)

The first release.

### Package

- One npm package, `@botspace/kit`. It exports the stock shadcn primitives (base-nova style on Base UI), the kit blocks, `ThemeProvider` and `cn`.
- `@botspace/kit/styles.css` holds the shadcn base, the BotSpace colour tokens (light and dark), the theme map, the layout sizes and the four shape rules.
- Types ship with the package.

### Primitives

Alert, Avatar, Badge, Button, Card, Checkbox, DropdownMenu, Input, Kbd, Popover, Progress, ScrollArea, Select, Separator, Sheet, Switch, Table, Tabs, Textarea, Toggle, ToggleGroup, Tooltip.

### Kit blocks

- Frame: AppFrame, AppRail, SubNav, Page, PaneHeader, Container, Panel, ViewTabs.
- Inbox panes: PaneSection, DetailRow, ListRow, PaneEmpty, MessageBubble, ThreadDivider.
- DataTable (TanStack Table v8) and `selectColumn`.
- StatCards, StatusBadge, SegmentedControl, SettingsTiles.
- FormSection, FormField, FormStack.
- Charts: TimeChart, Legend, BarList, Heatmap, Ring, FlowChart.

### Site and registry

- The reference site at kit.bot.space: Foundations, 28 component pages, 4 live patterns.
- The public shadcn registry at kit.bot.space/r: 10 items for prototypes and small tools.
