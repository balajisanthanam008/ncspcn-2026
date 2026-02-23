import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ModernButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

const ModernButton = forwardRef<HTMLButtonElement, ModernButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 overflow-hidden",
          "after:absolute after:inset-0 after:rounded-lg after:bg-gradient-to-r after:opacity-0 after:transition-opacity after:duration-300",
          "hover:after:opacity-100 hover:shadow-lg active:scale-95",
          size === "sm" && "text-xs px-3 py-1.5",
          size === "md" && "text-sm px-4 py-2",
          size === "lg" && "text-base px-6 py-3",
          variant === "primary" && "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md after:from-blue-500 after:to-blue-400 hover:shadow-blue-500/30",
          variant === "secondary" && "bg-gradient-to-r from-slate-800 to-slate-700 text-white shadow-md after:from-slate-700 after:to-slate-600 hover:shadow-slate-700/30",
          variant === "outline" && "bg-transparent border border-blue-600 text-blue-400 after:from-blue-900/20 after:to-blue-800/20 hover:text-blue-300 hover:border-blue-500",
          className
        )}
        {...props}
      >
        <span className="relative z-10">{children}</span>
      </button>
    );
  }
);

ModernButton.displayName = "ModernButton";

export { ModernButton };
