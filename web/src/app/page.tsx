"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { CharacterCard } from "@/components/CharacterCard";
import { PageTransition } from "@/components/PageTransition";
import { useTelegramContext } from "@/providers/TelegramProvider";
import { CHARACTERS } from "@/lib/characters";

export default function HomePage() {
  const { user, ready } = useTelegramContext();
  const greeting = user?.first_name
    ? `Привет, ${user.first_name}`
    : "ANOSOV COMPANION";

  return (
    <PageTransition>
      <div className="px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <motion.header
          className="mb-7"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold"
            animate={{
              boxShadow: [
                "0 0 0 rgba(201,169,98,0)",
                "0 0 20px rgba(201,169,98,0.15)",
                "0 0 0 rgba(201,169,98,0)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Luxury AI Companions
          </motion.div>
          <h1 className="font-display text-[2rem] font-semibold leading-[1.15] tracking-tight text-zinc-50">
            {ready ? greeting : "ANOSOV COMPANION"}
          </h1>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-zinc-500">
            Character AI meets ChatGPT — премиальные собеседники с живыми
            портретами и уникальным характером.
          </p>
        </motion.header>

        <section>
          <div className="mb-5 flex items-end justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-600">
              Выберите персонажа
            </h2>
            <span className="text-[10px] text-zinc-600">
              {CHARACTERS.filter((c) => c.onlineStatus === "online").length} в
              сети
            </span>
          </div>
          <div className="space-y-6">
            {CHARACTERS.map((character, index) => (
              <CharacterCard
                key={character.id}
                character={character}
                index={index}
              />
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
