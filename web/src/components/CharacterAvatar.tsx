"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import type { Character } from "@/lib/characters";
import { OnlineStatusBadge } from "./OnlineStatus";

interface CharacterAvatarProps {
  character: Character;
  size?: "sm" | "md" | "lg" | "xl" | "hero";
  className?: string;
  showStatus?: boolean;
  animate?: boolean;
}

const sizes = {
  sm: { box: "h-11 w-11", image: 88 },
  md: { box: "h-16 w-16", image: 128 },
  lg: { box: "h-24 w-24", image: 192 },
  xl: { box: "h-32 w-32", image: 256 },
  hero: { box: "h-full w-full min-h-[12rem]", image: 512 },
};

function AvatarFrame({
  character,
  size,
  className,
  showStatus,
}: CharacterAvatarProps & { size: keyof typeof sizes }) {
  const s = sizes[size];
  const isHero = size === "hero";

  return (
    <div className={cn("relative shrink-0", !isHero && s.box, className)}>
      <div
        className={cn(
          "relative overflow-hidden ring-1 ring-white/15",
          isHero ? "h-full w-full" : "rounded-2xl shadow-2xl",
          !isHero && s.box
        )}
        style={
          isHero
            ? undefined
            : { boxShadow: `0 16px 48px -12px ${character.accent}66` }
        }
      >
        <Image
          src={character.portrait}
          alt={character.name}
          width={s.image}
          height={Math.round(s.image * 1.25)}
          className="h-full w-full object-cover object-top"
          priority={size === "hero" || size === "lg"}
        />
        <div
          className={cn(
            "pointer-events-none absolute inset-0",
            isHero
              ? "bg-gradient-to-t from-[#08080a] via-[#08080a]/25 to-transparent"
              : "bg-gradient-to-t from-black/50 via-transparent to-transparent"
          )}
        />
      </div>
      {showStatus && !isHero && (
        <div className="absolute -bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap">
          <OnlineStatusBadge status={character.onlineStatus} size="sm" />
        </div>
      )}
    </div>
  );
}

export function CharacterAvatar(props: CharacterAvatarProps) {
  const { animate = false, size = "md" } = props;
  const resolvedSize = size in sizes ? size : "md";

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <AvatarFrame {...props} size={resolvedSize} />
      </motion.div>
    );
  }

  return <AvatarFrame {...props} size={resolvedSize} />;
}
