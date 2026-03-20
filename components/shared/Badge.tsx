"use client";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "purple" | "cyan" | "green" | "default";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    purple: "bg-primary/20 text-primary-light border-primary/30",
    cyan: "bg-action/10 text-action border-action/30",
    green: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    default: "bg-white/5 text-text-muted border-white/10",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
