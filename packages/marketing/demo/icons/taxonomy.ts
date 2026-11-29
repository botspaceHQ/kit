// Categories and search tags for the icon library. Each icon gets one category and subcategory
// (first matching rule wins, so specific rules come first) and tags from every rule it matches
// plus synonyms. Edit freely: `npm run catalog` rebuilds icons/catalog.json.

export type Rule = { category: string; sub: string; words: string[]; tags?: string[] }

export const rules: Rule[] = [
  // Commerce
  { category: "Commerce", sub: "Cart & checkout", words: ["cart", "basket", "checkout", "trolley"], tags: ["buy", "purchase", "order", "abandoned cart"] },
  { category: "Commerce", sub: "Shopping", words: ["shopping", "shop", "store", "bag", "boutique", "mall", "buy"], tags: ["ecommerce", "retail", "storefront"] },
  { category: "Commerce", sub: "Products & catalogue", words: ["product", "catalog", "catalogue", "barcode", "qr", "tag", "label", "price", "sku", "inventory"], tags: ["merchandise", "listing", "item"] },
  { category: "Commerce", sub: "Discounts & offers", words: ["discount", "sale", "coupon", "voucher", "percent", "offer", "deal", "gift", "promo"], tags: ["promotion", "campaign", "marketing"] },
  { category: "Commerce", sub: "Shipping & delivery", words: ["delivery", "shipping", "ship", "truck", "package", "parcel", "box", "courier", "shipped", "warehouse", "return", "pickup"], tags: ["logistics", "fulfilment", "order tracking", "cod"] },
  // Money
  { category: "Money", sub: "Payments", words: ["payment", "pay", "card", "credit", "debit", "wallet", "pos", "terminal", "upi", "transaction", "receipt", "invoice", "bill"], tags: ["checkout", "billing", "finance"] },
  { category: "Money", sub: "Currency & banking", words: ["money", "cash", "coin", "coins", "dollar", "rupee", "euro", "pound", "currency", "bank", "safe", "piggy", "banknote"], tags: ["finance", "revenue", "earnings"] },
  { category: "Money", sub: "Charts & analytics", words: ["chart", "graph", "analytics", "statistics", "stats", "report", "growth", "trend", "dashboard", "kpi", "sales", "pie", "bar", "combo"], tags: ["data", "metrics", "insights", "performance"] },
  // Communication
  { category: "Communication", sub: "Chat & messaging", words: ["chat", "message", "messages", "messaging", "bubble", "comment", "comments", "speech", "conversation", "sms", "talk", "reply", "typing"], tags: ["conversation", "support", "inbox", "dm"] },
  { category: "Communication", sub: "Email", words: ["email", "mail", "envelope", "inbox", "outbox", "newsletter", "letter"], tags: ["message", "campaign", "contact"] },
  { category: "Communication", sub: "Calls & voice", words: ["phone", "call", "telephone", "voice", "microphone", "mic", "headset", "headphones", "voicemail", "ringing"], tags: ["support", "call centre", "audio"] },
  { category: "Communication", sub: "Notifications & alerts", words: ["notification", "bell", "alarm", "alert", "megaphone", "announcement", "broadcast", "loudspeaker", "siren"], tags: ["broadcast", "reminder", "ping"] },
  { category: "Communication", sub: "Social & brands", words: ["facebook", "instagram", "whatsapp", "twitter", "x", "linkedin", "youtube", "tiktok", "telegram", "messenger", "google", "apple", "microsoft", "github", "shopify", "slack", "discord", "pinterest", "snapchat", "reddit", "logo", "share", "like", "heart", "follow"], tags: ["social media", "channel", "brand logo"] },
  // Support & AI
  { category: "Support & AI", sub: "Customer support", words: ["support", "help", "helpdesk", "customer", "service", "ticket", "faq", "question", "info", "assistance", "lifebuoy", "handshake"], tags: ["resolution", "helpdesk", "care"] },
  { category: "Support & AI", sub: "AI & automation", words: ["ai", "robot", "bot", "chatbot", "brain", "sparkle", "sparkling", "magic", "wand", "automation", "automatic", "neural", "artificial", "intelligence", "sparkles"], tags: ["ai agent", "automation", "assistant", "smart"] },
  // People
  { category: "People", sub: "Users & profiles", words: ["user", "users", "person", "people", "profile", "account", "avatar", "contact", "contacts", "member", "team", "group", "customer", "male", "female", "man", "woman", "admin"], tags: ["audience", "customer", "crm"] },
  { category: "People", sub: "Hands & gestures", words: ["hand", "hands", "thumbs", "finger", "fist", "wave", "clap", "ok", "palm", "point", "touch", "tap", "swipe"], tags: ["gesture", "interaction"] },
  { category: "People", sub: "Emotions & emoji", words: ["smile", "smiling", "happy", "sad", "angry", "emoji", "face", "laugh", "wink", "cry", "love", "star"], tags: ["feedback", "sentiment", "rating", "csat"] },
  // Interface
  { category: "Interface", sub: "Arrows & navigation", words: ["arrow", "arrows", "chevron", "back", "forward", "next", "previous", "left", "right", "up", "down", "expand", "collapse", "direction", "drop", "redo", "undo", "refresh", "reset", "return", "change", "sync", "rotate", "exchange"], tags: ["navigation", "direction", "ui"] },
  { category: "Interface", sub: "Actions", words: ["add", "plus", "minus", "remove", "delete", "trash", "bin", "edit", "pencil", "pen", "copy", "paste", "cut", "save", "download", "upload", "export", "import", "send", "search", "zoom", "filter", "sort", "select", "cursor", "close", "cancel", "check", "done", "logout", "login", "exit", "enter", "print", "attach", "link", "pin"], tags: ["action", "button", "ui"] },
  { category: "Interface", sub: "Menus & layout", words: ["menu", "hamburger", "grid", "list", "layout", "sidebar", "dashboard", "window", "tab", "tabs", "columns", "rows", "table", "toggle", "switch", "slider", "dots", "more", "circled", "home", "macos", "spinner", "loading", "loader", "rhombus", "infinity"], tags: ["ui", "navigation", "app"] },
  { category: "Interface", sub: "Status & feedback", words: ["checkmark", "mark", "ok", "error", "warning", "info", "about", "attention", "exclamation", "success", "fail", "failed", "pending", "verified", "approved", "badge", "progress"], tags: ["status", "state", "validation"] },
  { category: "Interface", sub: "Settings & tools", words: ["settings", "gear", "cog", "tools", "tool", "wrench", "spanner", "hammer", "screwdriver", "options", "preferences", "configure", "sliders", "control", "agile"], tags: ["configuration", "setup", "admin"] },
  // Security
  { category: "Security", sub: "Security & privacy", words: ["lock", "unlock", "locked", "key", "password", "shield", "protect", "security", "secure", "privacy", "fingerprint", "otp", "safe", "guard", "verified", "eye", "hide", "visible", "invisible"], tags: ["auth", "login", "trust", "privacy"] },
  // Content & files
  { category: "Files & content", sub: "Files & documents", words: ["file", "files", "document", "documents", "doc", "pdf", "folder", "folders", "page", "paper", "note", "notes", "clipboard", "archive", "zip", "csv", "excel", "word", "sheet", "contract", "get", "quote"], tags: ["document", "attachment", "export"] },
  { category: "Files & content", sub: "Text & editing", words: ["text", "font", "type", "typography", "bold", "italic", "underline", "align", "paragraph", "heading", "format", "line", "brush", "paint", "palette", "color", "colour", "eraser", "crop", "layers"], tags: ["editor", "writing", "design"] },
  { category: "Files & content", sub: "Media", words: ["image", "photo", "picture", "gallery", "camera", "video", "film", "movie", "play", "pause", "stop", "music", "audio", "wave", "sound", "volume", "speaker", "record", "mute", "playlist", "podcast", "live", "stream"], tags: ["media", "content", "creative"] },
  { category: "Files & content", sub: "Bookmarks & saved", words: ["bookmark", "bookmarks", "favorite", "favourite", "saved", "flag", "ribbon", "award", "trophy", "medal", "crown"], tags: ["saved", "reward", "loyalty"] },
  // Time & places
  { category: "Time & places", sub: "Time & dates", words: ["clock", "time", "timer", "stopwatch", "hourglass", "calendar", "date", "schedule", "history", "watch", "today", "event", "deadline"], tags: ["schedule", "sla", "reminder", "booking"] },
  { category: "Time & places", sub: "Location & maps", words: ["location", "map", "marker", "place", "pin", "gps", "address", "navigation", "compass", "globe", "world", "earth", "route", "region", "country", "city", "building", "office"], tags: ["address", "delivery", "local", "store locator"] },
  // Devices & tech
  { category: "Devices & tech", sub: "Devices", words: ["iphone", "phone", "mobile", "smartphone", "tablet", "ipad", "laptop", "computer", "desktop", "monitor", "screen", "tv", "keyboard", "mouse", "printer", "watch", "android", "device"], tags: ["hardware", "app", "mobile"] },
  { category: "Devices & tech", sub: "Web & code", words: ["code", "api", "html", "css", "javascript", "browser", "web", "website", "internet", "www", "server", "database", "cloud", "wifi", "network", "bug", "terminal", "console", "plugin", "integration", "webhook", "edge", "chrome", "safari", "firefox"], tags: ["developer", "integration", "tech"] },
  { category: "Devices & tech", sub: "Power & connectivity", words: ["battery", "power", "plug", "charging", "bluetooth", "signal", "antenna", "usb", "cable", "energy", "electricity", "lightning", "flash"], tags: ["hardware", "connection"] },
  // World
  { category: "World", sub: "Weather & nature", words: ["sun", "moon", "cloud", "rain", "snow", "storm", "wind", "weather", "temperature", "thermometer", "hygrometer", "dew", "humidity", "leaf", "tree", "plant", "flower", "water", "fire", "mountain", "sea", "nature"], tags: ["weather", "season", "outdoors"] },
  { category: "World", sub: "Animals", words: ["cat", "dog", "bird", "fish", "animal", "pet", "paw", "horse", "cow", "bear", "rabbit", "butterfly", "bee", "demon", "dragon", "unicorn"], tags: ["pets", "creature"] },
  { category: "World", sub: "Food & drink", words: ["food", "coffee", "tea", "cup", "drink", "pizza", "burger", "cake", "fruit", "apple", "restaurant", "fork", "knife", "spoon", "wine", "beer", "bottle", "meal", "kitchen", "cooking"], tags: ["restaurant", "f&b", "grocery"] },
  { category: "World", sub: "Fashion & beauty", words: ["shirt", "tshirt", "dress", "shoe", "shoes", "sneakers", "jacket", "hat", "glasses", "sunglasses", "lipstick", "perfume", "makeup", "jewelry", "ring", "necklace", "watch", "handbag", "fashion", "clothes", "beauty"], tags: ["d2c", "apparel", "cosmetics"] },
  { category: "World", sub: "Health & fitness", words: ["health", "medical", "hospital", "doctor", "pill", "medicine", "heartbeat", "pulse", "fitness", "gym", "dumbbell", "yoga", "run", "activity", "first", "aid", "stethoscope"], tags: ["wellness", "healthcare"] },
  { category: "World", sub: "Home & household", words: ["home", "house", "sofa", "bed", "lamp", "furniture", "door", "key", "chair", "bath", "shower", "washing", "household"], tags: ["household", "home decor"] },
  { category: "World", sub: "Travel & transport", words: ["car", "bus", "train", "plane", "airplane", "flight", "bike", "bicycle", "scooter", "taxi", "travel", "luggage", "suitcase", "passport", "ticket", "hotel", "rocket"], tags: ["travel", "transport", "trip"] },
  { category: "World", sub: "Work & business", words: ["briefcase", "business", "office", "work", "meeting", "presentation", "strategy", "target", "goal", "idea", "bulb", "lightbulb", "commercial", "handshake", "deal", "company", "agreement", "sign"], tags: ["b2b", "corporate", "strategy"] },
  // Shapes
  { category: "Shapes & symbols", sub: "Shapes & symbols", words: ["circle", "square", "triangle", "rhombus", "filled", "shape", "dot", "hexagon", "polygon", "math", "number", "letter", "alphabet", "hashtag", "at", "percent", "infinity", "asterisk"], tags: ["symbol", "geometry"] },
]

/** Extra words people search for. Keys are words in an icon name. */
export const synonyms: Record<string, string[]> = {
  cart: ["trolley", "basket"],
  bag: ["shopping bag", "tote"],
  truck: ["delivery", "lorry", "van"],
  box: ["package", "parcel", "carton"],
  chat: ["message", "conversation", "dm"],
  mail: ["email", "envelope"],
  email: ["mail", "envelope"],
  trash: ["delete", "bin", "remove"],
  delete: ["trash", "bin", "remove"],
  gear: ["settings", "cog", "preferences"],
  person: ["user", "profile", "account"],
  user: ["person", "profile", "account"],
  marker: ["pin", "location"],
  edit: ["pencil", "write", "modify"],
  pencil: ["edit", "write"],
  bell: ["notification", "alert"],
  notification: ["bell", "alert"],
  check: ["tick", "done", "success"],
  plus: ["add", "new", "create"],
  search: ["find", "magnifier", "lookup"],
  sparkling: ["ai", "magic", "new"],
  robot: ["ai", "bot", "agent"],
  heart: ["like", "love", "favourite"],
  star: ["rating", "review", "favourite"],
  money: ["cash", "payment", "revenue"],
  card: ["credit card", "payment"],
  lock: ["secure", "private", "password"],
  clock: ["time", "hours", "sla"],
  calendar: ["date", "schedule", "booking"],
  home: ["house", "dashboard"],
  info: ["information", "about", "help"],
  help: ["support", "question", "faq"],
  logout: ["sign out", "exit"],
  reset: ["refresh", "restart"],
}
