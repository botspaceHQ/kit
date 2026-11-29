// Commerce extras and product types: COD, exchange, sizes, gift cards, sales. Rules: icons/README.md.
import { D, DS, L, ci, dot, pill, rr, type Icon } from "./kit.ts"

export const icons: Icon[] = [
  {
    id: "exchange",
    name: "Exchange",
    tags: ["swap", "replace", "size exchange", "returns", "switch"],
    category: "Commerce",
    sub: "Orders & shipping",
    parts: [L(ci(24, 24, 21)), DS("M14 18h19M28.5 13.5 33 18l-4.5 4.5", 5), DS("M34 30H15M19.5 25.5 15 30l4.5 4.5", 5)],
  },
  {
    id: "size-guide",
    name: "Size guide",
    tags: ["ruler", "measure", "fit", "size chart", "dimensions"],
    category: "Commerce",
    sub: "Products & catalogue",
    parts: [L(rr(3, 13, 42, 22, 5)), ...[10, 16, 22, 28, 34].map((x, i) => D(`M${x} 13h4v${i % 2 ? 5 : 10}a2 2 0 0 1-4 0z`))],
  },
  {
    id: "gift-card",
    name: "Gift card",
    tags: ["voucher", "store credit", "gift", "card"],
    category: "Commerce",
    sub: "Offers & pricing",
    parts: [L(rr(3, 8, 42, 32, 6)), D("M14 8h6v32h-6z"), D("M3 25h42v6H3z"), D("M17 25.5c-2.5-5.5-7.5-8.5-10-6.5s0 6.5 10 6.5zM17 25.5c2.5-5.5 7.5-8.5 10-6.5s0 6.5-10 6.5z", 1.5)],
  },
  {
    id: "flash-sale",
    name: "Flash sale",
    tags: ["lightning", "deal", "limited time", "fast", "sale"],
    category: "Commerce",
    sub: "Offers & pricing",
    parts: [L(ci(24, 24, 21)), D("M26.5 9 15 26.5h8.5L21.5 39 33 21.5h-8.5z", 2.5)],
  },
  {
    id: "sneaker",
    name: "Sneaker",
    tags: ["shoe", "footwear", "product", "fashion"],
    category: "Commerce",
    sub: "Product types",
    parts: [
      L("M5 29V13a3 3 0 0 1 3-3h7.5a3 3 0 0 1 2.7 1.7l2.3 4.8 7.5 2 10 4.3A7 7 0 0 1 43 29.5v.5H5z"),
      D(rr(3, 29, 42, 9, 4.5)),
      D(dot(13, 19, 3)),
    ],
  },
  {
    id: "watch",
    name: "Watch",
    tags: ["wristwatch", "accessory", "product", "time"],
    category: "Commerce",
    sub: "Product types",
    parts: [D(rr(15, 2, 18, 12, 4)), D(rr(15, 34, 18, 12, 4)), D(rr(36, 20.5, 5.5, 7, 2.5)), L(ci(24, 24, 14)), DS("M24 17.5V24l4 2.5", 4)],
  },
  {
    id: "serum",
    name: "Skincare",
    tags: ["serum", "beauty", "dropper bottle", "cosmetics", "product"],
    category: "Commerce",
    sub: "Product types",
    parts: [L(rr(11, 18, 26, 26, 7)), D(pill(19.5, 3, 9, 11)), D(rr(16, 11, 16, 8, 2.5)), D(pill(17, 28.5, 14))],
  },
]
