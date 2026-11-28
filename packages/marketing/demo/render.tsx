import { useEffect, useState } from "react"
import type { Painting } from "@botspace/tokens"
import { scenes, type Ground, type SceneId } from "../src/index.ts"
import { paintingSrc } from "./paintings.ts"

/* ?render=<scene>&ground=<ground>&format=square|portrait&painting=<name>
   Renders one scene at 1080 px wide for scripts/export.ts, which sets window.__setT(t) per frame. */
declare global {
  interface Window {
    __setT?: (t: number) => Promise<void>
  }
}

export function RenderView() {
  const q = new URLSearchParams(location.search)
  const id = (q.get("render") as SceneId) || "support"
  const scene = scenes[id]
  const [t, setT] = useState(Number(q.get("t") ?? 1))
  useEffect(() => {
    window.__setT = (v) =>
      new Promise((resolve) => {
        setT(v)
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      })
  }, [])
  const Scene = scene.Component
  const painting = (q.get("painting") as Painting) || "flower-shop"
  return (
    <div id="render" style={{ width: id === "inbox" ? 1920 : 1080 }}>
      <Scene
        t={t}
        ground={(q.get("ground") as Ground) || scene.ground}
        painting={painting}
        paintingSrc={paintingSrc[painting]}
        format={q.get("format") === "portrait" ? "portrait" : "square"}
      />
    </div>
  )
}
