import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ChatMessage } from "../types";

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  if (isUser) {
    return (
      <div className="flex justify-end px-4 py-2">
        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-accent px-4 py-2.5 text-sm text-white shadow-sm md:max-w-[70%]">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="group flex justify-start gap-3 px-4 py-2">
      <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-accent-soft text-xs font-bold text-accent">
        S
      </div>
      <div className="max-w-[85%] md:max-w-[75%]">
        <div className="markdown-body rounded-2xl rounded-tl-sm border border-base-border bg-base-panel px-4 py-3 text-sm leading-relaxed text-base-text">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message.content}
          </ReactMarkdown>
        </div>
        <button
          onClick={handleCopy}
          className="mt-1 text-xs text-base-muted opacity-0 transition hover:text-base-text group-hover:opacity-100"
        >
          {copied ? "Copiado!" : "Copiar resposta"}
        </button>
      </div>
    </div>
  );
}
