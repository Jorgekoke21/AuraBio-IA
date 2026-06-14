import type * as React from "react";
import { cn } from "@aurabio/ui/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "green" | "blue" | "gold" | "neutral" | "red";
};

const tones = {
  green: "bg-primary-fixed text-primary",
  blue: "bg-blue-50 text-science-blue",
  gold: "bg-accent-gold text-primary",
  neutral: "bg-surface-muted text-on-surface-variant",
  red: "bg-red-50 text-error",
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold", tones[tone], className)} {...props} />;
}
