"use client";

import { ExternalLink, Shield, Sparkles, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import { GlassCard } from "@/components/GlassCard";
import { useTelegramContext } from "@/providers/TelegramProvider";

export default function ProfilePage() {
  const { user, isTelegram, ready } = useTelegramContext();

  const displayName = user
    ? [user.first_name, user.last_name].filter(Boolean).join(" ")
    : "Гость";

  return (
    <PageTransition>
    <div>
      <PageHeader title="Profile" subtitle="Your Companion account" />

      <div className="space-y-4 px-4 py-4">
        <GlassCard className="flex items-center gap-4 p-5">
          {user?.photo_url ? (
            <Image
              src={user.photo_url}
              alt={displayName}
              width={64}
              height={64}
              unoptimized
              className="h-16 w-16 rounded-2xl object-cover ring-2 ring-gold/30"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1a1a1f] ring-1 ring-white/10">
              <User className="h-8 w-8 text-zinc-500" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="font-display text-xl text-zinc-50">
              {ready ? displayName : "…"}
            </p>
            {user?.username && (
              <p className="text-sm text-zinc-500">@{user.username}</p>
            )}
            <p className="mt-1 text-xs text-zinc-600">
              {isTelegram ? "Telegram Mini App" : "Браузер (демо)"}
            </p>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-zinc-200">Тариф Free</p>
              <p className="text-xs text-zinc-500">5 сообщений в день на персонажа</p>
            </div>
            <Link
              href="/subscription"
              className="text-xs font-semibold uppercase tracking-wider text-gold"
            >
              Upgrade
            </Link>
          </div>
        </GlassCard>

        <div className="space-y-2">
          <MenuRow icon={Shield} label="Конфиденциальность" />
          <MenuRow icon={ExternalLink} label="Поддержка" />
        </div>

        <p className="px-2 pt-4 text-center text-[10px] uppercase tracking-widest text-zinc-700">
          ANOSOV COMPANION v1.0
        </p>
      </div>
    </div>
    </PageTransition>
  );
}

function MenuRow({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-3.5 text-left text-sm text-zinc-300 transition hover:bg-white/[0.06]"
    >
      <Icon className="h-4 w-4 text-zinc-500" />
      {label}
    </button>
  );
}
