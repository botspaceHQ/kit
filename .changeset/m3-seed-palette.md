---
"@botspace/tokens": minor
"@botspace/kit": patch
"@botspace/marketing": patch
---

Colours are now Material 3, generated at build time from one source colour (#1A1B1C, Tonal Spot, standard contrast) with Google's material-color-utilities. Every M3 role is a token under its M3 name (bg-surface-container-high, text-on-surface, border-outline-variant), `.scheme-dark` switches them to the dark scheme, and the JS module exports `m3Light`, `m3Dark`, `palettes` and `accentPalettes`. Ink moves from #1A1B1C to #0F1417 (the dark scheme's surface), including the dashboard's primary and the ink logos. Accents and status colours are unchanged; Blue, Green and Info are harmonized toward the source as on colors.bot.space.
