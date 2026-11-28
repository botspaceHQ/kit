# Conversation design

> Moved from brand.bot.space on 28 Nov 2026 and updated to Mayur's 28 Nov decisions: AI agents built for e-commerce (live today: sales and support), billed per outcome (a resolution or a moderation; revenue is tracked as an outcome but not charged yet), one unnamed AI agent, and no colour assigned to the agent. Draft for Mayur's review.


Status: Draft for Mayur's review

Our product is messages. This chapter covers what shoppers read on WhatsApp and Instagram: the AI agent's default replies, the templates we ship to brands and the sample chats in our marketing. Once a brand sets its tone, the AI agent speaks as that brand.

## Length

One message should fit on a phone screen without scrolling. Aim for 1 to 3 short sentences.

- Put the answer in the first line. Context comes after, if at all.
- If you need more, send two messages with one job each, not one long block.
- No greetings longer than the answer. "Hi Riya" is enough.

**Do:** "Your order #4417 left our warehouse this morning. It should reach you on Fri 9 Oct. Track it here: {link}"
**Don't:** "Hello and thank you so much for reaching out to us! We completely understand how important your order is to you..."

## Structure

Every useful message has the same parts, in this order:

1. **The answer or the news.** What happened.
2. **The detail the shopper needs to act.** Order number, date, amount.
3. **The next step.** One action, and who takes it.

Always include the order number when a message is about an order, written as #4417. Put dates as "Fri 9 Oct" and amounts as "₹2,400". One link per message at most, on its own at the end.

## One question at a time

Ask for one thing, wait, then ask the next.

- **Do:** "Which size would you like to exchange it for?"
- **Don't:** "Please share your order number, the size you want, your pincode and a photo of the product."

If you need several details, ask first for the one that leads to the rest. Usually that's the order number, and the AI agent can often find it from the phone number without asking.

## Buttons and quick replies

Use buttons for a short, known set of choices, and free text when the answer could be anything.

- 2 or 3 buttons is the norm. WhatsApp caps reply buttons per message and limits label length, so check Meta's current limits before you design.
- Labels are 1 to 3 words, in sentence case, with a verb where possible: "Track order", "Talk to the team", "Pay online".
- Always give a way to reach a person. "Talk to the team" is a standard button, not a hidden command.
- No emoji in button labels.

## Emoji

Marketing copy has no emoji. Messages to shoppers follow this rule:

- **BotSpace-written defaults and templates: none.** The AI agent's default replies, our template library and our marketing sample chats carry no emoji.
- **Brands can allow emoji in their tone settings.** When they do, the AI agent uses at most one per message, at the end, and never in place of a word.
- **Never in bad news.** No emoji in delay, refund, failed payment, complaint or handoff messages, whatever the brand's setting.

## Templates and the 24-hour window

Outside WhatsApp's customer service window, a business can only start a conversation with a template Meta has approved. Cart reminders, COD confirmations and shipping updates are templates. Write them so they make sense to someone who hasn't messaged the brand in days, name the brand in the first line, and give a clear way to stop: "Reply STOP to opt out."

## Handoff messages

A handoff tells the shopper three facts: a person is taking over, they won't need to repeat themselves, and roughly when they'll hear back. Only state a reply time the brand has set.

**Do:** "I'm passing this to our team with your order details and this chat, so you won't need to explain again. Someone will reply by {brand reply time}."
**Don't:** "Sorry, I can't help with that. Please contact support."

## Six common moments

Names, order numbers, dates and amounts below are examples. Text in braces is filled in by the product.

### Order status

> Hi {name}, your order #4417 has shipped with Delhivery. It should reach you on Fri 9 Oct.
> [Track order] [Talk to the team]

### Delay

> Hi {name}, your order #4417 is running late. The courier now expects to deliver it on Tue 13 Oct, 4 days later than we said. We're sorry about that.
> [Track order] [Cancel order] [Talk to the team]

Apologise once, sincerely, then give the new date. Don't over-apologise.

### Refund

> Your refund of ₹1,850 for order #4417 is done. It'll show in your account in 5 to 7 working days, depending on your bank.

Say the amount, the order and when the money arrives. If the refund needs a person's approval, say that instead of promising it.

### Cart reminder

> Hi {name}, you left the linen kurta (size M) in your cart at {brand}. It's still available.
> [View cart]
> Reply STOP to opt out.

One reminder, one product, one button. No fake urgency, no "last chance" unless stock really is low.

### COD to prepaid

> Hi {name}, your order #4417 for ₹2,400 is set to cash on delivery. Pay online now and it'll ship today.
> [Pay online] [Keep COD]

Keeping COD must be a real, equal option. Only mention a prepaid discount or faster shipping if the brand actually offers it.

### Handoff

> This one needs a person, so I've passed it to Priya from our team with your order #4417 and this chat. She'll reply here by 11am.
> *(Later)* Hi Riya, Priya here. I can see the damaged box photo. I've started a replacement for you.
