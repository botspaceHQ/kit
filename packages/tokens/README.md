# @botspace/tokens

BotSpace brand tokens. `src/tokens.ts` is the one source; the build writes a Tailwind v4 theme and a JS module from it.

## Use in a Tailwind v4 app (bot.space)

```css
@import "tailwindcss";
@import "@botspace/tokens/theme.css";
```

Fonts are the app's job. Load Styrene and Inter (in Next.js, `next/font/local` and `next/font/google`) with `variable: "--font-styrene"` and `variable: "--font-inter"`, and put both classes on `<html>`. The theme falls back to Inter, then the system font.

## What you get

| Utility | Token | Use |
| --- | --- | --- |
| `bg-ink`, `text-ink` | `--color-ink` #1A1B1C | Primary. Text, main buttons, the hero. |
| `text-sky`, `outline-sky` | `--color-sky` #C5E7FF | Grid lines on ink and the hero highlight only. |
| `bg-slate-50` … `bg-slate-900` | `--color-slate-*` | The neutral ramp. Replaces Tailwind's default slate. |
| `bg-blue-container`, `bg-yellow-container`, `bg-magenta-container`, `bg-green-container`, `bg-purple-container`, `bg-rose-container` | `--color-*-container` | Accent grounds for sections, tiles, images. Text on them is ink. |
| `text-blue` … `text-rose` | `--color-*` | Accent role colours for marks and illustration. Not body text. |
| `bg-status-success` … `bg-status-danger`, `text-status-*-foreground` | `--color-status-*` | Status only. |
| `bg-chat-out`, `bg-chat-in` | `--color-chat-*` | Chat bubbles in product imagery. |
| `font-display`, `font-sans` | `--font-display`, `--font-sans` | Styrene for headlines, Inter for the rest. |
| `text-display-2xl` … `text-display-sm`, `text-lead`, `text-eyebrow` | `--text-*` | Fluid marketing type scale, with line height and tracking. |
| `rounded-chip`, `rounded-card`, `rounded-tile`, `rounded-frame`, `rounded-pill` | `--radius-*` | Shapes. |
| `bg-blue-field` … `bg-rose-field` | `--color-*-field` | Plain-field creative grounds (stronger than containers). Imagery only. |
| `bg-surface`, `bg-surface-container`, `bg-surface-high`, `bg-surface-dim`, `bg-ground-dark` | `--color-surface*`, `--color-ground-dark` | Surface ramp for product imagery and the dark creative ground. |
| `size-grid`, `p-grid` | `--spacing-grid` 50px | One grid cell. |
| `ease-brand`, `ease-emphasized`, `ease-exit` | `--ease-*` | Easing. |

Plain variables on `:root`: `--grid-cell`, `--grid-line`, `--grid-line-on-ink`, `--grid-line-on-accent`, `--motion-fast`, `--motion-base`, `--motion-slow`, `--motion-chat-step`, `--motion-marquee`, `--motion-cycle`.

The theme is `@theme static`, so every colour variable is in the CSS even when no class uses it. Inline styles such as `style={{ background: "var(--color-green-container)" }}` always work.

## Use in JS (Remotion, OG images, satori)

Besides the theme values, the JS module exports `skins` (WhatsApp, Instagram, Instagram dark, web chat and email colours), `surface`, `frame`, `corner` and `paintings` for creatives.


```ts
import { accents, ink, sky, motion, tokens } from "@botspace/tokens"

accents.green.container // "#A7F2CF"
motion.ease.brand // [0.22, 1, 0.36, 1]
```

## Change a token

1. Edit `src/tokens.ts` (brand) or `src/product.ts` (dashboard). Take only role and container values from colors.bot.space: its mid-ramp steps go neon.
2. `npm run build -w @botspace/tokens`. It writes `dist/theme.css`, `dist/tokens.json` and `packages/product/src/styles/botspace-tokens.css`, and fails if the brand and product values for primary, status or sidebar disagree.
3. `npx changeset` from the repo root, then open a PR. Versions, the marketing dependency and the changelog are bumped by the Version packages PR.
