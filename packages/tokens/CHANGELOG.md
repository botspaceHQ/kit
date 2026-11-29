# Changelog

## 0.1.1

### Patch Changes

- [#8](https://github.com/botspaceHQ/kit/pull/8) [`c06c143`](https://github.com/botspaceHQ/kit/commit/c06c143d18b6829ff3a016b5312392fa2fd4d844) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Fixes from building bot.space. Channel skin links and subtitles now pass WCAG AA on the surface they sit on (WhatsApp link #117DAC, Instagram link #0160A0 and subtitle #61676D, Instagram dark link #33ACFD), and the check tests every skin. The InboxComposer placeholder uses slate-600. `Counter` renders `to` on the server and when it is already on screen at load, so crawlers read the real number; only a counter below the fold counts up. `Tile` and the scenes take `paintingSrc` as a URL or an image import object ({ src }), and a painting name with no file no longer renders `url("flower-shop")`.

## 0.1.0 (28 Nov 2026)

The first release.

- `@botspace/tokens/theme.css`: a Tailwind v4 theme with ink, sky, the slate neutral ramp, six accents with containers, status colours, chat colours, the display and sans font stacks, the fluid marketing type scale, radius, the grid cell and easing.
- `@botspace/tokens`: the same values as a typed JS module, for creatives (Remotion, OG images).
- Accent field colours (`--color-*-field`), the surface ramp and the dark ground.
- JS exports for creatives: `skins`, `surface`, `frame`, `corner`, `paintings`. The grid cell is 50 px.
- `src/product.ts`: the dashboard kit's colour tokens, light and dark. The build writes `packages/product/src/styles/botspace-tokens.css` from it and fails if brand and product disagree on a shared value (primary, status, sidebar).
- `@botspace/tokens/tokens.json`: every value as W3C design tokens (DTCG 2025.10), for Figma (Tokens Studio) and other tools.
