# Saber — Assistente de IA para Conhecimento Geral

Aplicativo web completo de chatbot com IA voltado para educação, desenvolvido
como trabalho escolar. Permite ao usuário fazer perguntas sobre diversos
assuntos (história, geografia, ciências, matemática, tecnologia, filosofia,
cultura, esportes, astronomia e curiosidades em geral) e receber respostas
claras, organizadas e didáticas.

## Descrição

O projeto é dividido em duas partes:

- **Frontend**: interface de chat moderna em React + TypeScript, com tema
  escuro, histórico de conversas, markdown nas respostas e design responsivo.
- **Backend**: servidor Node.js + Express + TypeScript que recebe as
  mensagens do frontend, valida os dados e se comunica com a API de IA do
  Google Gemini, retornando a resposta gerada.

A chave de API **nunca** é exposta no frontend — toda a comunicação com o
provedor de IA acontece exclusivamente no backend, através de uma camada de
serviço isolada (`backend/src/services/aiService.ts`).

## Funcionalidades

- Chat com histórico de mensagens em tempo real
- Múltiplas conversas, com criação de "Nova conversa"
- Histórico de conversas salvo localmente no navegador (localStorage)
- Excluir conversas antigas
- Envio de mensagem com `Enter` e quebra de linha com `Shift + Enter`
- Indicador visual de "digitando" enquanto a IA processa a resposta
- Renderização de Markdown nas respostas (listas, títulos, links, tabelas)
- Blocos de código formatados
- Botão para copiar a resposta da IA
- Layout responsivo (funciona em computador e celular)
- Validação de mensagens no backend (tamanho e quantidade) para evitar abuso
- Tratamento de erros claro, tanto no backend quanto na interface

## Tecnologias utilizadas

**Frontend**
- React 18 + TypeScript
- Vite
- Tailwind CSS
- react-markdown + remark-gfm (renderização de Markdown)

**Backend**
- Node.js + TypeScript
- Express
- dotenv (variáveis de ambiente)
- API do Google Gemini via `fetch`, sem SDKs adicionais

## Estrutura das pastas

```
general-knowledge-ai/
├── backend/
│   ├── src/
│   │   ├── config/         # Configuração/variáveis de ambiente
│   │   ├── middleware/      # Validação das requisições
│   │   ├── routes/          # Rotas da API (/api/chat)
│   │   ├── services/        # Camada de comunicação com a IA
│   │   ├── types/           # Tipos TypeScript compartilhados
│   │   └── index.ts         # Entrypoint do servidor Express
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Sidebar, ChatWindow, MessageBubble, etc.
│   │   ├── hooks/           # useConversations (estado + persistência)
│   │   ├── services/        # Comunicação com o backend (fetch)
│   │   ├── styles/          # CSS global + Tailwind
│   │   ├── types/           # Tipos TypeScript do frontend
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
└── README.md
```

## Como instalar

Pré-requisitos: [Node.js](https://nodejs.org/) 18 ou superior instalado.

Clone ou extraia o projeto e instale as dependências de cada parte:

```bash
# Backend
cd backend
npm install

# Frontend (em outro terminal, a partir da raiz do projeto)
cd frontend
npm install
```

## Como configurar o `.env`

Dentro da pasta `backend`, copie o arquivo de exemplo:

```bash
cd backend
cp .env.example .env
```

Abra o arquivo `.env` e preencha a variável `GEMINI_API_KEY` com sua
chave de API (veja a seção seguinte). As demais variáveis já vêm com valores
padrão funcionais e podem ser mantidas como estão.

## Como configurar a API de IA

Este projeto usa a API do Google Gemini por padrão, que tem uma camada
gratuita generosa e não exige cartão de crédito.

1. Acesse https://aistudio.google.com/apikey e faça login com uma conta Google
2. Clique em "Create API key" e copie a chave gerada
3. Cole a chave na variável `GEMINI_API_KEY` do arquivo `backend/.env`
4. Os modelos e limites da camada gratuita mudam com o tempo — confira o
   modelo configurado em `GEMINI_MODEL` (padrão `gemini-2.5-flash`) contra a
   lista atual em https://ai.google.dev/gemini-api/docs/pricing e ajuste se
   necessário

Se quiser trocar de provedor de IA no futuro, basta reescrever a função
`generateAssistantReply` em `backend/src/services/aiService.ts` — o resto da
aplicação (rotas, validação, frontend) não precisa ser alterado, pois toda a
lógica de IA fica isolada nessa camada de serviço.

## Como executar

Com o `.env` configurado, abra dois terminais:

```bash
# Terminal 1 — backend (porta 3001)
cd backend
npm run dev
```

```bash
# Terminal 2 — frontend (porta 5173)
cd frontend
npm run dev
```

Acesse http://localhost:5173 no navegador. O Vite já está configurado para
redirecionar as chamadas `/api/*` para o backend em `http://localhost:3001`.

Para gerar uma build de produção:

```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm run preview
```

## Possíveis melhorias futuras

- Autenticação de usuários e sincronização de conversas na nuvem
- Streaming da resposta da IA (exibir o texto sendo gerado em tempo real)
- Busca dentro do histórico de conversas
- Exportar conversas em PDF ou Markdown
- Suporte a múltiplos idiomas na interface
- Modo de voz (entrada e saída por áudio)
- Renomear conversas manualmente
- Testes automatizados (unitários e end-to-end)
