import type { CSSProperties, ReactNode } from "react"
import { cx } from "../lib/cx.ts"

/**
 * An endless band. The children render twice (the copy is hidden from screen readers) and slide
 * with a CSS loop, so it works in a server component and in a Remotion still.
 * Under reduced motion the band stands still.
 */
export function Marquee({
  children,
  seconds = 40,
  reverse = false,
  pauseOnHover = true,
  fade = true,
  gap = 1.5,
  className,
}: {
  children: ReactNode
  /** One full loop, in seconds. */
  seconds?: number
  reverse?: boolean
  pauseOnHover?: boolean
  /** Fade the ends into the ground. */
  fade?: boolean
  /** Space between items, in rem. */
  gap?: number
  className?: string
}) {
  const track = cx(
    "flex w-max shrink-0 items-center",
    reverse ? "motion-safe:animate-marquee-reverse" : "motion-safe:animate-marquee",
    pauseOnHover && "group-hover:[animation-play-state:paused]"
  )
  return (
    <div
      className={cx("group flex overflow-hidden", fade && "[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]", className)}
      style={{ "--marquee-duration": `${seconds}s` } as CSSProperties}
    >
      <div className={track}>
        {/* Both copies pad their end by the gap, so the seam matches the gaps and -50% loops cleanly. */}
        <div className="flex shrink-0 items-center" style={{ gap: `${gap}rem`, paddingRight: `${gap}rem` }}>
          {children}
        </div>
        <div aria-hidden className="flex shrink-0 items-center" style={{ gap: `${gap}rem`, paddingRight: `${gap}rem` }}>
          {children}
        </div>
      </div>
    </div>
  )
}

export type Logo = { src: string; alt: string; width?: number; height?: number }

/** Customer logos in one grey tone, on a Marquee. */
export function LogoMarquee({ logos, seconds = 50, className }: { logos: Logo[]; seconds?: number; className?: string }) {
  return (
    <Marquee seconds={seconds} gap={3.5} className={className}>
      {logos.map((l) => (
        <img
          key={l.src}
          src={l.src}
          alt={l.alt}
          width={l.width}
          height={l.height ?? 32}
          loading="lazy"
          className="h-8 w-auto opacity-60 grayscale transition-opacity hover:opacity-100"
        />
      ))}
    </Marquee>
  )
}
