# Ask Anything

> **Sample project** — a GenAI Q&A chat app for learning and code review. Not a production product.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![MUI](https://img.shields.io/badge/MUI-9-007fff?logo=mui)](https://mui.com/)
[![Gemini](https://img.shields.io/badge/Gemini-2.5%20Flash-4285F4?logo=google)](https://ai.google.dev/)

**Next.js GenAI Q&A chat app powered by Google Gemini and Material UI — user/assistant chat UI with dark mode.**

---

## Overview

**Ask Anything** lets users type a question and receive an AI-generated answer in a chat-style interface. User messages align to the right; assistant replies align to the left, with a loading skeleton while the model responds.

### What this project demonstrates

- **React / Next.js (App Router)** — client UI, server API route, TypeScript throughout
- **Material UI** — layout, theming, dark/light mode, loading states
- **LLM integration** — Gemini via OpenAI-compatible API (`gemini-2.5-flash`)
- **Separation of concerns** — UI, API route, service, and provider layers
- **UX details** — chat alignment, disabled states while loading, error fallback message

---

## Features

- Chat UI with **user (right)** and **assistant (left)** message bubbles
- **Skeleton loader** while waiting for the AI response
- **Dark / light mode** toggle (MUI theme)
- **Conversation history** sent to the model (system + user + assistant messages)
- **API route** (`POST /api/chat`) with JSON error handling
- Responsive layout with MUI `Container`, `Grid`, and `Stack`

---

## Tech stack

| Layer        | Technology                          |
| ------------ | ----------------------------------- |
| Framework    | Next.js 16 (App Router)             |
| UI           | React 19, Material UI 9, Emotion    |
| Language     | TypeScript                          |
| AI           | Google Gemini (`gemini-2.5-flash`)  |
| AI client    | OpenAI SDK (Gemini-compatible base) |
| Styling      | MUI theme + minimal global CSS      |

---

## Project structure

```
question-answers/
├── app/
│   ├── api/chat/route.ts    # POST handler → generateReply
│   ├── page.tsx             # Chat UI (client component)
│   └── layout.tsx           # Root layout & metadata
└── lib/ai/
    ├── client.ts            # Provider registry
    ├── types.ts             # ChatMessage, Role
    ├── model/chatModel.ts   # System prompt
    ├── providers/gemini.ts  # Gemini API call
    └── services/generateReply.ts
```

```mermaid
flowchart LR
  UI[app/page.tsx] -->|POST /api/chat| API[route.ts]
  API --> SVC[generateReply]
  SVC --> GEM[gemini provider]
  GEM --> LLM[Gemini API]
```

---

## Getting started

### Prerequisites

- Node.js 20+
- npm (or pnpm / yarn)
- A [Google AI Studio](https://aistudio.google.com/apikey) API key for Gemini

### Install dependencies

```bash
npm install
```

### Environment variables

Copy `.env.example` to `.env.local` and add your key:

```bash
cp .env.example .env.local
```

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

> Never commit `.env` or `.env.local`. They are listed in `.gitignore`.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Sample questions to try

**Web development**

- What is React, and when would you use it over vanilla JavaScript?
- Explain the difference between `useState` and `useEffect` in React.
- What is the Next.js App Router?

**JavaScript / TypeScript**

- What is a closure in JavaScript? Give a short example.
- What is the difference between `interface` and `type` in TypeScript?

**General / learning**

- Explain HTTP status codes 200, 404, and 500 in simple terms.
- What is an API, and how does a frontend talk to a backend?
- Summarize how large language models work in 3–4 sentences.

**Follow-ups (after the first answer)**

- Can you give a simpler explanation?
- Can you show a small code example?
- What are the pros and cons?

### Production build (local)

```bash
npm run build
npm start
```

---

## API

**`POST /api/chat`**

Request body:

```json
{
  "messages": [
    { "role": "system", "content": "..." },
    { "role": "user", "content": "What is React?" }
  ]
}
```

Response:

```json
{
  "answer": "React is a JavaScript library for building user interfaces..."
}
```

Error response (`500`):

```json
{
  "error": "Failed to generate response"
}
```

---

## Scripts

| Command         | Description           |
| --------------- | --------------------- |
| `npm run dev`   | Start dev server      |
| `npm run build` | Production build      |
| `npm start`     | Run production server |
| `npm run lint`  | Run ESLint            |

---

## Possible improvements

- [ ] Streaming responses (SSE / `ReadableStream`)
- [ ] Persist chat history (localStorage or database)
- [ ] Markdown rendering for assistant messages
- [ ] Rate limiting and input validation on the API route
- [ ] Unit tests for `generateReply` and API handler
- [ ] Swap or add providers (OpenAI, Anthropic) behind the same interface

---

## License

Sample project for educational and portfolio use.
