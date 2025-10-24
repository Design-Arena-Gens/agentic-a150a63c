"use client";

import { useState } from "react";
import { nanoid } from "nanoid/non-secure";
import { ChatPanel } from "../components/ChatPanel";
import { generateAgentMessage } from "../lib/agent";
import type { ChatMessage } from "../types/chat";

const INITIAL_ASSISTANT_MESSAGE: ChatMessage = {
  id: nanoid(),
  role: "assistant",
  content:
    "Namaste creator! Main tumhara Script Sensei hoon. Chalo ek hook se shuru karte hain ya kisi segment ko level-up karte hain. Pocho jo chahiye — Hinglish me reply milega.",
  createdAt: Date.now(),
  meta: {
    suggestions: [
      "Hook ko zyada explosive banao",
      "Lover Art ke segment ko script karo",
      "Outro ke liye CTA suggest karo"
    ]
  }
};

export default function Page() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_ASSISTANT_MESSAGE]);
  const [isThinking, setIsThinking] = useState(false);

  async function handleSend(content: string) {
    const userMessage: ChatMessage = {
      id: nanoid(),
      role: "user",
      content,
      createdAt: Date.now()
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsThinking(true);

    await new Promise((resolve) => setTimeout(resolve, 400));

    const agentReply = generateAgentMessage(content, [...messages, userMessage]);

    setMessages((prev) => [...prev, agentReply]);
    setIsThinking(false);
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-5 py-12">
      <header className="flex flex-col gap-3">
        <span className="text-xs uppercase tracking-[0.25em] text-proseMuted">
          Underrated Gems Script Lab
        </span>
        <h1 className="text-3xl font-semibold text-prose sm:text-4xl">
          Agentic Hinglish Script Coach
        </h1>
        <p className="max-w-2xl text-sm text-proseMuted sm:text-base">
          Tumhara AI co-writer jo Lover Art, Base 44, Bhendi AI, Light PDF, Vercept aur Prommpt AI
          ke around hooks, segment breakdowns aur CTA ideas craft karta hai. Just prompt and ship!
        </p>
      </header>
      <ChatPanel messages={messages} onSend={handleSend} isThinking={isThinking} />
      <footer className="border-t border-white/5 pt-6 text-xs text-proseMuted">
        Built for high-energy Hinglish storytellers. Deploy to Vercel, drop the link in your creator
        circle, aur feedback bhejo!
      </footer>
    </main>
  );
}
