import { config } from "../config/env.js";
import type { ChatMessage } from "../types/index.js";

const SYSTEM_PROMPT =
  "Você é um assistente de conhecimento geral voltado para educação. " +
  "Responda de maneira clara, objetiva e didática. Não invente informações. " +
  "Quando não tiver certeza, deixe isso claro. Explique assuntos complexos " +
  "utilizando exemplos simples. Diferencie fatos comprovados de opiniões, " +
  "hipóteses e teorias. Seu objetivo é ajudar o usuário a compreender e aprender.";

/**
 * Camada de serviço de IA.
 *
 * Este é o único ponto de contato com o provedor de IA (atualmente a API do
 * Google Gemini). Se no futuro você quiser trocar de provedor, basta
 * reescrever a implementação de `generateAssistantReply` mantendo a mesma
 * assinatura — o resto da aplicação não precisa mudar.
 */
export async function generateAssistantReply(
  messages: ChatMessage[]
): Promise<string> {
  if (!config.aiApiKey) {
    throw new AiServiceError(
      "A chave de API de IA não está configurada no servidor. " +
        "Defina GEMINI_API_KEY no arquivo .env do backend."
    );
  }

  // A API do Gemini usa os papéis "user" e "model" (em vez de "assistant").
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }]
  }));

  const url = `${config.aiBaseUrl}/${config.aiModel}:generateContent?key=${config.aiApiKey}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: SYSTEM_PROMPT }]
      },
      contents,
      generationConfig: {
        maxOutputTokens: 1500
      }
    })
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new AiServiceError(
      `Falha ao consultar a API de IA (status ${response.status}). ${errorText}`.trim()
    );
  }

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
      finishReason?: string;
    }>;
    promptFeedback?: { blockReason?: string };
  };

  if (data.promptFeedback?.blockReason) {
    throw new AiServiceError(
      `A pergunta foi bloqueada pelo filtro de segurança do Gemini (${data.promptFeedback.blockReason}).`
    );
  }

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new AiServiceError("A API de IA retornou uma resposta vazia ou inválida.");
  }

  return text;
}

export class AiServiceError extends Error {}
