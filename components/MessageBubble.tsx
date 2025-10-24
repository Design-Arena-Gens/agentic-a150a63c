import clsx from "clsx";
import type { ChatMessage } from "../types/chat";

type MessageBubbleProps = {
  message: ChatMessage;
};

const roleStyles: Record<string, string> = {
  assistant: "bg-surface/80 border border-accent/30 text-prose",
  user: "bg-accent text-black"
};

export function MessageBubble({ message }: MessageBubbleProps) {
  const isAssistant = message.role === "assistant";
  const lines = message.content.split("\n");

  return (
    <div
      className={clsx("flex w-full", isAssistant ? "justify-start" : "justify-end")}
      data-role={message.role}
    >
      <div
        className={clsx(
          "max-w-[640px] rounded-3xl px-5 py-4 shadow-lg shadow-black/40 transition",
          roleStyles[message.role],
          isAssistant ? "rounded-bl-lg" : "rounded-br-lg"
        )}
      >
        <div className="whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
          {lines.map((line, index) =>
            line.startsWith("0:") || line.match(/^\d+\./) || line.startsWith("-") ? (
              <div key={index} className="pl-1">
                {line}
              </div>
            ) : (
              <p key={index} className="mb-2 last:mb-0">
                {line}
              </p>
            )
          )}
        </div>
        {isAssistant && message.meta?.suggestions ? (
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-proseMuted">
            {message.meta.suggestions.map((suggestion) => (
              <span
                key={suggestion}
                className="rounded-full border border-accent/40 bg-accentSoft px-3 py-1"
              >
                {suggestion}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
