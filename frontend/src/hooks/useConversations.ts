import { useCallback, useEffect, useState } from "react";
import type { ChatMessage, Conversation } from "../types";
import { sendChatMessage } from "../services/api";

const STORAGE_KEY = "saber-ai-conversations";

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function createConversation(): Conversation {
  const now = Date.now();
  return {
    id: createId(),
    title: "Nova conversa",
    messages: [],
    createdAt: now,
    updatedAt: now
  };
}

function loadFromStorage(): Conversation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Conversation[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function deriveTitle(content: string): string {
  const trimmed = content.trim().replace(/\s+/g, " ");
  return trimmed.length > 42 ? `${trimmed.slice(0, 42)}…` : trimmed || "Nova conversa";
}

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const stored = loadFromStorage();
    return stored.length > 0 ? stored : [createConversation()];
  });
  const [activeId, setActiveId] = useState<string>(
    () => conversations[0]?.id ?? createId()
  );
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    if (!conversations.some((c) => c.id === activeId) && conversations[0]) {
      setActiveId(conversations[0].id);
    }
  }, [conversations, activeId]);

  const activeConversation =
    conversations.find((c) => c.id === activeId) ?? conversations[0];

  const startNewConversation = useCallback(() => {
    const fresh = createConversation();
    setConversations((prev) => [fresh, ...prev]);
    setActiveId(fresh.id);
    setError(null);
  }, []);

  const selectConversation = useCallback((id: string) => {
    setActiveId(id);
    setError(null);
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setConversations((prev) => {
      const next = prev.filter((c) => c.id !== id);
      return next.length > 0 ? next : [createConversation()];
    });
  }, []);

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || isSending || !activeConversation) return;

      const userMessage: ChatMessage = {
        id: createId(),
        role: "user",
        content: trimmed,
        createdAt: Date.now()
      };

      const isFirstMessage = activeConversation.messages.length === 0;

      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeConversation.id
            ? {
                ...c,
                title: isFirstMessage ? deriveTitle(trimmed) : c.title,
                messages: [...c.messages, userMessage],
                updatedAt: Date.now()
              }
            : c
        )
      );

      setIsSending(true);
      setError(null);

      try {
        const history = [...activeConversation.messages, userMessage].map(
          (m) => ({ role: m.role, content: m.content })
        );

        const replyContent = await sendChatMessage({ messages: history });

        const assistantMessage: ChatMessage = {
          id: createId(),
          role: "assistant",
          content: replyContent,
          createdAt: Date.now()
        };

        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeConversation.id
              ? {
                  ...c,
                  messages: [...c.messages, assistantMessage],
                  updatedAt: Date.now()
                }
              : c
          )
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Ocorreu um erro inesperado ao enviar sua mensagem."
        );
      } finally {
        setIsSending(false);
      }
    },
    [activeConversation, isSending]
  );

  return {
    conversations,
    activeConversation,
    isSending,
    error,
    startNewConversation,
    selectConversation,
    deleteConversation,
    sendMessage
  };
}
