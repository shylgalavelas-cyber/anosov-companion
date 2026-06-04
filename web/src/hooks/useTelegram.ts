"use client";

import { useEffect, useState } from "react";

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  language_code?: string;
}

export function useTelegram() {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<TelegramUser | null>(null);
  const [colorScheme, setColorScheme] = useState<"light" | "dark">("dark");
  const [isTelegram, setIsTelegram] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function init() {
      try {
        const { default: WebApp } = await import("@twa-dev/sdk");

        WebApp.ready();
        WebApp.expand();
        WebApp.setHeaderColor("#08080a");
        WebApp.setBackgroundColor("#08080a");

        if (mounted) {
          setIsTelegram(Boolean(WebApp.initData));
          setColorScheme(WebApp.colorScheme === "light" ? "light" : "dark");
          const tgUser = WebApp.initDataUnsafe.user;
          if (tgUser) {
            setUser({
              id: tgUser.id,
              first_name: tgUser.first_name,
              last_name: tgUser.last_name,
              username: tgUser.username,
              photo_url: tgUser.photo_url,
              language_code: tgUser.language_code,
            });
          }
          setReady(true);
        }
      } catch {
        if (mounted) {
          setReady(true);
          setUser({
            id: 0,
            first_name: "Гость",
            username: "guest",
          });
        }
      }
    }

    init();
    return () => {
      mounted = false;
    };
  }, []);

  return { ready, user, colorScheme, isTelegram };
}
