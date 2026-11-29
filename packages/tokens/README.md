# @botspace/tokens

BotSpace brand tokens. `src/tokens.ts` is the one source; the build writes a Tailwind v4 theme and a JS module from it.

## Colour: Material 3 from one seed

The colours follow the [Material 3 colour system](https://m3.material.io/styles/color/system/overview). `src/seed.ts` holds the only inputs: the seed (`#1A1B1C`, which Tonal Spot reads as a hue of 236°), the scheme variant (Tonal Spot), the contrast level and the accent hues. `scripts/scheme.ts` runs Google's `@material/material-color-utilities` on them and writes `src/scheme.ts`: every M3 role for the light and dark schemes, the tonal palettes, and one palette per accent. Ink, sky, slate, the accents, status and the surfaces are all read from that file, so nothing is a hand-typed hex.

To change the palette, edit `src/seed.ts` and run `npm run build -w @botspace/tokens`. CI fails if `src/scheme.ts` is not current.

## Use in a Tailwind v4 app (bot.space)

```css
@import "tailwindcss";
@import "@botspace/tokens/theme.css";
```

Fonts are the app's job. Load Styrene and Inter (in Next.js, `next/font/local` and `next/font/google`) with `variable: "--font-styrene"` and `variable: "--font-inter"`, and put both classes on `<html>`. The theme falls back to Inter, then the system font.

## What you get

| Utility | Token | Use |
| --- | --- | --- |
| `bg-ink`, `text-ink` | `--color-ink` #0F1417 | Primary. Text, main buttons, the hero. The dark scheme's surface. |
| `bg-surface-container-high`, `text-on-surface`, `border-outline-variant`, … | `--color-<m3 role>` | Every Material 3 role under its M3 name (light scheme). Add `.scheme-dark` to any element to switch the roles under it to the dark scheme. M3 `primary` is the seed blue; main buttons use ink. |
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

Besides the theme values, the JS module exports `m3Light`, `m3Dark`, `palettes` and `accentPalettes` (the generated Material 3 colours), and `skins` (WhatsApp, Instagram, Instagram dark, web chat and email colours), `surface`, `frame`, `corner` and `paintings` for creatives.


```ts
import { accents, ink, sky, motion, tokens } from "@botspace/tokens"

accents.green.container // "#A7F2CF"
motion.ease.brand // [0.22, 1, 0.36, 1]
```

## Change a token

1. Edit `src/tokens.ts` (brand) or `src/product.ts` (dashboard). Take only role and container values from colors.bot.space: its mid-ramp steps go neon.
2. `npm run build -w @botspace/tokens`. It writes `dist/theme.css`, `dist/tokens.json` and `packages/product/src/styles/botspace-tokens.css`, and fails if the brand and product values for primary, status or sidebar disagree.
3. `npx changeset` from the repo root, then open a PR. Versions, the marketing dependency and the changelog are bumped by the Version packages PR.
