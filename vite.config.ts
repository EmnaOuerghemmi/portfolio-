import { defineConfig, loadEnv } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

/**
 * En développement, sert /api/chat avec le même code que la fonction Vercel
 * (server/chat-handler.ts). La clé reste côté serveur : elle est lue dans
 * .env.local (GEMINI_API_KEY) et n'est jamais exposée au navigateur.
 */
function devAssistantApi(env: Record<string, string>): Plugin {
  return {
    name: 'dev-assistant-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        try {
          const { handleChat } = await server.ssrLoadModule('/server/chat-handler.ts')
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk as Buffer)

          const headers = new Headers()
          for (const [key, value] of Object.entries(req.headers)) {
            if (typeof value === 'string') headers.set(key, value)
            else if (Array.isArray(value)) headers.set(key, value.join(', '))
          }
          headers.set('x-forwarded-for', req.socket.remoteAddress ?? 'local')

          const method = req.method ?? 'GET'
          const request = new Request(`http://localhost${req.originalUrl ?? '/api/chat'}`, {
            method,
            headers,
            body: method === 'GET' || method === 'HEAD' ? undefined : Buffer.concat(chunks),
          })
          const response: Response = await handleChat(request, {
            apiKey: env.GEMINI_API_KEY,
            model: env.GEMINI_MODEL,
            notify: { resendApiKey: env.RESEND_API_KEY, to: env.NOTIFY_EMAIL, from: env.NOTIFY_FROM },
          })

          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          if (!response.body) return res.end()
          const reader = response.body.getReader()
          req.on('close', () => void reader.cancel())
          for (;;) {
            const { done, value } = await reader.read()
            if (done) break
            res.write(value)
          }
          res.end()
        } catch (error) {
          server.config.logger.error(`[assistant] ${(error as Error).stack ?? error}`)
          if (!res.headersSent) res.statusCode = 500
          res.end()
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), devAssistantApi(env)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  }
})
