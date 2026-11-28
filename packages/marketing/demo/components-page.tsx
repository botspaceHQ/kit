import type { ReactNode } from "react"
import { accents, accentNames, status } from "@botspace/tokens"
import {
  AccentTile,
  Button,
  ChatBubble,
  ChatDemo,
  Container,
  Counter,
  CycleButton,
  Display,
  FlatGrid,
  Float,
  Hero,
  Highlight,
  LogoMarquee,
  Marquee,
  MediaFrame,
  NumberTile,
  PhoneFrame,
  PricingCard,
  PricingGrid,
  Reveal,
  ReviewCard,
  Section,
  SectionHeader,
  Sparkle,
  StatChip,
  StatusChip,
  StepList,
  type ChatLine,
} from "../src/index.ts"

/* Sample content for the preview. Logos, reviews and numbers are placeholders, not customers. */

const chat: ChatLine[] = [
  { from: "customer", text: "Hi! Where is my order #4821?" },
  { from: "agent", text: "It left the warehouse this morning and arrives Thursday. Want live tracking here?", meta: <StatusChip status="success">Resolved</StatusChip> },
  { from: "customer", text: "Yes please. Is the linen shirt in M back?" },
  { from: "agent", text: "It is, 4 left in M. Shall I add it to a cart for you?" },
  { from: "customer", text: "Do it 🙌" },
  { from: "agent", text: "Done. Here is your checkout link.", meta: <StatusChip status="info">Sale assisted</StatusChip> },
]

const returnSteps = [
  { title: "Find the order", detail: "#4821, delivered 3 days ago" },
  { title: "Check the return window" },
  { title: "Create the return label" },
  { title: "Send it on WhatsApp" },
  { title: "Mark resolved" },
]

const wordmark = (name: string) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${name.length * 15 + 20}" height="32"><text x="0" y="23" font-family="Inter,Arial" font-size="22" font-weight="700" fill="#1A1B1C">${name}</text></svg>`
  )
const logos = ["Placeholder", "Brand A", "Brand B", "Brand C", "Brand D", "Brand E", "Brand F"].map((n) => ({ src: wordmark(n), alt: n }))

const Note = ({ children }: { children: ReactNode }) => (
  <p className="mb-3 font-sans text-xs font-semibold tracking-wide text-slate-600 uppercase">{children}</p>
)

export function ComponentsPage() {
  return (
    <main>
      <Hero
        eyebrow="Marketing kit preview"
        title={
          <>
            AI agents built for <Highlight>e-commerce</Highlight>
          </>
        }
        lead="One AI agent that sells and supports your customers on WhatsApp, Instagram and your store. Set it up yourself, and pay per resolution."
        actions={
          <>
            <CycleButton href="#pricing">Start free</CycleButton>
            <Button href="#pricing" variant="outline" size="lg" className="text-white">
              Book a demo
            </Button>
          </>
        }
      >
        <div className="relative mx-auto flex w-fit justify-center">
          <PhoneFrame title="Linen & Co." subtitle="AI agent · online">
            <ChatDemo lines={chat} />
          </PhoneFrame>
          <Float at="top-left" delay={0.4}>
            <div className="-translate-x-[70%] max-md:hidden">
              <StatChip value={<Counter to={1284} tick={{ every: 2200, by: 1 }} />} label="Resolutions today" />
            </div>
          </Float>
          <Float at="bottom-right" delay={1.6}>
            <div className="translate-x-[65%] max-md:hidden">
              <StatChip value="8 s" label="First reply" />
            </div>
          </Float>
        </div>
      </Hero>

      <Section space="sm">
        <Container>
          <Note>LogoMarquee · placeholder logos</Note>
          <LogoMarquee logos={logos} />
        </Container>
      </Section>

      <Section space="md">
        <Container className="flex flex-col gap-10">
          <SectionHeader
            eyebrow="One agent, every job"
            title="Sales and support today. Socials and operations next."
            lead="AccentTile: the image sits on the grid, the copy sits on flat colour."
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Reveal>
              <AccentTile
                accent="blue"
                eyebrow="Support"
                title="Returns, refunds and order questions, resolved"
                media={
                  <div className="w-[78%] rounded-card bg-white/70 p-3 shadow-[0_20px_50px_rgb(26_27_28/0.12)] backdrop-blur">
                    <StepList steps={returnSteps} />
                  </div>
                }
                mediaAspect="square"
              >
                The AI agent checks the order, follows your policy and closes the ticket. You pay only when it is resolved.
              </AccentTile>
            </Reveal>
            <Reveal delay={0.1}>
              <AccentTile
                accent="yellow"
                eyebrow="Sales"
                title="Answers that turn browsers into buyers"
                media={
                  <div className="flex w-[78%] flex-col gap-2 rounded-card bg-white p-4 shadow-[0_20px_50px_rgb(26_27_28/0.12)]">
                    <ChatBubble from="customer">Will this fit a 13 inch laptop?</ChatBubble>
                    <ChatBubble from="agent" meta={<StatusChip status="info">Sale assisted</StatusChip>}>
                      Yes, it takes up to 14 inch. Want it in sand or black?
                    </ChatBubble>
                  </div>
                }
                mediaAspect="square"
              >
                Product questions, sizing and checkout links, in the chat your customer already uses.
              </AccentTile>
            </Reveal>
            <AccentTile accent="magenta" eyebrow="Socials" title="Comments and DMs, moderated" soon>
              The agent replies to comments and hides spam. A moderation is an outcome too.
            </AccentTile>
            <AccentTile accent="purple" eyebrow="Operations" title="Order updates and back office" soon>
              Address changes, delays and stock questions, handled before they become tickets.
            </AccentTile>
          </div>
        </Container>
      </Section>

      <Section space="sm">
        <Container>
          <Note>NumberTile + Counter · sample numbers</Note>
          <div className="grid gap-4 md:grid-cols-3">
            <NumberTile accent="green" value={<Counter to={48210} />} label="Resolutions this month" />
            <NumberTile accent="rose" value={<Counter to={92} suffix="%" />} label="Chats closed without a person" />
            <NumberTile accent="blue" value="8 s" label="Median first reply" />
          </div>
        </Container>
      </Section>

      <Section tone="ink" space="lg" inset>
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <SectionHeader
            eyebrow="How it works"
            title="Live in an afternoon"
            lead="Connect your store and channels, set your policies, and switch the agent on. The team can also run it for you."
          />
          <StepList
            onInk
            every={1100}
            steps={[
              { title: "Connect Shopify", detail: "Orders, products and customers sync" },
              { title: "Add WhatsApp and Instagram" },
              { title: "Set your return and refund policy" },
              { title: "Switch the AI agent on" },
            ]}
          />
        </Container>
      </Section>

      <Section tone="ink" space="lg" inset>
        <Container className="grid items-center gap-12 md:grid-cols-2">
          <SectionHeader
            eyebrow="FlatGrid"
            title="The grid sits behind product only"
            lead="Sky lines faded with a mask, so they melt into the section. The copy stays on flat ink beside it."
          />
          <div className="relative grid min-h-[460px] place-items-center overflow-hidden">
            <FlatGrid radial />
            <div className="relative">
              <PhoneFrame title="Linen & Co." subtitle="AI agent · online">
                <ChatDemo lines={chat} />
              </PhoneFrame>
            </div>
          </div>
        </Container>
      </Section>

      <Section space="md">
        <Container className="mb-8">
          <SectionHeader eyebrow="Marquee + ReviewCard" title="Sample reviews" lead="Placeholder quotes. The band pauses on hover." />
        </Container>
        <Marquee seconds={60}>
          {accentNames.map((a, i) => (
            <ReviewCard
              key={a}
              accent={i % 2 ? a : undefined}
              rating={5}
              quote="Sample review text. A customer says what the AI agent changed for their team, in one or two sentences."
              name="Customer name"
              role="Role, Brand name"
            />
          ))}
        </Marquee>
      </Section>

      <Section tone="slate" space="md" id="pricing">
        <Container className="flex flex-col gap-10">
          <SectionHeader
            align="center"
            eyebrow="PricingCard"
            title="Pay per outcome"
            lead="A resolution or a moderation is an outcome. Prices are props and live on the pricing page."
          />
          <PricingGrid>
            <PricingCard
              name="Self-serve"
              unit="per resolution"
              description="Set up the AI agent yourself and pay as it resolves."
              features={["Sales and support", "WhatsApp, Instagram, web chat", "Shopify"]}
              cta={{ label: "Start free", href: "#" }}
            />
            <PricingCard
              featured
              badge="Most brands"
              name="Growth"
              unit="per resolution"
              description="Volume pricing and more channels."
              features={["Everything in Self-serve", "Campaigns", "Priority support"]}
              cta={{ label: "Start free", href: "#" }}
            />
            <PricingCard
              name="Managed"
              unit="per outcome"
              description="Our team sets up and runs the agent with you."
              features={["Everything in Growth", "Setup by our team", "Monthly review"]}
              cta={{ label: "Talk to us", href: "#" }}
            />
          </PricingGrid>
        </Container>
      </Section>

      <Section space="md">
        <Container className="flex flex-col gap-6">
          <SectionHeader eyebrow="Tokens" title="Six accents, ink, sky, status" lead="From @botspace/tokens. Accents are grounds; status colours are for status only." />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
            {accentNames.map((a) => (
              <div key={a} className="overflow-hidden rounded-card ring-1 ring-slate-300">
                <div className="h-20" style={{ background: accents[a].container }} />
                <div className="flex items-center justify-between p-3 text-xs">
                  <span className="font-semibold capitalize">{a}</span>
                  <span className="font-tabular text-slate-600">{accents[a].container}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-card bg-ink px-4 py-3 text-sm font-semibold text-white">Ink #1A1B1C</span>
            <span className="rounded-card bg-ink px-4 py-3 text-sm font-semibold text-sky">Sky #C5E7FF</span>
            {(Object.keys(status) as (keyof typeof status)[]).map((s) => (
              <StatusChip key={s} status={s}>
                {s}
              </StatusChip>
            ))}
          </div>
        </Container>
      </Section>

      <Section space="sm" className="pb-3 md:pb-4">
        <div className="px-3 md:px-4">
          <MediaFrame accent="rose" aspect="auto" className="py-24 md:py-32">
            <Sparkle size={56} twinkle className="text-white" />
          </MediaFrame>
        </div>
        <Container className="flex flex-col items-center gap-6 pt-12 text-center">
          <Display size="xl">Put your AI agent to work</Display>
          <Button href="#" size="lg">
            Start free
          </Button>
          <Note>MediaFrame holds the painted closer image; the copy sits below it on white</Note>
        </Container>
      </Section>
    </main>
  )
}
