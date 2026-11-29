// @botspace/marketing. Static parts are server-component safe. ChatDemo, StepList, Counter and
// Reveal are client components ("use client") built on Motion for React.

export { Section, Container, Eyebrow, Display, Lead, SectionHeader } from "./components/layout.tsx"
export { Button, CycleButton, buttonBase, type ButtonProps } from "./components/button.tsx"
export { Hero, Highlight } from "./components/hero.tsx"
export { GridFloor, PerspectiveGrid, FlatGrid, GridField, type PerspectiveGridProps } from "./components/grid.tsx"
export { HUE_DURATION, HUE_STEPS, hueTiming } from "./lib/motion.ts"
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

// Brand v2 product imagery: tiles, frames, channel skins, the simplified inbox, the timeline.
export { Tile, Frame, groundSpec, placeStars, type Ground, type Rect, type TileProps, type PaintingSrc } from "./components/tile.tsx"
export { Phone, SkinHeader, SkinBody, SkinBubble, QuickReplies, SkinCard, EmailMessage, SkinComposer } from "./components/skins.tsx"
export { InboxWindow, InboxConversation, InboxListRow, InboxBubble, InboxEvent, InboxComposer, Avatar, type InboxRow } from "./components/inbox.tsx"
export { Timeline, Beat, Count, Typed, useT, useBeat, type TimelineProps } from "./components/timeline.tsx"
export { Glyph, brandGlyphs, productIcons, channelGlyph, type Channel } from "./lib/glyphs.tsx"
export { DuoIcon, type DuoIconProps } from "./components/duo-icon.tsx"
export { duoIcons, type DuoIconName } from "./lib/duo-icons.gen.ts"
export { duoColors, swatches as duoSwatches, type DuoAccent } from "./lib/duo-roles.ts"
export { Mark, Wordmark, MARK_PATHS, WORD_PATH } from "./components/logo.tsx"
export { SupportScene, CtwaScene, InstagramScene, WebchatScene, InboxScene, scenes, type SceneId, type SceneProps } from "./scenes/index.tsx"
export type { Skin, Painting } from "@botspace/tokens"
