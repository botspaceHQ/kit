# BotSpace kits

One repo, three npm packages. They share one set of brand tokens, so the dashboard, bot.space and our creatives (social posts, ads, OG images, videos) look like one brand.

| Package | Folder | What | Used by |
| --- | --- | --- | --- |
| `@botspace/tokens` | `packages/tokens` | Brand tokens: ink, sky, slate, six accents, status, fonts, type scale, radius, grid, motion. A Tailwind v4 theme (`theme.css`) and the same values as a JS object. | The site, the marketing kit, creatives. The product kit later. |
| `@botspace/kit` | `packages/product` | The dashboard kit: shadcn/ui (Base UI) primitives, the BotSpace theme, kit blocks, the reference site at kit.bot.space and the shadcn registry. | The BotSpace dashboard. |
| `@botspace/marketing` | `packages/marketing` | The marketing kit: hero with grid floor, accent tiles, media frames, marquees, reviews, pricing, and animated product demos (chat, steps, counters). | bot.space (Next.js) and creatives (Remotion, OG images). |

## Commands

```bash
npm install            # one install for all three (npm workspaces)
npm run build          # tokens, then product, then marketing
npm run dev:product    # the kit.bot.space reference site
npm run dev:marketing  # the marketing kit preview page
```

Each package's README covers its own use, change and release steps.

## Brand rules the kits enforce

- Ink `#1A1B1C` is the primary colour. Sky `#C5E7FF` is for grid lines and the hero highlight only.
- The six accents (blue, yellow, magenta, green, purple, rose) are grounds for sections, tiles and images. They are never mapped to agent roles or features.
- Status colours are for status only.
- The grid appears in the hero and behind images only. Text in cards and text sections sits on flat colour.
- Fonts: Styrene for display, Inter for everything else. The dashboard is Inter only. No mono face.
- There is one AI agent, and it has no name.
- Every animation shows the product or an outcome, and prefers-reduced-motion shows the final frame.

## Release

Push a tag. Its prefix picks the package: `v0.1.2` for `@botspace/kit`, `tokens-v0.1.0`, `marketing-v0.1.0`. The tag's version must match that package's `package.json`. See `.github/workflows/release.yml`.
