# Carl Micky Nieva — Developer Portfolio

Personal portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer
Motion, deployed on Vercel. The site ships with O.M.N.I., a server-side chat
assistant powered by the Groq API (`api/chat.ts` serverless function).

## Development

```bash
npm install

# Frontend + /api/chat together on the Vite dev server (http://localhost:5173).
# No Vercel CLI, vercel login, or vercel link needed — a development-only
# Vite middleware serves api/chat.ts locally and reads .env.local server-side.
npm run dev

# Typecheck, lint, production build
npm run lint
npm run build

# Unit tests for the chat API handler (no network access needed)
npm run test:api
```

Then open `http://localhost:5173` and test O.M.N.I. directly. The chat API
responds at `http://localhost:5173/api/chat`.

> Requires Node.js 22+ (the API test suite and middleware use modern
> built-ins).

## Environment variables

The O.M.N.I. chat API is server-side only. It reads two variables:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
```

- `GROQ_API_KEY` — required. Groq API key, used in the server-side
  `Authorization: Bearer` header. Never exposed to the browser.
- `GROQ_MODEL` — optional. Defaults to `openai/gpt-oss-20b` when omitted.

Setup:

1. Copy `.env.example` to `.env.local` and fill in your real key.
2. `npm run dev` — the development middleware loads `.env.local`
   server-side automatically; the key never reaches the browser.
3. For production, set both variables in Vercel (Project Settings →
   Environment Variables).

`.env.local` is git-ignored and must NEVER be committed or pushed.
Never hardcode API keys in source code.

## Chat API

`api/chat.ts` — a Vercel serverless function that calls
`https://api.groq.com/openai/v1/chat/completions` with the O.M.N.I. system
context (defined in `src/server/knowledge.ts`) and the visitor's message. It handles
missing credentials (`500`), invalid requests (`400`/`405`), provider errors
(`502`), and timeouts (`504`). The chatbot UI lives in
`src/components/ChatWidget.tsx` and degrades gracefully when the API is
unavailable.

Locally, the same handler is mounted on the Vite dev server by the
`omni-dev-chat-api` middleware in `vite.config.ts` (development mode only),
so local behavior matches production without the Vercel CLI.

## Deployment

Pushes to `master` deploy to production on Vercel. The Groq key must be set in
the Vercel environment for the chat API to work in production.
