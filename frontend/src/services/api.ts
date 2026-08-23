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

export async function sendChatMessage(
  payload: SendMessagePayload
): Promise<string> {
  const response = await fetch("/api/chat", {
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
