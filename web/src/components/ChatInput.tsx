"use client";

import { Send } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";

export function ChatInput({
  onSend,
  disabled,
  placeholder = "Сообщение…",
}: {
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
}) {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function submit() {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }

  function handleInput() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }

  return (
    <div className="border-t border-white/[0.06] bg-[#08080a]/95 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl">
      <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-2 pl-4 ring-1 ring-black/20 focus-within:border-gold/35 focus-within:ring-gold/20">
        <textarea
          ref={textareaRef}
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onInput={handleInput}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          disabled={disabled}
          placeholder={placeholder}
          className="max-h-[120px] min-h-[24px] flex-1 resize-none bg-transparent py-2 text-[15px] text-zinc-100 outline-none placeholder:text-zinc-600"
        />
        <button
          type="button"
          onClick={submit}
          disabled={disabled || !text.trim()}
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition",
            text.trim() && !disabled
              ? "bg-gradient-to-br from-gold to-[#a8893f] text-[#0a0a0c] shadow-lg shadow-gold/20"
              : "bg-white/5 text-zinc-600"
          )}
          aria-label="Отправить"
        >
          <Send className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
