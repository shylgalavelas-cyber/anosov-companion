"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useTelegram, type TelegramUser } from "@/hooks/useTelegram";

interface TelegramContextValue {
  ready: boolean;
  user: TelegramUser | null;
  isTelegram: boolean;
}

const TelegramContext = createContext<TelegramContextValue | null>(null);

export function TelegramProvider({ children }: { children: ReactNode }) {
  const value = useTelegram();
  return (
    <TelegramContext.Provider value={value}>{children}</TelegramContext.Provider>
  );
}

export function useTelegramContext() {
  const ctx = useContext(TelegramContext);
  if (!ctx) {
    throw new Error("useTelegramContext must be used within TelegramProvider");
  }
  return ctx;
}
