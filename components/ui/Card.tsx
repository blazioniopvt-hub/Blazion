import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { variant?: "default" | "glass" }
>(({ className, variant = "default", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-card border-0 transition-all duration-300",
      variant === "default" && "bg-surface-high",
      variant === "glass" && "bg-surface-variant backdrop-blur-md relative overflow-hidden",
      "hover:-translate-y-1 hover:amber-shadow hover:bg-surface-lowest cursor-pointer group",
      className
    )}
    {...props}
  >
    {variant === "glass" && (
      <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none mix-blend-overlay"></div>
    )}
    {props.children}
  </div>
))
Card.displayName = "Card"

export { Card }
