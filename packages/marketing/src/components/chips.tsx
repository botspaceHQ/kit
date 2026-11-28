import type { ReactNode } from "react"
import type { Status } from "@botspace/tokens"
import { cx } from "../lib/cx.ts"

const statusCls: Record<Status, string> = {
  success: "bg-status-success text-status-success-foreground",
  warning: "bg-status-warning text-status-warning-foreground",
  info: "bg-status-info text-status-info-foreground",
  danger: "bg-status-danger text-status-danger-foreground",
}

/** A status mark, such as "Resolved" or "Needs review". Status colours are for status only. */
export function StatusChip({ status, children, className }: { status: Status; children: ReactNode; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-chip px-2 py-0.5 text-xs font-semibold", statusCls[status], className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  )
}

/** A white chip that floats over product imagery, such as "+38% replies". Part of the image, not copy. */
export function StatChip({ icon, value, label, className }: { icon?: ReactNode; value: ReactNode; label?: ReactNode; className?: string }) {
  return (
    <div className={cx("inline-flex items-center gap-3 rounded-card bg-white px-4 py-3 text-ink shadow-[0_8px_30px_rgb(26_27_28/0.12)]", className)}>
      {icon && <span className="flex size-8 items-center justify-center rounded-full bg-slate-100">{icon}</span>}
      <span className="flex flex-col leading-tight">
        <span className="text-base font-semibold font-tabular">{value}</span>
        {label && <span className="text-xs opacity-70">{label}</span>}
      </span>
    </div>
  )
}
