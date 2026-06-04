"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Crown, History, Home, User } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/history", label: "History", icon: History },
  { href: "/subscription", label: "Premium", icon: Crown },
  { href: "/profile", label: "Profile", icon: User },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  const hideOnChat = pathname.startsWith("/chat/");

  if (hideOnChat) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 px-3 pb-[max(0.35rem,env(safe-area-inset-bottom))] pt-2">
      <div className="mx-auto max-w-lg rounded-2xl border border-white/[0.08] bg-[#0c0c0f]/90 p-1.5 shadow-[0_-8px_40px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
        <div className="flex items-stretch justify-around">
          {items.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "relative flex min-w-[4.25rem] flex-1 flex-col items-center gap-1 rounded-xl px-2 py-2.5 transition-colors",
                  active ? "text-gold" : "text-zinc-500"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-xl bg-gold/10 ring-1 ring-gold/20"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon
                  className={cn(
                    "relative z-10 h-5 w-5 transition-transform",
                    active && "scale-110 drop-shadow-[0_0_10px_#c9a96299]"
                  )}
                />
                <span
                  className={cn(
                    "relative z-10 text-[10px] font-semibold tracking-wide",
                    active ? "text-gold" : "text-zinc-500"
                  )}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
