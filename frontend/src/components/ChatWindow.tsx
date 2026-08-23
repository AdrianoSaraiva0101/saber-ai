import { useEffect, useRef } from "react";
import type { Conversation } from "../types";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";
import { MessageInput } from "./MessageInput";

interface ChatWindowProps {
  conversation: Conversation | undefined;
  isSending: boolean;
  error: string | null;
  onSend: (content: string) => void;
  onOpenSidebar: () => void;
}

const SUGGESTIONS = [
  "Como funciona a fotossíntese?",
  "Explique a teoria da relatividade de forma simples",
  "Quais foram as causas da Revolução Francesa?",
  "Como resolvo uma equação de segundo grau?"
];

export function ChatWindow({
  conversation,
  isSending,
  error,
  onSend,
  onOpenSidebar
}: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth"
    });
  }, [conversation?.messages.length, isSending]);

  const hasMessages = (conversation?.messages.length ?? 0) > 0;

  return (
    <div className="flex h-full flex-1 flex-col">
      <header className="flex items-center gap-3 border-b border-base-border px-4 py-3 md:hidden">
        <button
          onClick={onOpenSidebar}
          aria-label="Abrir menu de conversas"
          className="rounded-lg border border-base-border p-2 text-base-text"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>
        <span className="text-sm font-semibold">
          {conversation?.title ?? "Nova conversa"}
        </span>
      </header>

      <div ref={scrollRef} className="flex-1 overflow-y-auto py-4">
        {!hasMessages && (
          <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center px-6 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-xl font-bold text-accent">
              S
            </div>
            <h1 className="text-xl font-semibold text-base-text">
              O que você quer aprender hoje?
            </h1>
            <p className="mt-1.5 text-sm text-base-muted">
              Pergunte sobre história, ciências, matemática, tecnologia, cultura e muito mais.
            </p>
            <div className="mt-6 grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => onSend(s)}
                  className="rounded-xl border border-base-border bg-base-panel px-3.5 py-2.5 text-left text-sm text-base-muted transition hover:border-accent/50 hover:text-base-text"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {conversation?.messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isSending && <TypingIndicator />}

        {error && (
          <div className="mx-4 my-2 rounded-xl border border-red-900/50 bg-red-950/40 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}
      </div>

      <MessageInput onSend={onSend} disabled={isSending} />
    </div>
  );
}
