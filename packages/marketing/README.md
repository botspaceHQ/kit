# @botspace/marketing

The BotSpace marketing kit: the parts bot.space and our creatives are built from. React 19 and Tailwind v4, built on `@botspace/tokens`. Static parts are server-component safe; the four animated parts are client components built on Motion for React.

## Use in a Next.js app

```bash
npm install @botspace/marketing @botspace/tokens motion
```

```css
/* app/globals.css */
@import "tailwindcss";
@import "@botspace/tokens/theme.css";
@import "@botspace/marketing/styles.css";
@source "../node_modules/@botspace/marketing/dist"; /* relative to this CSS file */
```

Load Styrene and Inter with `next/font` as `--font-styrene` and `--font-inter` on `<html>` (see the tokens README). Then import parts from the package in any server or client component:

```tsx
import { Hero, Highlight, CycleButton, PhoneFrame, ChatDemo } from "@botspace/marketing"
```

## Parts

Static (server-safe):

| Part | What |
| --- | --- |
| `Section`, `Container` | A page band on a flat ground (`white`, `slate`, `ink` or an accent), and the page width. Sections never carry the grid. |
| `Eyebrow`, `Display`, `Lead`, `SectionHeader` | Type: label, Styrene headline, paragraph, and the three stacked. |
| `Hero`, `Highlight` | The black hero. Copy on flat ink; the perspective grid floor sits below it, behind imagery only. `Highlight` sets a word in sky. |
| `PerspectiveGrid` (alias `GridFloor`) | The hero floor from the Framer draft: a canvas grid projected in screen space (no shimmer, no lost far lines), rows sweeping toward the viewer, a slow hue drift, paused off-screen, one still frame under reduced motion. Fills its parent. Client component. |
| `FlatGrid` | The section grid from the Framer draft: sky lines at 0.28 in 60/48/28 px cells, faded with a mask so it melts into any surface. Behind imagery only. |
| `GridField` | The tile grid ground (50 px cells, 2 px lines) for image frames and tiles. |
| `HUE_DURATION` | One tempo (40 s per turn) for every hue effect, so they never drift apart. |
| `MediaFrame`, `Float` | An accent ground with grid and sparkles that holds an image or product UI. `Float` pins a chip to a corner. |
| `AccentTile`, `NumberTile` | Feature tile (image on grid above, copy on flat accent below; `soon` marks what is not live) and a big-number tile. |
| `Marquee`, `LogoMarquee` | CSS-loop bands for logos and reviews. Pause on hover. |
| `ReviewCard` | A quote on white or flat accent. |
| `PricingCard`, `PricingGrid`, `Check` | Plans. Prices are props. |
| `Button`, `CycleButton` | Pill buttons. `CycleButton` walks through the six accents: hero only, once. |
| `StatusChip`, `StatChip` | Status mark (status colours only) and the white chip that floats over imagery. |
| `PhoneFrame`, `ChatBubble`, `TypingDots` | Product imagery: a phone with a chat. |
| `Sparkle` | The four-point sparkle. |

Animated (`"use client"`):

| Part | What | Drive it from Remotion |
| --- | --- | --- |
| `ChatDemo` | A chat that plays out: the customer writes, the AI Agent types and answers. Starts in view, loops. | `step` = lines shown |
| `StepList` | Steps that tick off one by one. | `done` = steps ticked |
| `Counter` | Counts up in view; `tick` keeps it rising like a live counter. | `value` |
| `Reveal` | Fades content in once on scroll. | — |

Under prefers-reduced-motion every part shows its final frame.

## Icons

`DuoIcon` draws BotSpace's own solid duotone icons for products and channels. Every icon uses one colour pair on every surface, light or dark: the body takes the accent's dark-scheme colour (`field`, e.g. Blue) and the detail its dark-scheme On colour (`onField`, e.g. On Blue). Role colours only, never tonal steps. Each icon has a default accent (WhatsApp green, Instagram magenta, Sales green, Support purple, and so on); pass `accent` only to override it.

```tsx
import { DuoIcon } from "@botspace/marketing"

<DuoIcon name="whatsapp" size={32} />
<DuoIcon name="sales" accent="blue" mode="dark" title="Sales" />
<DuoIcon name="support" light="var(--icon-light)" dark="var(--icon-dark)" />
```

Names: `whatsapp`, `instagram`, `messenger`, `website`, `email`, `voice`, `video`, `ai-agent`, `copilot`, `insights`, `sales`, `support`, `social`, `operations`, `helpdesk`, `campaigns`, `integrations`, `partners`, `refer`. The full set (and how to draw a new icon) is in `icons/README.md` in the repo; add `site: true` to a definition to ship it here.

## Brand imagery (from the old brand.bot.space)

The tile system, channel skins and scenes that used to live in botspaceHQ/brand. Same rules, now as React parts. See [docs/fidelity.md](docs/fidelity.md) for how product is simplified in imagery, and kit.bot.space/brand for every part on a page.

| Part | What |
| --- | --- |
| `Tile` | A 540 px creative canvas that scales to its box with CSS only (server-safe). `ground`: `dark`, `grid-<accent>`, `<accent>` (plain field), `surface` or `ghibli` (with `painting`). Draws the 50 px grid and at most two seeded sparkles, one per side, never touching product. |
| `Frame` | The soft white frame (7.2 px) with Figma-smoothed corners around product inside a tile. `variant="soft"` for dark UI. |
| `Phone`, `SkinHeader`, `SkinBody`, `SkinBubble`, `QuickReplies`, `SkinCard`, `EmailMessage`, `SkinComposer` | Customer-side phones in our own channel skins: `whatsapp`, `instagram`, `instagram-dark` (proposed, needs sign-off), `webchat`, `email`. The customer is on the right. |
| `InboxWindow`, `InboxListRow`, `InboxConversation`, `InboxBubble`, `InboxEvent`, `InboxComposer`, `Avatar` | The simplified dashboard inbox. AI replies carry the sparkle avatar. |
| `Timeline`, `Beat`, `Count`, `Typed`, `useT`, `useBeat` | One timeline per creative (`"use client"`). Pieces enter at a time on it. Starts at the last frame for SSR and stills; `t` (0 to 1) drives it from Remotion, the Studio or the exporter. |
| `SupportScene`, `CtwaScene`, `InstagramScene`, `WebchatScene`, `InboxScene`, `scenes` | Ready creatives built from the above, square or LinkedIn portrait. |

The Ghibli paintings (`flower-shop`, `cherry-street`, `mountain-meadow`, `bee-meadow`) ship as `@botspace/marketing/paintings/<name>.webp`. Import or copy one and pass it as `paintingSrc`.

### Export a creative

```bash
npm run build -w @botspace/marketing
node scripts/export.ts --scene support                         # PNG still, 1080 x 1080
node scripts/export.ts --scene webchat --format portrait --video  # MP4, 1080 x 1350 for LinkedIn
```

Files land in `exports/`. Needs Playwright's Chromium and ffmpeg on the machine. The Studio page at kit.bot.space/brand#studio saves PNGs in the browser and shows the matching command.

## Rules built in

- Text never sits on the grid, anywhere. `MediaFrame` takes images and product UI only; `AccentTile` puts copy on flat colour under it; `Hero` keeps its copy on flat ink above the grid floor.
- Accents are for rhythm, never mapped to agent roles or features.
- One AI Agent, unnamed. Default chat header subtitle is "AI Agent".
- Class names are static maps, so Tailwind finds every class through `@source`.

## Creatives as code

Any static creative built from these parts can be animated, because the animated parts take a controlled prop. In a Remotion composition:

```tsx
const frame = useCurrentFrame()
<ChatDemo lines={lines} step={Math.floor(frame / 30)} />
```

For OG images and other non-CSS renderers, read values from `@botspace/tokens` in JS.

## Work on the kit

```bash
npm run dev -w @botspace/marketing          # the preview page (demo/)
npm run build -w @botspace/marketing        # dist/ (package) and preview/index.html (one file)
npm test -w @botspace/marketing             # "use client" only on animated parts, no runtime class names
node scripts/consumer-test.ts               # from this folder: installs the packed packages in a clean Vite app
```

To add a part: write it in `src/components/`, export it from `src/index.ts`, show it in `demo/components-page.tsx` (or `demo/brand-pages.tsx` for brand imagery), and, if it animates, add `"use client"` and its file name to `CLIENT` in `scripts/check.ts`. Run `npx changeset` from the repo root and open a PR; release is automatic.
