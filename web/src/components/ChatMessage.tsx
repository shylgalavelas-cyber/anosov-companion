"use client";

import { motion } from "framer-motion";
import type { ChatMessage as Message } from "@/lib/storage";
import { cn } from "@/lib/cn";

export function ChatMessageBubble({
  message,
  accent,
}: {
  message: Message;
  accent: string;
}) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[88%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed",
          isUser
            ? "rounded-br-md bg-gradient-to-br from-[#1c1c22] to-[#141418] text-zinc-100 ring-1 ring-white/10"
            : "rounded-bl-md border border-white/[0.06] bg-white/[0.04] text-zinc-200"
        )}
        style={
          !isUser
            ? { boxShadow: `inset 3px 0 0 0 ${accent}88` }
            : undefined
        }
      >
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
      </div>
    </motion.div>
  );
}
