import type { ChatMessage } from "../types";

interface SendMessagePayload {
  messages: Pick<ChatMessage, "role" | "content">[];
}

interface SendMessageResponse {
  message: {
    role: "assistant";
    content: string;
  };
}

// Em desenvolvimento local, o Vite faz proxy de "/api" para o backend
// (veja vite.config.ts). Em produção (ex: Vercel), defina VITE_API_URL
// com a URL completa do backend hospedado, ex:
// VITE_API_URL=https://seu-backend.onrender.com/api
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

export async function sendChatMessage(
  payload: SendMessagePayload
): Promise<string> {
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      (data && typeof data.error === "string" && data.error) ||
      "Não foi possível obter uma resposta do servidor.";
    throw new Error(errorMessage);
  }

  const parsed = data as SendMessageResponse;

  if (!parsed?.message?.content) {
    throw new Error("Resposta inválida recebida do servidor.");
  }

  return parsed.message.content;
}
