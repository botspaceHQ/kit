# Changelog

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
- Tests: every approved text and ground pair must pass WCAG AA, and retired names ("Rex", Roboto) fail the build.
