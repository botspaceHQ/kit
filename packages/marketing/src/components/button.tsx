import type { ComponentProps, ReactNode } from "react"
import { cx } from "../lib/cx.ts"

type Variant = "primary" | "inverse" | "outline" | "ghost"
type Size = "md" | "lg"

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-slate-800",
  inverse: "bg-white text-ink hover:bg-slate-100",
  outline: "border border-current/25 hover:bg-current/5",
  ghost: "hover:bg-current/5",
}
const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
}

export type ButtonProps = {
  variant?: Variant
  size?: Size
  /** Renders an <a> when set. */
  href?: string
  className?: string
  children?: ReactNode
} & Omit<ComponentProps<"a"> & ComponentProps<"button">, "ref">

export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-pill font-sans font-semibold whitespace-nowrap transition-colors duration-150 ease-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"

/** Pill button. Primary is ink. Use `inverse` on ink grounds. */
export function Button({ variant = "primary", size = "md", href, className, ...props }: ButtonProps) {
  const cls = cx(buttonBase, variants[variant], sizes[size], className)
  if (href) return <a href={href} className={cls} {...(props as ComponentProps<"a">)} />
  return <button type="button" className={cls} {...(props as ComponentProps<"button">)} />
}

/**
 * The hero call to action. Its ground walks through the six accent containers; the text stays ink.
 * Use it once, in the hero only. Under reduced motion it rests on the first accent.
 */
export function CycleButton({ size = "lg", href, className, ...props }: Omit<ButtonProps, "variant">) {
  const cls = cx(buttonBase, sizes[size], "bg-blue-container text-ink motion-safe:animate-cycle hover:brightness-95", className)
  if (href) return <a href={href} className={cls} {...(props as ComponentProps<"a">)} />
  return <button type="button" className={cls} {...(props as ComponentProps<"button">)} />
}
