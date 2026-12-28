import type { IncomingMessage, ServerResponse } from 'node:http'
import { defineConfig, loadEnv, type Plugin, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Development-only middleware that serves /api/chat from api/chat.ts on the
 * Vite dev server, so `npm run dev` runs the frontend and the chat API
 * together — no Vercel CLI, `vercel login`, or `vercel link` required.
 *
 * - Reuses the exact production handler via server.ssrLoadModule, so the AI
 *   provider logic is never duplicated and api/chat.ts stays fully
 *   compatible with Vercel serverless functions in production.
 * - Loads GROQ_API_KEY / GROQ_MODEL from .env.local on the server side only.
 *   Nothing is exposed through import.meta.env, define, or browser bundles.
 * - `apply: 'serve'` guarantees the middleware exists only in development
 *   mode; production builds behave exactly as before.
 */
const omniChatApiDev = (): Plugin => ({
  name: 'omni-dev-chat-api',
  apply: 'serve',
  configureServer(server: ViteDevServer) {
    // Server-side only env loading. Real shell environment variables win,
    // .env.local (git-ignored) fills in the rest. Only the two server vars
    // are assigned onto process.env for api/chat.ts to read at call time.
    const fileEnv = loadEnv(server.config.mode, server.config.envDir ?? server.config.root, '')
    if (!process.env.GROQ_API_KEY && fileEnv.GROQ_API_KEY) {
      process.env.GROQ_API_KEY = fileEnv.GROQ_API_KEY
    }
    if (!process.env.GROQ_MODEL && fileEnv.GROQ_MODEL) {
      process.env.GROQ_MODEL = fileEnv.GROQ_MODEL
    }

    server.middlewares.use(async (req, res, next) => {
      const path = (req.url ?? '').split('?')[0]
      if (path !== '/api/chat') return next()

      try {
        // Parse the incoming JSON body. Vercel parity: an empty body behaves
        // like `{}` (the handler answers 400 "Message is required"), while
        // malformed JSON is rejected here with a clear 400.
        let body: unknown
        if (req.method === 'POST') {
          const raw = await readBody(req)
          if (raw.trim().length > 0) {
            try {
              body = JSON.parse(raw)
            } catch {
              sendJson(res, 400, { error: 'Invalid JSON body' })
              return
            }
          }
        }

        // Reuse the production handler as-is (fresh from the module graph,
        // so edits to api/chat.ts are picked up without restarting).
        const mod = await server.ssrLoadModule('/api/chat.ts')
        const handler = (mod as { default: ChatHandler }).default

        await handler(
          { method: req.method, body: body as { message?: string } | undefined },
          {
            status: (code) => ({
              json: (data) => sendJson(res, code, data),
            }),
          },
        )
      } catch (error) {
        console.error('[omni-dev-chat-api] Unexpected error:', error)
        if (!res.headersSent) {
          sendJson(res, 500, { error: 'Internal server error' })
        } else {
          res.end()
        }
      }
    })
  },
})

// Matches the minimal structural types api/chat.ts already expects, so no
// shared runtime types or extra dependencies are needed.
type ChatHandler = (
  req: { method?: string; body?: { message?: string } },
  res: { status: (code: number) => { json: (data: unknown) => void } },
) => Promise<void> | void

async function readBody(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = []
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk as string))
  }
  return Buffer.concat(chunks).toString('utf-8')
}

function sendJson(res: ServerResponse, code: number, data: unknown): void {
  res.statusCode = code
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(data))
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), omniChatApiDev()],
})
