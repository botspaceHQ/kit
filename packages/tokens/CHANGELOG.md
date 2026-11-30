# Changelog

## 0.3.0

### Minor Changes

- [#21](https://github.com/botspaceHQ/kit/pull/21) [`31fc2d4`](https://github.com/botspaceHQ/kit/commit/31fc2d40ef57162dbc906f1c566ef15fd9c8c11c) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Tokens: each accent gains `onField`, its dark-scheme On colour (e.g. On Blue), as `accents.<name>.onField`, `--color-on-<name>-field` and `color.accent.<name>.onField`. DuoIcon: every icon now uses one pair on every surface, the accent's `field` body with an `onField` detail (Mayur, 30 Nov 2026).

## 0.2.1

### Patch Changes

- [#9](https://github.com/botspaceHQ/kit/pull/9) [`cbc695c`](https://github.com/botspaceHQ/kit/commit/cbc695ccea62d417398d956ba3b8c221f369b099) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Write "AI Agent" (capital A on Agent) and "Ecommerce" (capital E, no hyphen) everywhere: guidelines, UI copy, examples and docs.

## 0.2.0

### Minor Changes

- [#12](https://github.com/botspaceHQ/kit/pull/12) [`be0fee3`](https://github.com/botspaceHQ/kit/commit/be0fee3af454446befb60040c556ecb62ad51c03) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Colours are now Material 3, generated at build time from one source colour (#1A1B1C, Tonal Spot, standard contrast) with Google's material-color-utilities. Every M3 role is a token under its M3 name (bg-surface-container-high, text-on-surface, border-outline-variant), `.scheme-dark` switches them to the dark scheme, and the JS module exports `m3Light`, `m3Dark`, `palettes` and `accentPalettes`. Ink moves from #1A1B1C to #0F1417 (the dark scheme's surface), including the dashboard's primary and the ink logos. Accents and status colours are unchanged; Blue, Green and Info are harmonized toward the source as on colors.bot.space.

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
