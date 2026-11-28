// @botspace/marketing. Static parts are server-component safe. ChatDemo, StepList, Counter and
// Reveal are client components ("use client") built on Motion for React.

export { Section, Container, Eyebrow, Display, Lead, SectionHeader } from "./components/layout.tsx"
export { Button, CycleButton, buttonBase, type ButtonProps } from "./components/button.tsx"
export { Hero, Highlight } from "./components/hero.tsx"
export { GridFloor, GridField } from "./components/grid.tsx"
export { Sparkle } from "./components/sparkle.tsx"
export { MediaFrame, Float } from "./components/media-frame.tsx"
export { AccentTile, NumberTile } from "./components/accent-tile.tsx"
export { Marquee, LogoMarquee, type Logo } from "./components/marquee.tsx"
export { ReviewCard } from "./components/review-card.tsx"
export { PricingCard, PricingGrid, Check, type PricingCardProps } from "./components/pricing-card.tsx"
export { StatusChip, StatChip } from "./components/chips.tsx"
export { PhoneFrame, ChatBubble, TypingDots } from "./components/phone.tsx"

export { ChatDemo, type ChatLine } from "./components/chat-demo.tsx"
export { StepList, type Step } from "./components/step-list.tsx"
export { Counter } from "./components/counter.tsx"
export { Reveal } from "./components/reveal.tsx"

export { cx } from "./lib/cx.ts"
export { accentBg, toneBg, type Tone } from "./lib/tones.ts"
export type { Accent, Status } from "@botspace/tokens"
