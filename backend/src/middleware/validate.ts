import type { NextFunction, Request, Response } from "express";
import { config } from "../config/env.js";
import type { ChatMessage } from "../types/index.js";

const VALID_ROLES = new Set(["user", "assistant"]);

export function validateChatRequest(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const body = req.body as { messages?: unknown };

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    res.status(400).json({ error: "O campo 'messages' deve ser um array não vazio." });
    return;
  }

  if (body.messages.length > config.maxMessages) {
    res.status(400).json({
      error: `A conversa excede o limite de ${config.maxMessages} mensagens. Inicie uma nova conversa.`
    });
    return;
  }

  for (const raw of body.messages) {
    const msg = raw as Partial<ChatMessage>;

    if (typeof msg !== "object" || msg === null) {
      res.status(400).json({ error: "Cada mensagem deve ser um objeto." });
      return;
    }

    if (typeof msg.role !== "string" || !VALID_ROLES.has(msg.role)) {
      res.status(400).json({ error: "Cada mensagem deve ter 'role' igual a 'user' ou 'assistant'." });
      return;
    }

    if (typeof msg.content !== "string" || msg.content.trim().length === 0) {
      res.status(400).json({ error: "Cada mensagem deve ter 'content' como texto não vazio." });
      return;
    }

    if (msg.content.length > config.maxMessageLength) {
      res.status(400).json({
        error: `Cada mensagem deve ter no máximo ${config.maxMessageLength} caracteres.`
      });
      return;
    }
  }

  next();
}
