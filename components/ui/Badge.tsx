import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "live" | "comingSoon" | "category"
}

function Badge({ className, variant = "category", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
        {
          "bg-primary/20 text-primary border border-primary/30 shadow-[0_0_10px_rgba(249,115,22,0.3)]": variant === "live",
          "bg-surface-highest text-text-muted border border-surface-highest border-dashed": variant === "comingSoon",
          "bg-accent/10 text-accent border border-accent/20": variant === "category",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
