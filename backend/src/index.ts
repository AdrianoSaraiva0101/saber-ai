import express from "express";
import cors from "cors";
import { config } from "./config/env.js";
import { chatRouter } from "./routes/chat.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "200kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", model: config.aiModel });
});

app.use("/api", chatRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Rota não encontrada." });
});

app.listen(config.port, () => {
  console.log(`Servidor backend rodando em http://localhost:${config.port}`);
  if (!config.aiApiKey) {
    console.warn(
      "AVISO: ANTHROPIC_API_KEY não está definida. Configure o arquivo .env antes de usar o chat."
    );
  }
});
