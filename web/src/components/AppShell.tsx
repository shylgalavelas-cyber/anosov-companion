"use client";

import { motion } from "framer-motion";
import { BottomNav } from "./BottomNav";
import { TelegramProvider } from "@/providers/TelegramProvider";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <TelegramProvider>
      <div className="relative min-h-dvh overflow-x-hidden bg-[#08080a] text-zinc-100">
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <motion.div
            className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-gold/[0.08] blur-[110px]"
            animate={{ opacity: [0.5, 0.85, 0.5], scale: [1, 1.08, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-[#6B8CFF]/[0.07] blur-[100px]"
            animate={{ opacity: [0.4, 0.7, 0.4], x: [0, 12, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.03]" />
        </div>
        <main className="relative mx-auto min-h-dvh max-w-lg pb-28">{children}</main>
        <BottomNav />
      </div>
    </TelegramProvider>
  );
}
