import "dotenv/config";

interface AppConfig {
  port: number;
  aiApiKey: string;
  aiModel: string;
  aiBaseUrl: string;
  maxMessages: number;
  maxMessageLength: number;
}

function readEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.trim() === "") {
    // Não derrubamos o processo aqui para permitir que o servidor suba
    // e informe o erro de forma amigável na primeira requisição.
    return "";
  }
  return value;
}

export const config: AppConfig = {
  port: Number(process.env.PORT) || 3001,
  aiApiKey: readEnv("GEMINI_API_KEY"),
  aiModel: process.env.GEMINI_MODEL || "gemini-2.5-flash",
  aiBaseUrl:
    process.env.GEMINI_BASE_URL ||
    "https://generativelanguage.googleapis.com/v1beta/models",
  maxMessages: Number(process.env.MAX_MESSAGES) || 40,
  maxMessageLength: Number(process.env.MAX_MESSAGE_LENGTH) || 4000
};
