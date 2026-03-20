"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "purple" | "cyan";
  hover?: boolean;
}

export function GlowCard({
  children,
  className,
  glowColor = "purple",
  hover = true,
}: GlowCardProps) {
  const glowClass =
    glowColor === "cyan"
      ? "hover:shadow-glow-cyan hover:border-action/40"
      : "hover:shadow-glow hover:border-primary/40";

  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "relative rounded-2xl border border-white/5 bg-surface p-6 shadow-card transition-all duration-300",
        hover && glowClass,
        className
      )}
    >
      {children}
    </motion.div>
  );
}
