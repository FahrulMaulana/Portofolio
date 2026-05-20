import * as React from "react";
import { cn } from "@/lib/utils";

interface AuroraButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: React.ReactNode;
  glowClassName?: string;
}

export function AuroraButton({
  className,
  children,
  glowClassName,
  ...props
}: AuroraButtonProps) {
  return (
    <div className="relative">
      {/* Gradient border container */}
      <div
        className={cn(
          "absolute -inset-[2px] rounded-lg bg-gradient-to-r from-purple-500 via-cyan-300 to-emerald-400 opacity-75 blur-lg transition-all",
          "group-hover:opacity-100 group-hover:blur-xl",
          glowClassName
        )}
      />

      {/* Button */}
      <button
        className={cn(
          "relative rounded-lg bg-white/90 px-4 py-2",
          "text-white shadow-xl",
          "transition-all hover:bg-slate-100 dark:bg-slate-950/90 dark:text-slate-100 dark:hover:bg-slate-950/70",
          "group border border-slate-300/80 dark:border-slate-800",
          className
        )}
        {...props}
      >
        {children}
      </button>
    </div>
  );
}
