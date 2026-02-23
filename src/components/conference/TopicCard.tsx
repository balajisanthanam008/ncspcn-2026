import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GlassCard } from "./GlassCard";

interface TopicCardProps {
  title: string;
  icon: ReactNode;
  className?: string;
}

export function TopicCard({ title, icon, className }: TopicCardProps) {
  return (
    <GlassCard className={cn("h-full", className)}>
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="text-blue-400 group-hover:text-blue-300 transition-colors duration-300 transform group-hover:scale-110">
          {icon}
        </div>
        <p className="font-medium group-hover:text-blue-100 transition-colors duration-300">{title}</p>
      </div>
    </GlassCard>
  );
}
