---
"@botspace/tokens": patch
"@botspace/marketing": patch
---

Fixes from building bot.space. Channel skin links and subtitles now pass WCAG AA on the surface they sit on (WhatsApp link #117DAC, Instagram link #0160A0 and subtitle #61676D, Instagram dark link #33ACFD), and the check tests every skin. The InboxComposer placeholder uses slate-600. `Counter` renders `to` on the server and when it is already on screen at load, so crawlers read the real number; only a counter below the fold counts up. `Tile` and the scenes take `paintingSrc` as a URL or an image import object ({ src }), and a painting name with no file no longer renders `url("flower-shop")`.
