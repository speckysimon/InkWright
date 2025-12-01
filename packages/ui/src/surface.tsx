import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./utils";

interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "base" | "elevated" | "overlay";
  children: ReactNode;
}

const toneMap: Record<NonNullable<SurfaceProps["tone"]>, string> = {
  base: "bg-[var(--ink-surface-background)]",
  elevated: "bg-[var(--ink-surface-elevated)]",
  overlay: "bg-[var(--ink-surface-overlay)]",
};

export const Surface = ({ tone = "base", className, ...props }: SurfaceProps) => (
  <div
    className={cn(
      "rounded-[var(--ink-radius-md)] text-[var(--ink-text-primary)]",
      toneMap[tone],
      className,
    )}
    {...props}
  />
);
