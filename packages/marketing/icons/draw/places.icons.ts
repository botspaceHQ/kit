// Places, weather, transport and products. Round-2 patterns: dark roof on a light house, dark sun
// behind a light cloud, dark windows and wheels on a light car, a garment split down its seam.
import { D, DS, L, ci, rr, type Icon } from "./kit.ts"

/** Three puffs on a flat base; dy moves it down. */
const cloud = (dy = 0) => [L(ci(13, 29 + dy, 9)), L(ci(24, 20 + dy, 12)), L(ci(35, 28 + dy, 10)), L(rr(13, 24 + dy, 22, 14, 0))]

export const icons: Icon[] = [
  {
    id: "home",
    name: "Home",
    tags: ["house", "homepage", "start", "address"],
    category: "Time & places",
    sub: "Places",
    parts: [L("M24 8 41 22v18a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V22z", 2), DS("M4.5 22.5 24 5.5l19.5 17", 6), D("M19 44V34a5 5 0 0 1 10 0v10z")],
    badges: { check: { name: "Delivered home", tags: ["delivered", "address confirmed"] }, heart: { name: "Home favourite", tags: ["saved address"] } },
  },
  {
    id: "cloud",
    name: "Cloud",
    tags: ["sync", "storage", "online", "backup"],
    category: "Devices & tech",
    sub: "Cloud",
    parts: [...cloud(), D("M13 38a9 9 0 1 1 8.6-11.7A9 9 0 0 1 22 29v9z")],
    badges: { up: { name: "Upload", tags: ["upload", "import"] }, down: { name: "Download", tags: ["download", "export"] }, check: { name: "Synced", tags: ["saved", "backed up"] } },
  },
  {
    id: "partly-cloudy",
    name: "Partly cloudy",
    tags: ["weather", "sun", "cloud", "forecast"],
    category: "World",
    sub: "Weather",
    parts: [D(ci(31, 14, 10)), ...cloud(4)],
  },
  {
    id: "car",
    name: "Car",
    tags: ["vehicle", "drive", "transport", "pickup"],
    category: "Commerce",
    sub: "Delivery",
    parts: [
      L("M11 23l3.6-9.4A6 6 0 0 1 20.2 9.8h7.6a6 6 0 0 1 5.6 3.8L37 23z"),
      L(rr(4, 21, 40, 16, 6)),
      D("M16.6 21l2.3-6a2.5 2.5 0 0 1 2.3-1.6h1.8V21zM26 21v-7.6h.8a2.5 2.5 0 0 1 2.3 1.6l2.3 6z"),
      D(ci(13.5, 38, 5.5)),
      D(ci(34.5, 38, 5.5)),
    ],
  },
  {
    id: "coffee-cup",
    name: "Coffee to go",
    tags: ["drink", "takeaway", "cafe", "beverage", "food"],
    category: "Commerce",
    sub: "Products",
    parts: [L("M11 15h26l-2.6 25.3A4 4 0 0 1 30.4 44H17.6a4 4 0 0 1-4-3.7z"), D("M11.94 24h24.12l-.94 9H12.88z"), D(rr(8, 9, 32, 7, 3)), L(rr(16, 4, 16, 6, 2.5))],
  },
  {
    id: "t-shirt",
    name: "T-shirt",
    tags: ["clothing", "apparel", "fashion", "tee", "product"],
    category: "Commerce",
    sub: "Products",
    parts: [
      L("M17 5 6.4 9.2A4 4 0 0 0 4 13v9h8v18a4 4 0 0 0 4 4h16a4 4 0 0 0 4-4V22h8v-9a4 4 0 0 0-2.4-3.8L31 5c-1 3-3.8 5-7 5s-6-2-7-5z", 1),
      D("M24 10c3.2 0 6-2 7-5l10.6 4.2A4 4 0 0 1 44 13v9h-8v18a4 4 0 0 1-4 4h-8z", 1),
    ],
  },
]
