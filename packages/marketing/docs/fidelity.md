# Product mockups: simplified fidelity

Copied as written from the brand v2 system (botspaceHQ/brand, `v2/README.md` step 2 and `v2/step2/fidelity-brief.md`, decided with Mayur on 5 Oct 2026). Where a later decision changed a rule, the change is noted in square brackets.

## The level

**No top bar** on product windows (Mayur, 5 Oct; Intercom-clean). Fidelity = **simplified** (Mayur, 5 Oct: mirror was too much data): the real layout and look with fewer details. List rows = avatar + channel badge, name, last message (no times, chips or unread counts). Conversation header = avatar, name, Close. Plain composer ("Reply…" + send). Text one step larger (15px). AI replies have **no sender label**; the sparkle avatar marks the AI Agent (the "AI Agent" label remains for chips, events and assignment). **Conversation only** (chat without app chrome) is a second format, mainly for the website.

Product mockups use the app's near-black primary #1A1B1C (marketing blue stays out of the UI). **Both zoom levels** (overview + detail). Customer avatars = **first-letter initials on an extended colour** (white On text), no emoji. [28 Nov 2026: no colour is reserved for the AI Agent or any role, so Purple is an ordinary avatar colour now.]

## Trimming rules

- One story per image. Its row is selected at the top of the list; the rest is quiet context.
- Lists: 5 or 6 rows. No 999+, banners, viewer dots, scrollbars, empty states or typos.
- Thread: 2 or 3 messages plus at most one event line. The story message is never truncated.
- List previews end with an ellipsis at a word and match the thread (the selected row shows the last message).
- The tile edge never cuts text. A bleed falls through padding or empty space: under the last row's text, or below the composer. Measure it.
- Real-sounding Indian D2C data: names, Rs amounts, order numbers, couriers.

## Omnichannel

**B (channel hub) for website omnichannel sections; C (all channels in one list, channel badge on each avatar) for inbox visuals**, because the product is moving to omnichannel. Inbox visuals: **no channel selector in the top bar**; the list filter reads **"All" with a down arrow**.

## Frames

**Frame follows the UI inside it:** light UI = the light frame; dark UI (e.g. Instagram dark) = **soft frame, white at 12%**.

## What the real app looks like (keep exactly)

- Shell geometry and colour tones. Areas are separated by tone, almost no shadows.
- Nav order and labels: Home, Contacts, Inbox, Tickets, Workflows, AI Agent, WhatsApp, Instagram, Email, Voice, Reports.
- Inter, filled Material Icons Rounded for product UI.
- Radii: 12 cards, menus and nav items; 24 buttons and dialogs; 8 chips and chat bubbles.
- Chat area #F6FAFE. Customer bubble #EBEEF3. Outgoing bubble about #CFF6E7. AI avatar: 30px #C5E7FF circle with a sparkle.
- Words for message status, not ticks.

## Gaps in the real app that marketing never copies

- Live typos ("Unassgined", "performace", "Closed  by").
- Other names for the AI: the old agent name, "Automated", "AI chatbot", "Pax", "Briana". The brand rule is "AI Agent".
- Off-palette colours (MUI default blue tokens, #ECECEC Copilot bubble, #6D82D9 funnels).
- The four different chat looks: mirror the inbox look only.
- The old agent face logo, the em dash in the Test panel copy, half-themed dark mode.

## Two traps

- Never crop chat straight onto the `green` field or a green Container ground: outgoing bubbles share its colour and disappear.
- Never put a window on the `surface` ground without the white frame: #EBEEF3 is also the app's page canvas, so the window blends in.
