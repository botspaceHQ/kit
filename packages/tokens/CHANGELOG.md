# Changelog

## 0.1.0 (28 Nov 2026)

The first release.

- `@botspace/tokens/theme.css`: a Tailwind v4 theme with ink, sky, the slate neutral ramp, six accents with containers, status colours, chat colours, the display and sans font stacks, the fluid marketing type scale, radius, the grid cell and easing.
- `@botspace/tokens`: the same values as a typed JS module, for creatives (Remotion, OG images).
- Accent field colours (`--color-*-field`), the surface ramp and the dark ground.
- JS exports for creatives: `skins`, `surface`, `frame`, `corner`, `paintings`. The grid cell is 50 px.
- `src/product.ts`: the dashboard kit's colour tokens, light and dark. The build writes `packages/product/src/styles/botspace-tokens.css` from it and fails if brand and product disagree on a shared value (primary, status, sidebar).
- `@botspace/tokens/tokens.json`: every value as W3C design tokens (DTCG 2025.10), for Figma (Tokens Studio) and other tools.

