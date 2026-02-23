import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export function GlassCard({ children, className, hoverEffect = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative backdrop-blur-md bg-blue-950/20 border border-blue-900/50 rounded-xl p-6 shadow-lg",
        "before:absolute before:inset-0 before:rounded-xl before:bg-gradient-to-br before:from-blue-500/10 before:to-transparent before:opacity-0 before:transition-opacity",
        hoverEffect && "hover:shadow-blue-500/20 hover:border-blue-800/70 transition-all duration-300 group",
        hoverEffect && "hover:before:opacity-100",
        className
      )}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
