import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function GlassCard({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "rounded-2xl border border-white/[0.08] bg-white/[0.04] backdrop-blur-xl",
        "shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-all duration-300",
        onClick &&
          "cursor-pointer text-left hover:border-gold/30 hover:bg-white/[0.06] active:scale-[0.98]",
        className
      )}
    >
      {children}
    </Comp>
  );
}
