import { createRoot } from "react-dom/client"
import "./index.css"
import { tokens } from "@botspace/tokens"
import { AccentTile, ChatDemo, Counter, CycleButton, Hero, Marquee, PhoneFrame } from "@botspace/marketing"

createRoot(document.getElementById("root")!).render(
  <main>
    <Hero title="AI agents built for e-commerce" actions={<CycleButton href="#">Start free</CycleButton>}>
      <PhoneFrame>
        <ChatDemo lines={[{ from: "customer", text: "Hi" }, { from: "agent", text: "Hello" }]} />
      </PhoneFrame>
    </Hero>
    <AccentTile accent="green" title="Support" media={<span />}>
      <Counter to={100} />
    </AccentTile>
    <Marquee>{tokens.ink}</Marquee>
  </main>
)
