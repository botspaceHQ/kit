# BotSpace kits

One repo, three npm packages. They share one set of brand tokens, so the dashboard, bot.space and our creatives (social posts, ads, OG images, videos) look like one brand.

| Package | Folder | What | Used by |
| --- | --- | --- | --- |
| `@botspace/tokens` | `packages/tokens` | Brand tokens: ink, sky, slate, six accents, status, fonts, type scale, radius, grid, motion. A Tailwind v4 theme (`theme.css`) and the same values as a JS object. | The site, the marketing kit, creatives, and the product kit (its colour file is generated from here). Also `tokens.json` in W3C DTCG format for Figma. |
| `@botspace/kit` | `packages/product` | The dashboard kit: shadcn/ui (Base UI) primitives, the BotSpace theme, kit blocks, the reference site at kit.bot.space and the shadcn registry. | The BotSpace dashboard. |
| `@botspace/marketing` | `packages/marketing` | The marketing kit: hero with grid floor, accent tiles, media frames, marquees, reviews, pricing, and animated product demos, the brand imagery system (tiles, channel skins, scenes, logo, paintings), the writing guidelines and `DESIGN.md` for AI tools. The preview is kit.bot.space/brand. | bot.space (Next.js) and creatives (Remotion, OG images). |

## Commands

```bash
npm install            # one install for all three (npm workspaces)
npm run build          # tokens, then product, then marketing
npm run dev:product    # the kit.bot.space reference site
npm run dev:marketing  # the marketing kit preview page
```

Each package's README covers its own use, change and release steps.

## Brand rules the kits enforce

- Colours are Material 3, generated from one seed (`#1A1B1C`, Tonal Spot) in `packages/tokens/src/seed.ts`. Ink `#0F1417` (the dark scheme's surface) is the primary colour. Sky `#C5E7FF` is for grid lines and the hero highlight only.
- The six accents (blue, yellow, magenta, green, purple, rose) are grounds for sections, tiles and images. They are never mapped to agent roles or features.
- Status colours are for status only.
- The grid appears in the hero and behind images only. Text in cards and text sections sits on flat colour.
- Fonts: Styrene for display, Inter for everything else. The dashboard is Inter only. No mono face.
- There is one AI agent, and it has no name.
- Every animation shows the product or an outcome, and prefers-reduced-motion shows the final frame.

## Change something

1. Edit the source: a value in `packages/tokens/src/tokens.ts` (or `product.ts` for the dashboard), a part in `packages/marketing/src`, a rule in `packages/marketing/docs`.
2. `npm run build`. Generated files (the product colour CSS, `DESIGN.md`, `tokens.json`) update. Commit them; CI fails if they are stale.
3. `npx changeset` to describe the change. Open a PR. CI builds, tests contrast and brand rules, and posts a visual diff of every brand page and scene.
4. Merge. kit.bot.space updates at once. Merging the "Version packages" PR publishes to npm, and the website picks it up through Renovate. See [docs/consumers.md](docs/consumers.md).

## Release

Automatic, with Changesets. See `.github/workflows/release.yml` and `.changeset/README.md`. No hand-made tags.
