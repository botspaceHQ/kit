# Changelog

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
