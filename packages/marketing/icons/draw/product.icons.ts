// BotSpace product and channel icons: the ones the website and dashboard menus use. Each is
// marked `site` so draw-icons also writes it to the @botspace/marketing package (DuoIcon).
// Channel icons are our own drawings that point at the channel; they are not the brands' logos.
import { D, DS, L, LS, ci, dot, pill, rr, sparkle, type Icon } from "./kit.ts"

const bubble = (cx: number, cy: number, r: number) => [L(ci(cx, cy, r)), L("M4.5 44.5 7 33l10.5 8z", 2)]
const handset =
  "M16.6 13.3a3 3 0 0 1 4.5.4l2.4 3.4a3 3 0 0 1-.3 3.8l-1.4 1.4a13.6 13.6 0 0 0 5.9 5.9l1.4-1.4a3 3 0 0 1 3.8-.3l3.4 2.4a3 3 0 0 1 .4 4.5l-1.7 1.7a6 6 0 0 1-6.3 1.4A24 24 0 0 1 13.5 21.3a6 6 0 0 1 1.4-6.3z"
const petals = Array.from({ length: 6 }, (_, i) => {
  const a = (Math.PI / 3) * i - Math.PI / 2
  return L(ci(24 + 12.5 * Math.cos(a), 24 + 12.5 * Math.sin(a), 8.5))
})
const heart = (cx: number, cy: number, s: number) =>
  `M${cx} ${cy + 7 * s}s${-7.5 * s}-${4.6 * s}-${7.5 * s}-${9.6 * s}a${4 * s} ${4 * s} 0 0 1 ${7.5 * s}-${2.2 * s} ${4 * s} ${4 * s} 0 0 1 ${7.5 * s} ${2.2 * s}c0 ${5 * s}-${7.5 * s} ${9.6 * s}-${7.5 * s} ${9.6 * s}z`

const P = "Product"
export const icons: Icon[] = [
  // Channels
  {
    id: "whatsapp",
    name: "WhatsApp",
    tags: ["channel", "chat", "messaging", "phone", "wa"],
    category: P,
    sub: "Channels",
    site: true,
    accent: "green",
    parts: [...bubble(25, 23, 20), D(handset)],
  },
  {
    id: "instagram",
    name: "Instagram",
    tags: ["channel", "social", "dm", "ig", "camera"],
    category: P,
    sub: "Channels",
    site: true,
    accent: "magenta",
    parts: [L(rr(4, 4, 40, 40, 12)), DS(ci(24, 24, 8.5), 5.5), D(dot(35.8, 12.2, 3))],
  },
  {
    id: "messenger",
    name: "Messenger",
    tags: ["channel", "facebook", "chat", "dm"],
    category: P,
    sub: "Channels",
    site: true,
    accent: "blue",
    parts: [L(ci(24, 22.5, 20)), L("M9.5 45V34.5l8.5 6z", 2), DS("M12.5 27l8-8 6.5 5.5 8.5-8.5", 5.5)],
  },
  {
    id: "website",
    name: "Website",
    tags: ["channel", "website", "widget", "chat", "web"],
    category: P,
    sub: "Channels",
    site: true,
    accent: "purple",
    parts: [
      L(rr(3, 5, 42, 38, 6)),
      D("M3 11a6 6 0 0 1 6-6h30a6 6 0 0 1 6 6v3H3z"),
      D("M14 23a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-6l-5 4.5V33h-1a4 4 0 0 1-4-4z", 1),
    ],
  },
  {
    id: "voice",
    name: "Voice",
    tags: ["channel", "call", "phone", "ivr"],
    category: P,
    sub: "Channels",
    site: true,
    accent: "rose",
    parts: [L(ci(24, 24, 21)), D(handset)],
  },

  // Product
  {
    id: "ai-agent",
    name: "AI agent",
    tags: ["agent", "assistant", "bot", "automation", "face"],
    category: P,
    sub: "Product",
    site: true,
    accent: "blue",
    parts: [L(rr(4, 4, 40, 40, 11)), D(dot(17, 20, 3.6)), D(dot(31, 20, 3.6)), D("M16.5 27.5h15a7.5 7.5 0 0 1-15 0z", 1)],
  },
  {
    id: "copilot",
    name: "Copilot",
    tags: ["assist", "suggest", "ai", "team", "efficiency"],
    category: P,
    sub: "Product",
    site: true,
    accent: "yellow",
    parts: [L(sparkle(28, 27, 16), 4), D(sparkle(10.5, 10.5, 7), 2.2), D(sparkle(10, 38, 5), 1.8)],
  },
  {
    id: "insights",
    name: "AI insights",
    tags: ["analytics", "reports", "ai", "dashboard", "metrics"],
    category: P,
    sub: "Product",
    site: true,
    accent: "purple",
    parts: [L(rr(4, 10, 34, 34, 6)), D(rr(11, 28, 5.5, 9, 2.75)), D(rr(18.25, 22.5, 5.5, 14.5, 2.75)), D(rr(25.5, 17, 5.5, 20, 2.75)), D(sparkle(38, 10, 8.5), 2.5)],
  },
  {
    id: "integrations",
    name: "Integrations",
    tags: ["apps", "connect", "plugin", "puzzle", "shopify"],
    category: P,
    sub: "Product",
    site: true,
    accent: "rose",
    parts: [D(rr(23, 8, 21, 32, 6)), L(rr(4, 8, 22, 32, 6)), L(ci(26, 24, 6))],
  },
  {
    id: "helpdesk",
    name: "Helpdesk",
    tags: ["inbox", "tickets", "team", "support", "shared inbox"],
    category: P,
    sub: "Product",
    site: true,
    accent: "blue",
    parts: [L(rr(4, 5, 40, 38, 6)), D("M4 26h10.5l3 5h13l3-5H44v11a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z"), D(dot(24, 15.5, 4.5))],
  },
  {
    id: "campaigns",
    name: "Campaigns",
    tags: ["marketing", "broadcast", "megaphone", "announce", "ads"],
    category: P,
    sub: "Product",
    site: true,
    accent: "yellow",
    parts: [
      L("M6 17.5a3 3 0 0 1 3-3h9L34 6v34l-16-8.5H9a3 3 0 0 1-3-3z", 1.5),
      D("M30 8.2 38.5 4a1.5 1.5 0 0 1 2.2 1.3v35.4a1.5 1.5 0 0 1-2.2 1.3L30 37.8z", 1.5),
      D("M11 32h7l2 9a2.5 2.5 0 0 1-2.4 3h-2.2a2.5 2.5 0 0 1-2.4-2z", 1),
    ],
  },
  {
    id: "sales",
    name: "Sales",
    tags: ["growth", "revenue", "conversion", "chart", "buyers"],
    category: P,
    sub: "Product",
    site: true,
    accent: "green",
    parts: [L(rr(5, 30, 9, 14, 3)), L(rr(19.5, 24, 9, 20, 3)), L(rr(34, 18, 9, 26, 3)), DS("M5.5 21 16 12l7 5.5L38.5 6", 5), DS("M31 5h8.5v8.5", 5)],
  },
  {
    id: "support",
    name: "Support",
    tags: ["help", "care", "hand", "heart", "customer service"],
    category: P,
    sub: "Product",
    site: true,
    accent: "purple",
    parts: [
      L(pill(10, 9, 6.5, 21)),
      L(pill(18.25, 4, 6.5, 24)),
      L(pill(26.5, 5, 6.5, 23)),
      L(pill(34.75, 10, 6.5, 19)),
      LS("M12 32 6 25.5", 6.5),
      L("M10 24h31.25v6a14 14 0 0 1-14 14h-3.25a14 14 0 0 1-14-14z"),
      D(heart(25.6, 30.6, 1)),
    ],
  },
  {
    id: "social",
    name: "Social",
    tags: ["comments", "replies", "moderation", "posts", "ads", "community"],
    category: P,
    sub: "Product",
    site: true,
    accent: "magenta",
    parts: [L(rr(4, 5, 40, 31, 9)), L("M10 33v10.5l11-8z", 2), D(heart(24, 20.9, 1.25))],
  },
  {
    id: "operations",
    name: "Operations",
    tags: ["orders", "fulfilment", "workflow", "process", "ops"],
    category: P,
    sub: "Product",
    site: true,
    accent: "rose",
    parts: [...petals, D(ci(24, 24, 8.5))],
  },
  {
    id: "partners",
    name: "Partners",
    tags: ["agencies", "partnership", "handshake", "resellers"],
    category: P,
    sub: "Product",
    site: true,
    accent: "green",
    parts: [L(ci(15, 13, 8)), L("M2 39c0-7.2 5.8-12 13-12s13 4.8 13 12a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z"), D(ci(33, 13, 8)), D("M20 39c0-7.2 5.8-12 13-12s13 4.8 13 12a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3z")],
  },
  {
    id: "refer",
    name: "Refer and earn",
    tags: ["affiliate", "referral", "commission", "gift", "reward"],
    category: P,
    sub: "Product",
    site: true,
    accent: "magenta",
    parts: [L(rr(6, 21, 36, 23, 5)), D(rr(3, 13, 42, 10, 4)), D(rr(20.5, 13, 7, 31, 0)), DS("M24 13c-2-5-9.5-8-11-4s6 4 11 4zM24 13c2-5 9.5-8 11-4s-6 4-11 4z", 4.5)],
  },
]
