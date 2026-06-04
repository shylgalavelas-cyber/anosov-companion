"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import type { Character } from "@/lib/characters";
import {
  createConversation,
  deriveTitle,
  getActiveConversationId,
  getConversation,
  type ChatMessage,
  upsertConversation,
} from "@/lib/storage";
import { CharacterAvatar } from "./CharacterAvatar";
import { ChatInput } from "./ChatInput";
import { ChatMessageBubble } from "./ChatMessage";
import { OnlineStatusBadge } from "./OnlineStatus";
import { PageHeader } from "./PageHeader";

export function ChatScreen({ character }: { character: Character }) {
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [bootstrapped, setBootstrapped] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const active = getActiveConversationId();
    const existing =
      active && getConversation(active)?.characterId === character.id
        ? getConversation(active)
        : undefined;

    if (existing) {
      setConversationId(existing.id);
      setMessages(existing.messages);
    } else {
      const created = createConversation(character.id);
      setConversationId(created.id);
      setMessages([]);
    }
    setBootstrapped(true);
  }, [character.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const persist = useCallback(
    (nextMessages: ChatMessage[], id: string) => {
      const base = getConversation(id);
      if (!base) return;
      upsertConversation({
        ...base,
        messages: nextMessages,
        title: deriveTitle(nextMessages),
      });
    },
    []
  );

  async function handleSend(text: string) {
    if (!conversationId) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      createdAt: Date.now(),
    };
    const withUser = [...messages, userMessage];
    setMessages(withUser);
    persist(withUser, conversationId);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          characterId: character.id,
          messages: withUser.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Request failed");
      }

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.reply as string,
        createdAt: Date.now(),
      };
      const complete = [...withUser, assistantMessage];
      setMessages(complete);
      persist(complete, conversationId);
    } catch {
      const fallback: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Сейчас не могу ответить. Проверьте OPENAI_API_KEY на сервере или попробуйте позже.",
        createdAt: Date.now(),
      };
      const complete = [...withUser, fallback];
      setMessages(complete);
      persist(complete, conversationId);
    } finally {
      setLoading(false);
    }
  }

  if (!bootstrapped) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <PageHeader
        title={character.name}
        subtitle={character.tagline}
        badge={
          <OnlineStatusBadge
            status={character.onlineStatus}
            subtitle={character.lastSeen}
            size="sm"
          />
        }
        backHref="/"
        right={
          <CharacterAvatar character={character} size="sm" animate />
        }
      />

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <div className="mx-auto max-w-sm overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] text-center shadow-xl">
            <div className="relative mx-auto h-48 w-full">
              <CharacterAvatar
                character={character}
                size="hero"
                className="h-48 w-full"
                animate
              />
            </div>
            <div className="space-y-2 px-5 pb-6 pt-2">
              <p className="font-display text-xl text-zinc-100">
                {character.name}
              </p>
              <p className="text-sm leading-relaxed text-zinc-500">
                {character.description}
              </p>
            </div>
          </div>
        )}
        {messages.map((m) => (
          <ChatMessageBubble key={m.id} message={m} accent={character.accent} />
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex items-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.04] px-4 py-3 text-sm text-zinc-500">
              <Loader2 className="h-4 w-4 animate-spin text-gold" />
              печатает…
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <ChatInput onSend={handleSend} disabled={loading} />
    </div>
  );
}
