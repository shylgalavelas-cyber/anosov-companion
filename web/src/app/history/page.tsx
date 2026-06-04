"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageSquare, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { GlassCard } from "@/components/GlassCard";
import { getCharacter } from "@/lib/characters";
import {
  deleteConversation,
  getConversations,
  setActiveConversationId,
  type Conversation,
} from "@/lib/storage";

export default function HistoryPage() {
  const [items, setItems] = useState<Conversation[]>([]);

  useEffect(() => {
    setItems(getConversations().filter((c) => c.messages.length > 0));
  }, []);

  function openChat(conv: Conversation) {
    setActiveConversationId(conv.id);
  }

  function remove(id: string, e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    deleteConversation(id);
    setItems(getConversations().filter((c) => c.messages.length > 0));
  }

  return (
    <PageTransition>
      <div>
      <PageHeader title="History" subtitle="Your conversations" />

      <div className="space-y-3 px-4 py-4">
        {items.length === 0 ? (
          <GlassCard className="p-8 text-center">
            <MessageSquare className="mx-auto h-10 w-10 text-zinc-600" />
            <p className="mt-4 text-sm text-zinc-500">
              Пока нет сохранённых диалогов. Начните общение на главной.
            </p>
            <Link
              href="/"
              className="mt-4 inline-block text-sm font-medium text-gold hover:underline"
            >
              К персонажам
            </Link>
          </GlassCard>
        ) : (
          items.map((conv) => {
            const character = getCharacter(conv.characterId);
            if (!character) return null;
            const preview =
              conv.messages[conv.messages.length - 1]?.content ?? "";
            return (
              <Link
                key={conv.id}
                href={`/chat/${conv.characterId}`}
                onClick={() => openChat(conv)}
                className="block"
              >
                <GlassCard className="flex items-center gap-4 p-4 transition hover:border-gold/20">
                  <CharacterAvatar character={character} size="md" showStatus />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium text-zinc-100">{character.name}</p>
                      <span className="text-[10px] text-zinc-600">
                        {new Date(conv.updatedAt).toLocaleDateString("ru-RU")}
                      </span>
                    </div>
                    <p className="truncate text-sm font-medium text-zinc-400">
                      {conv.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-zinc-600">
                      {preview}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => remove(conv.id, e)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-600 hover:bg-white/5 hover:text-red-400"
                    aria-label="Удалить"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </GlassCard>
              </Link>
            );
          })
        )}
      </div>
    </div>
    </PageTransition>
  );
}
