"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Character } from "@/lib/characters";
import { OnlineStatusBadge } from "./OnlineStatus";
import { cn } from "@/lib/cn";

export function CharacterCard({
  character,
  index = 0,
}: {
  character: Character;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link href={`/chat/${character.id}`} className="block w-full">
        <article
          className={cn(
            "group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e0e12]",
            "shadow-[0_16px_48px_rgba(0,0,0,0.4)] transition-all duration-300",
            "hover:border-white/[0.14] active:scale-[0.99]"
          )}
        >
          {/* Portrait — Character AI style */}
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#121216]">
            <Image
              src={character.portrait}
              alt={character.name}
              fill
              sizes="(max-width: 512px) 100vw, 512px"
              className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
              priority={index < 2}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e12] via-transparent to-transparent opacity-90" />
            <div className="absolute left-3 top-3">
              <OnlineStatusBadge
                status={character.onlineStatus}
                subtitle={character.lastSeen}
                size="md"
              />
            </div>
          </div>

          {/* Name + description */}
          <div className="space-y-2 px-4 pb-5 pt-4">
            <h3 className="font-display text-xl font-semibold text-zinc-50">
              {character.name}
            </h3>
            <p className="text-sm leading-relaxed text-zinc-400">
              {character.description}
            </p>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}
