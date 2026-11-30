# Changelog

## 0.4.0

### Minor Changes

- [#21](https://github.com/botspaceHQ/kit/pull/21) [`31fc2d4`](https://github.com/botspaceHQ/kit/commit/31fc2d40ef57162dbc906f1c566ef15fd9c8c11c) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Tokens: each accent gains `onField`, its dark-scheme On colour (e.g. On Blue), as `accents.<name>.onField`, `--color-on-<name>-field` and `color.accent.<name>.onField`. DuoIcon: every icon now uses one pair on every surface, the accent's `field` body with an `onField` detail (Mayur, 30 Nov 2026).

### Patch Changes

- Updated dependencies [[`31fc2d4`](https://github.com/botspaceHQ/kit/commit/31fc2d40ef57162dbc906f1c566ef15fd9c8c11c)]:
  - @botspace/tokens@0.3.0

## 0.3.2

### Patch Changes

- [#19](https://github.com/botspaceHQ/kit/pull/19) [`b4902a5`](https://github.com/botspaceHQ/kit/commit/b4902a58d89002684b8605109d4783a84606ffa4) Thanks [@onemoremayur](https://github.com/onemoremayur)! - `DuoIcon`: add the `video` channel icon (a camera in a circle, like `voice`), default accent blue.

## 0.3.1

### Patch Changes

- [#17](https://github.com/botspaceHQ/kit/pull/17) [`f6c81d6`](https://github.com/botspaceHQ/kit/commit/f6c81d61ee5c6bc70aa7efe2ebd38836fbf1d0d9) Thanks [@onemoremayur](https://github.com/onemoremayur)! - `DuoIcon` `mode="dark"`: brighter layers for dark grounds (body tone 60, detail tone 95) so every part of an icon reads on dark menus. The light mode is unchanged.

## 0.3.0

### Minor Changes

- [#10](https://github.com/botspaceHQ/kit/pull/10) [`6a25b4a`](https://github.com/botspaceHQ/kit/commit/6a25b4a5264c1be0a29940c6c64610c8f1bc3968) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Add `DuoIcon`: BotSpace's own solid duotone icons for products and channels (whatsapp, instagram, messenger, website, email, voice, ai-agent, copilot, insights, sales, support, social, operations, helpdesk, campaigns, integrations, partners, refer). Each icon has a default accent (override with `accent`: ink, blue, yellow, magenta, green, purple, rose) and takes a `mode`; the light layer takes the accent's container role and the dark layer its on-container role.

### Patch Changes

- [#9](https://github.com/botspaceHQ/kit/pull/9) [`cbc695c`](https://github.com/botspaceHQ/kit/commit/cbc695ccea62d417398d956ba3b8c221f369b099) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Write "AI Agent" (capital A on Agent) and "Ecommerce" (capital E, no hyphen) everywhere: guidelines, UI copy, examples and docs.

- [#9](https://github.com/botspaceHQ/kit/pull/9) [`3c8af28`](https://github.com/botspaceHQ/kit/commit/3c8af28557873d6b821a77afc0e225870921ebab) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Writing: add the Website copy chapter (section blueprint, buttons, proof and pricing rules, before and after examples). Name the channel "Website" with "live chat" for the widget, add the 14-day trial and the approved 75% average resolution rate, and fix lines that billed sales or said "pay per resolution".
- Updated dependencies [[`cbc695c`](https://github.com/botspaceHQ/kit/commit/cbc695ccea62d417398d956ba3b8c221f369b099)]:
  - @botspace/tokens@0.2.1

## 0.2.3

### Patch Changes

- [#14](https://github.com/botspaceHQ/kit/pull/14) [`7cee938`](https://github.com/botspaceHQ/kit/commit/7cee9387b949c51fa352c7331c4a816ef59c300c) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Glyphs: add the Meta brand mark (`brandGlyphs.meta`, Simple Icons, CC0) and a filled people icon (`productIcons.people`, Material Icons), for the homepage proof row ("Meta Business Partner", "2,000+ brands").

## 0.2.2

### Patch Changes

- [#12](https://github.com/botspaceHQ/kit/pull/12) [`be0fee3`](https://github.com/botspaceHQ/kit/commit/be0fee3af454446befb60040c556ecb62ad51c03) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Colours are now Material 3, generated at build time from one source colour (#1A1B1C, Tonal Spot, standard contrast) with Google's material-color-utilities. Every M3 role is a token under its M3 name (bg-surface-container-high, text-on-surface, border-outline-variant), `.scheme-dark` switches them to the dark scheme, and the JS module exports `m3Light`, `m3Dark`, `palettes` and `accentPalettes`. Ink moves from #1A1B1C to #0F1417 (the dark scheme's surface), including the dashboard's primary and the ink logos. Accents and status colours are unchanged; Blue, Green and Info are harmonized toward the source as on colors.bot.space.
- Updated dependencies [[`be0fee3`](https://github.com/botspaceHQ/kit/commit/be0fee3af454446befb60040c556ecb62ad51c03)]:
  - @botspace/tokens@0.2.0

## 0.2.1

### Patch Changes

- [#8](https://github.com/botspaceHQ/kit/pull/8) [`c06c143`](https://github.com/botspaceHQ/kit/commit/c06c143d18b6829ff3a016b5312392fa2fd4d844) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Fixes from building bot.space. Channel skin links and subtitles now pass WCAG AA on the surface they sit on (WhatsApp link #117DAC, Instagram link #0160A0 and subtitle #61676D, Instagram dark link #33ACFD), and the check tests every skin. The InboxComposer placeholder uses slate-600. `Counter` renders `to` on the server and when it is already on screen at load, so crawlers read the real number; only a counter below the fold counts up. `Tile` and the scenes take `paintingSrc` as a URL or an image import object ({ src }), and a painting name with no file no longer renders `url("flower-shop")`.
- Updated dependencies [[`c06c143`](https://github.com/botspaceHQ/kit/commit/c06c143d18b6829ff3a016b5312392fa2fd4d844)]:
  - @botspace/tokens@0.1.1

## 0.2.0

### Minor Changes

- [#6](https://github.com/botspaceHQ/kit/pull/6) [`a253bd1`](https://github.com/botspaceHQ/kit/commit/a253bd144bb98b8065a9072cf321f5010a751fc2) Thanks [@onemoremayur](https://github.com/onemoremayur)! - The grid from the Framer draft. `PerspectiveGrid` (and `GridFloor`, now an alias of it) is a canvas floor projected in screen space: no shimmer, no lost far lines, rows sweeping toward the viewer, a slow hue drift, paused off-screen and still under reduced motion. `FlatGrid` is the section grid: sky lines at 0.28 in 60/48/28 px cells, faded with a mask. `HUE_DURATION` (40 s) sets the tempo of every hue effect. `GridFloor` no longer takes `glow` or `drift`; use `still` to stop the motion. The retired agent name is gone from the docs, and the check now scans docs, demo and scripts too.

## 0.1.1

### Patch Changes

- [#3](https://github.com/botspaceHQ/kit/pull/3) [`317e396`](https://github.com/botspaceHQ/kit/commit/317e39680459ac88e390d3e0b1fe3816149e74c6) Thanks [@onemoremayur](https://github.com/onemoremayur)! - Text never sits on the grid, the hero included: `Hero` keeps its copy on flat ink and puts the perspective grid floor below it, behind product imagery only.

## 0.1.0 (28 Nov 2026)

The first release.

- Static parts: Section, Container, Eyebrow, Display, Lead, SectionHeader, Hero, Highlight, GridFloor, GridField, MediaFrame, Float, AccentTile, NumberTile, Marquee, LogoMarquee, ReviewCard, PricingCard, PricingGrid, Check, Button, CycleButton, StatusChip, StatChip, PhoneFrame, ChatBubble, TypingDots, Sparkle.
- Animated parts (client components on Motion for React): ChatDemo, StepList, Counter, Reveal. Each takes a controlled prop for Remotion.
- `@botspace/marketing/styles.css`: marquee, colour-cycle, grid drift, twinkle, float and typing animations, and the `bg-grid`, `grid-on-ink`, `grid-on-accent` and `font-tabular` utilities.
- Brand imagery folded in from brand.bot.space: `Tile` and `Frame` (dark, grid, field, surface and ghibli grounds; 50 px grid; seeded sparkles; soft frame; smoothed corners), channel skins (WhatsApp, Instagram light and dark, web chat, email), the simplified inbox, the `Timeline` with `Beat`, `Count` and `Typed`, and five ready scenes.
- The four Ghibli paintings as `@botspace/marketing/paintings/*`.
- `docs/fidelity.md`: the product-mockup fidelity rules.
- `scripts/export.ts`: PNG and MP4 export of any scene.
- The `smooth` utility (Figma corner smoothing) and the grid cell at 50 px.
- `Wordmark` and `Mark`, and the logo as SVG files (`@botspace/marketing/logo/*`).
- Writing guidelines as markdown in `docs/guidelines/` (foundation and voice, naming, writing about the AI agent, the AI agent, conversation design, grammar and word list, partner marks), updated to the 28 Nov decisions.
- `DESIGN.md` (`@botspace/marketing/DESIGN.md`): tokens, rules, components and every guideline in one file for AI tools, generated on build.
- Tests: every approved text and ground pair must pass WCAG AA, and retired names and fonts fail the build.
