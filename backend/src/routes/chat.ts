import { Router } from "express";
import { AiServiceError, generateAssistantReply } from "../services/aiService.js";
import { validateChatRequest } from "../middleware/validate.js";
import type { ChatRequestBody, ChatResponseBody } from "../types/index.js";

export const chatRouter = Router();

chatRouter.post("/chat", validateChatRequest, async (req, res) => {
  const { messages } = req.body as ChatRequestBody;

  try {
    const replyText = await generateAssistantReply(messages);

    const responseBody: ChatResponseBody = {
      message: { role: "assistant", content: replyText }
    };

    res.status(200).json(responseBody);
  } catch (error) {
    if (error instanceof AiServiceError) {
      res.status(502).json({ error: error.message });
      return;
    }

    console.error("Erro inesperado no /api/chat:", error);
    res.status(500).json({ error: "Erro interno ao processar a mensagem." });
  }
});
