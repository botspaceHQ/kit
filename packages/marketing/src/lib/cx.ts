/** Joins class names. No tailwind-merge: it mistakes text-display-* for a colour and drops classes. */
export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ")
}
