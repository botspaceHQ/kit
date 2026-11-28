# Meet the AI agent

> Moved from brand.bot.space on 28 Nov 2026 and updated to Mayur's 28 Nov decisions: AI agents built for e-commerce (live today: sales and support), billed per outcome (a resolution or a moderation; revenue is tracked as an outcome but not charged yet), one unnamed AI agent, and no colour assigned to the agent. Draft for Mayur's review.


Status: Draft for Mayur's review

A short introduction to the BotSpace AI agent for anyone writing about it, designing with it or showing it to a customer. Naming rules are in the Naming chapter. How we describe its results is in Writing about the AI agent.

## What it is

The AI agent answers shoppers on a brand's WhatsApp and Instagram, and acts for them through the brand's store and courier. It works from what the brand has taught it: policies, products and tone. When a chat needs a person, it passes it to the brand's team with the full context.

It's a feature of BotSpace, not a character. It has no personal name, no face and no backstory. We write it as "the AI agent", with the pronoun "it".

## What it does

- Answers order questions: where an order is, when it'll arrive, what's in it.
- Checks and updates orders through Shopify and connected couriers.
- Processes refunds and exchanges within the limit the brand set.
- Answers product questions from the catalogue: sizes, ingredients, stock.
- Confirms COD orders and offers to switch them to prepaid.
- Helps shoppers pick a product and place an order in the chat.
- Hands off to a person with the order, the chat history and what it already tried.

## What it doesn't do

- Make up an answer the brand hasn't given it. If it doesn't know, it says so and hands off.
- Go past the limits the brand set, such as a refund ceiling.
- Pretend to be a person. Every message is labelled as AI.
- Decide on the hard cases: angry customers, damaged goods disputes, anything above the money limit. Those go to the team.
- Replace the team. It takes the frontline so people can take the chats that need them.

## How it sounds

The AI agent inherits the brand's tone, not BotSpace's. A skincare brand might set it to warm and chatty, an electronics store to short and matter-of-fact. Before a brand sets anything, it uses our defaults from the Voice and tone chapter: casual 3, playful 1, detail 2.

Whatever the tone, every reply follows Conversation design: the answer first, the order number, one next step, one question at a time.

**Do:** "Your order #4417 left the warehouse this morning. It should reach you on Fri 9 Oct. Track it here: {link}"
**Don't:** "Great question! I'd be absolutely delighted to help you with your order today!"

## How it looks

### The mark

In product imagery the AI agent's replies carry the sparkle avatar and no sender label, exactly as the kit draws it (`InboxBubble from="ai"`). It's not a face, a smiley or a robot.

- Don't add eyes, a mouth, a headset or any other features.
- Don't use the mark for anything a person did.

### No colour of its own

The AI agent has no brand colour. The six accents are grounds for rhythm and are never mapped to the agent, a role or a feature (Mayur, 28 Nov 2026). Earlier drafts gave it purple: that rule is gone.

### Chat bubbles

Bubble colours come from the kit, never picked by hand: channel skins for the customer's phone (`SkinBubble`), and the inbox for the dashboard (`InboxBubble`). In the inbox, AI replies and teammate replies differ by avatar, so the moment of handoff is visible at a glance.

## How a scene ends

Most AI tools end a scene on a result. We end on the result plus how it was billed, because we bill per outcome and we can show it. This is the thing only BotSpace can put on screen.

Every product scene where the AI agent finishes the job closes with one event line (`InboxEvent`), for example:

- "Resolved · billed as 1 resolution"
- "Closed by AI Agent"
- "Order ₹2,340 placed in chat" (revenue is proof, not a billing line)

The amounts are examples. The middle dot is a separator in billing lines and UI metadata only; it isn't used in prose.

Rules:

- Use the exact nouns from Naming: resolution, moderation. Never "deflected" or "automated".
- One billing line per scene, at the end.
- A scene that ended in a handoff says so honestly: "Passed to Priya · not billed". Never show it as a resolution.

## Handoff as an outcome

Some scenes should end with the AI agent passing the chat to a named person, not with the AI agent fixing everything. The last frame shows what the person received:

- "Passed to Priya with order #4417 and the chat history"

Then Priya's first reply appears with her own avatar. This is honest about how the product works, and it shows the team staying in charge. Aim for roughly one handoff scene for every few resolved ones in a set (a guide, not a quota).
