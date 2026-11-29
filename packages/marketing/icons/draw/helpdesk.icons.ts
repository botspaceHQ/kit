// Helpdesk: tags, mentions, priority, routing, waiting and the widget. Rules: icons/README.md.
import { D, DS, L, ci, dot, pill, rr, star, type Icon } from "./kit.ts"

const bubble = "M12 5h24a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8H21l-8.6 6.9c-1.3 1-3.1.1-3.1-1.5v-5.6A8 8 0 0 1 4 27V13a8 8 0 0 1 8-8z"
const square = rr(4, 4, 40, 40, 10)

export const icons: Icon[] = [
  {
    id: "hashtag",
    name: "Tag",
    tags: ["hashtag", "label", "topic", "category", "conversation tag"],
    category: "Support & AI",
    sub: "Helpdesk",
    parts: [L(square), DS("M20.25 13 17.75 35M30.25 13l-2.5 22M13 19.5h22M13 28.5h22", 4.5)],
  },
  {
    id: "mention",
    name: "Mention",
    tags: ["at", "@", "tag a teammate", "notify", "internal note"],
    category: "Support & AI",
    sub: "Helpdesk",
    parts: [L(ci(24, 24, 21)), DS("M29.5 18.5v7.25a3.75 3.75 0 0 0 7.5 0V24a13 13 0 1 0-5 10.25", 4.5), DS(ci(24, 24, 5.5), 4.5)],
  },
  {
    id: "priority",
    name: "Priority",
    tags: ["urgent", "high priority", "escalate", "importance", "sla"],
    category: "Support & AI",
    sub: "Helpdesk",
    parts: [L(square), DS("M15 23l9-9 9 9M15 34l9-9 9 9", 5)],
  },
  {
    id: "hourglass",
    name: "Waiting",
    tags: ["hourglass", "sla", "pending", "wait time", "timer", "loading"],
    category: "Time & places",
    sub: "Time & dates",
    parts: [
      L("M13 9h22v4.5c0 4.4-3.4 8-7.5 10.5 4.1 2.5 7.5 6.1 7.5 10.5V39H13v-4.5c0-4.4 3.4-8 7.5-10.5C16.4 21.5 13 17.9 13 13.5z"),
      D(pill(9, 4, 30, 6)),
      D(pill(9, 38, 30, 6)),
      D("M18.5 15h11c-.8 2-2.8 3.6-5.5 5-2.7-1.4-4.7-3-5.5-5z", 1.5),
      D("M17.5 34.5c.5-3.4 3.3-5.7 6.5-7 3.2 1.3 6 3.6 6.5 7z", 1.5),
    ],
  },
  {
    id: "snooze",
    name: "Snooze",
    tags: ["later", "remind me", "pause", "sleep", "follow up"],
    category: "Support & AI",
    sub: "Helpdesk",
    parts: [L(ci(24, 24, 21)), DS("M17 17h14L17 31h14", 5)],
  },
  {
    id: "routing",
    name: "Routing",
    tags: ["route", "assign", "split", "rules", "distribute", "round robin"],
    category: "Support & AI",
    sub: "Helpdesk",
    parts: [L(square), DS("M24 35V24l-10-10M24 24l10-10M14 20v-6h6M28 14h6v6", 5)],
  },
  {
    id: "chat-widget",
    name: "Chat widget",
    tags: ["live chat", "launcher", "website", "bubble", "messenger"],
    category: "Support & AI",
    sub: "Helpdesk",
    parts: [L(ci(24, 24, 21)), D("M17.5 14h13a4.5 4.5 0 0 1 4.5 4.5v7a4.5 4.5 0 0 1-4.5 4.5H25l-5.4 4.1c-.9.7-2.1 0-2.1-1V30A4.5 4.5 0 0 1 13 25.5v-7a4.5 4.5 0 0 1 4.5-4.5z")],
  },
  {
    id: "feedback",
    name: "Feedback",
    tags: ["rating", "csat", "review", "survey", "star"],
    category: "Support & AI",
    sub: "Helpdesk",
    parts: [L(bubble), D(star(24, 20.5, 9, 4.3), 2.5)],
  },
  {
    id: "faq",
    name: "FAQ",
    tags: ["question", "help", "ask", "knowledge", "answers"],
    category: "Support & AI",
    sub: "Helpdesk",
    parts: [L(bubble), DS("M19.5 15.5a4.5 4.5 0 1 1 7 3.7c-1.6 1.1-2.5 2-2.5 3.6", 5), D(dot(24, 28.6, 3))],
  },
  {
    id: "block",
    name: "Block",
    tags: ["ban", "spam", "blocked", "stop", "not allowed"],
    category: "Interface",
    sub: "Status & feedback",
    parts: [L(ci(24, 24, 21)), DS("M15.5 32.5l17-17", 6)],
  },
  {
    id: "board",
    name: "Board",
    tags: ["kanban", "pipeline", "stages", "columns", "ticket view"],
    category: "Interface",
    sub: "Layout",
    parts: [L(square), D(pill(10.5, 11, 7, 20)), D(pill(20.5, 11, 7, 26)), D(pill(30.5, 11, 7, 14))],
  },
]
