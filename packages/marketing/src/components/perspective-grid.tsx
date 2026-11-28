"use client"

import { useEffect, useRef, type CSSProperties } from "react"
import { ink, sky } from "@botspace/tokens"
import { cx } from "../lib/cx.ts"
import { hueTiming } from "../lib/motion.ts"

export type PerspectiveGridProps = {
  /** Line colour. Brand sky. */
  lineColor?: string
  /** The surface the grid fades into, above the horizon and at the bottom. Brand ink. */
  fadeColor?: string
  lineOpacity?: number
  /** Where the bottom fade starts, in % of the height. */
  fadeBottom?: number
  /** Horizontal offset of the vertical lines, in px. */
  shiftX?: number
  /** Seconds for the rows to move one cell toward the viewer. */
  speed?: number
  lineWidth?: number
  /** CSS-style perspective distance, in px. */
  depth?: number
  /** Horizon line, in % of the height from the top. */
  horizon?: number
  /** Floor tilt, in degrees. */
  tilt?: number
  /** Cell size, in px. */
  cell?: number
  tabletBelow?: number
  horizonTablet?: number
  tiltTablet?: number
  cellTablet?: number
  mobileBelow?: number
  shiftXMobile?: number
  horizonMobile?: number
  tiltMobile?: number
  cellMobile?: number
  /** Turn off the row sweep and the hue drift. Reduced motion always does. */
  still?: boolean
  className?: string
  style?: CSSProperties
}

/**
 * The perspective grid floor, ported from the Framer draft. A 2D canvas: the lines are projected
 * and stroked in screen space, so nothing shimmers and far lines never drop out. Rows sweep toward
 * the viewer, the whole floor drifts through the hues once every HUE_DURATION seconds, it pauses
 * off-screen, and reduced motion draws one still frame.
 *
 * It fills its parent (absolute, inset 0). The parent holds imagery only, never copy.
 */
export function PerspectiveGrid({
  lineColor = sky,
  fadeColor = ink,
  lineOpacity = 0.45,
  fadeBottom = 82,
  shiftX = 30,
  speed = 1.6,
  lineWidth = 1,
  depth = 900,
  horizon = 30,
  tilt = 72,
  cell = 60,
  tabletBelow = 1200,
  horizonTablet = 30,
  tiltTablet = 70,
  cellTablet = 48,
  mobileBelow = 810,
  horizonMobile = 11,
  tiltMobile = 62,
  cellMobile = 26,
  shiftXMobile = 0,
  still = false,
  className,
  style,
}: PerspectiveGridProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fadeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!wrap || !canvas || !ctx) return

    let W = 0
    let H = 0
    let raf = 0
    let running = true
    let visible = true

    const isStatic = still || (typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches)

    function params() {
      if (W < mobileBelow) return { h: horizonMobile, t: tiltMobile, c: cellMobile, sx: shiftXMobile }
      if (W < tabletBelow) return { h: horizonTablet, t: tiltTablet, c: cellTablet, sx: shiftX }
      return { h: horizon, t: tilt, c: cell, sx: shiftX }
    }

    function fade(h: number) {
      return `linear-gradient(to bottom, ${fadeColor} 0%, ${fadeColor} ${h}%, transparent ${fadeBottom}%, ${fadeColor} 100%)`
    }

    function resize() {
      W = Math.max(1, wrap!.offsetWidth)
      H = Math.max(1, wrap!.offsetHeight)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = Math.round(W * dpr)
      canvas!.height = Math.round(H * dpr)
      canvas!.style.width = W + "px"
      canvas!.style.height = H + "px"
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (fadeRef.current) fadeRef.current.style.backgroundImage = fade(params().h)
    }

    function draw(now: number) {
      const { h, t, c, sx } = params()
      const horizonY = (H * h) / 100
      const ground = H - horizonY
      if (ground <= 4) return
      // The projection of a finite sheet, full width, pinned unscaled at the horizon and tilted by
      // rotateX(t) under perspective `depth`: the old CSS plane, stroked in screen space.
      const A = Math.cos((t * Math.PI) / 180)
      const B = Math.sin((t * Math.PI) / 180)
      const cx = W / 2
      const planeH = 2.7 * H

      ctx!.clearRect(0, 0, W, H)
      ctx!.strokeStyle = lineColor
      ctx!.lineWidth = lineWidth
      ctx!.globalAlpha = lineOpacity

      // How far down the plane before it leaves the screen or blows up.
      const G = H + 12 - horizonY
      const ypMax = Math.min((G * depth) / (A * depth + G * B), planeH, (0.98 * depth) / B)
      const mEnd = depth / (depth - ypMax * B)
      const yEnd = horizonY + ypMax * A * mEnd

      // Verticals: straight from their horizon position, down and outward.
      const half = Math.ceil((cx + c) / c)
      ctx!.beginPath()
      for (let m = -half; m <= half; m++) {
        const xv = cx + sx + c / 2 + m * c
        ctx!.moveTo(xv, horizonY)
        ctx!.lineTo(cx + (xv - cx) * mEnd, yEnd)
      }
      ctx!.stroke()

      // Horizontals: plane rows, sweeping with the animation offset.
      const o = isStatic ? 0 : ((now / 1000 / speed) % 1) * c
      ctx!.beginPath()
      for (let k = 0; k < 400; k++) {
        const yp = k * c - o
        if (yp < 0) continue
        if (yp > ypMax) break
        const m = depth / (depth - yp * B)
        const ys = horizonY + yp * A * m
        if (ys > H + 8) break
        ctx!.moveTo(cx - cx * m, ys)
        ctx!.lineTo(cx + (W - cx) * m, ys)
      }
      ctx!.stroke()
      ctx!.globalAlpha = 1
    }

    function loop(now: number) {
      if (!running) return
      if (visible) draw(now)
      raf = requestAnimationFrame(loop)
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (isStatic) draw(0)
    })
    ro.observe(wrap)
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true
    })
    io.observe(wrap)

    if (isStatic) draw(0)
    else raf = requestAnimationFrame(loop)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [
    lineColor,
    fadeColor,
    lineOpacity,
    fadeBottom,
    shiftX,
    speed,
    lineWidth,
    depth,
    horizon,
    tilt,
    cell,
    tabletBelow,
    horizonTablet,
    tiltTablet,
    cellTablet,
    mobileBelow,
    horizonMobile,
    tiltMobile,
    cellMobile,
    shiftXMobile,
    still,
  ])

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className={cx("pointer-events-none absolute inset-0 overflow-hidden", className)}
      style={{ backgroundColor: fadeColor, ...style }}
    >
      <canvas
        ref={canvasRef}
        className={cx("absolute inset-0 block", !still && "motion-safe:animate-hue")}
        style={{ "--hue-timing": hueTiming } as CSSProperties}
      />
      <div
        ref={fadeRef}
        className="absolute inset-0 z-[2]"
        style={{ backgroundImage: `linear-gradient(to bottom, ${fadeColor} 0%, ${fadeColor} ${horizon}%, transparent ${fadeBottom}%, ${fadeColor} 100%)` }}
      />
    </div>
  )
}
