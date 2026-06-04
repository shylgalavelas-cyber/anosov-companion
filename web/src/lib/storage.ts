import type { CharacterId } from "./characters";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
}

export interface Conversation {
  id: string;
  characterId: CharacterId;
  title: string;
  messages: ChatMessage[];
  updatedAt: number;
}

const CONVERSATIONS_KEY = "anosov_conversations";
const ACTIVE_KEY = "anosov_active_conversation";

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function getConversations(): Conversation[] {
  if (typeof window === "undefined") return [];
  const list = safeParse<Conversation[]>(
    localStorage.getItem(CONVERSATIONS_KEY),
    []
  );
  return list.sort((a, b) => b.updatedAt - a.updatedAt);
}

export function saveConversations(conversations: Conversation[]): void {
  localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(conversations));
}

export function getConversation(id: string): Conversation | undefined {
  return getConversations().find((c) => c.id === id);
}

export function createConversation(characterId: CharacterId): Conversation {
  const conversation: Conversation = {
    id: crypto.randomUUID(),
    characterId,
    title: "Новый диалог",
    messages: [],
    updatedAt: Date.now(),
  };
  const all = getConversations();
  saveConversations([conversation, ...all]);
  setActiveConversationId(conversation.id);
  return conversation;
}

export function upsertConversation(conversation: Conversation): void {
  const all = getConversations();
  const idx = all.findIndex((c) => c.id === conversation.id);
  const next = { ...conversation, updatedAt: Date.now() };
  if (idx >= 0) {
    all[idx] = next;
  } else {
    all.unshift(next);
  }
  saveConversations(all);
}

export function deleteConversation(id: string): void {
  saveConversations(getConversations().filter((c) => c.id !== id));
  if (getActiveConversationId() === id) {
    localStorage.removeItem(ACTIVE_KEY);
  }
}

export function setActiveConversationId(id: string): void {
  localStorage.setItem(ACTIVE_KEY, id);
}

export function getActiveConversationId(): string | null {
  return localStorage.getItem(ACTIVE_KEY);
}

export function deriveTitle(messages: ChatMessage[]): string {
  const firstUser = messages.find((m) => m.role === "user");
  if (!firstUser) return "Новый диалог";
  const text = firstUser.content.trim();
  return text.length > 42 ? `${text.slice(0, 42)}…` : text;
}
