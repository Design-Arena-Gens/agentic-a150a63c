"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import type { ChatMessage } from "../types/chat";
import { MessageBubble } from "./MessageBubble";

type ChatPanelProps = {
  messages: ChatMessage[];
  onSend: (content: string) => Promise<void>;
  isThinking: boolean;
};

export function ChatPanel({ messages, onSend, isThinking }: ChatPanelProps) {
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  const latestSuggestions = useMemo(() => {
    const lastAssistant = [...messages].reverse().find((msg) => msg.role === "assistant");
    return lastAssistant?.meta?.suggestions ?? [];
  }, [messages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isThinking) return;
    setInput("");
    await onSend(trimmed);
  }

  async function handleSuggestionClick(suggestion: string) {
    if (isThinking) return;
    setInput("");
    await onSend(suggestion);
  }

  return (
    <section className="flex h-full w-full flex-col gap-6">
      <div className="flex flex-col gap-4 overflow-y-auto rounded-3xl bg-surface/70 p-6 backdrop-blur-lg shadow-xl shadow-black/40">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
            >
              <MessageBubble message={message} />
            </motion.div>
          ))}
        </AnimatePresence>
        {isThinking ? (
          <div className="flex items-center gap-2 text-proseMuted text-sm pl-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            Agent soch raha hai...
          </div>
        ) : null}
        <div ref={endRef} />
      </div>

      <div className="flex flex-col gap-3">
        {latestSuggestions.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {latestSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                className="rounded-full border border-accent/40 bg-accentSoft px-3 py-1 text-xs text-prose hover:border-accent hover:bg-accent/20 transition"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col gap-3 rounded-3xl border border-white/10 bg-surface/90 p-5 shadow-inner shadow-black/30 backdrop-blur"
        >
          <label htmlFor="chat-input" className="text-xs uppercase tracking-[0.2em] text-proseMuted">
            Prompt in Hinglish
          </label>
          <textarea
            id="chat-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Example: Hook ko thoda aur hype do ya Lover Art segment ke liye b-roll ideas chahiye."
            className="h-28 w-full resize-none rounded-2xl bg-black/30 px-4 py-3 text-sm text-prose outline-none ring-2 ring-transparent focus:ring-accent transition"
          />
          <div className="flex items-center justify-between text-xs text-proseMuted">
            <span>Agent tone: Hinglish, energetic, actionable.</span>
            <button
              type="submit"
              className={clsx(
                "rounded-full px-5 py-2 text-sm font-semibold transition",
                isThinking
                  ? "cursor-not-allowed bg-accent/40 text-black/40"
                  : "bg-accent text-black hover:shadow-lg hover:shadow-accent/40"
              )}
              disabled={isThinking}
            >
              Ship Response
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
