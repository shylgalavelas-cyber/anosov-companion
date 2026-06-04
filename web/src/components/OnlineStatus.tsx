"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { getOnlineLabel, type OnlineStatus } from "@/lib/characters";

const dotColor: Record<OnlineStatus, string> = {
  online: "bg-emerald-400",
  away: "bg-amber-400",
  offline: "bg-zinc-500",
};

const glowColor: Record<OnlineStatus, string> = {
  online: "shadow-[0_0_8px_rgba(52,211,153,0.8)]",
  away: "shadow-[0_0_8px_rgba(251,191,36,0.6)]",
  offline: "",
};

export function OnlineStatusBadge({
  status,
  subtitle,
  size = "sm",
  className,
}: {
  status: OnlineStatus;
  subtitle?: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const label = getOnlineLabel(status);

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-2.5 py-1 backdrop-blur-md",
        size === "md" && "px-3 py-1.5",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        {status === "online" && (
          <motion.span
            className={cn("absolute inset-0 rounded-full", dotColor.online, glowColor.online)}
            animate={{ scale: [1, 1.8, 1], opacity: [0.9, 0, 0.9] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <span
          className={cn(
            "relative h-2 w-2 rounded-full",
            dotColor[status],
            status === "online" && glowColor.online
          )}
        />
      </span>
      <span
        className={cn(
          "font-medium text-zinc-200",
          size === "sm" ? "text-[10px] uppercase tracking-wider" : "text-xs"
        )}
      >
        {label}
      </span>
      {subtitle && (
        <span className="text-[10px] text-zinc-500">· {subtitle}</span>
      )}
    </div>
  );
}
