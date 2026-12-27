// 用应用自己的代码列出全部台词，再拆成短句
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

export async function listClauses() {
  const root = fileURLToPath(new URL('../../', import.meta.url))
  const server = await createServer({ root, configFile: false, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, ws: false, watch: null } })
  try {
    const { allLines } = await server.ssrLoadModule('/src/voice/all-lines.ts')
    const { splitClauses } = await server.ssrLoadModule('/src/voice/clauses.ts')
    const clauses = new Map()
    for (const line of allLines()) for (const c of splitClauses(line)) if (!clauses.has(c.key)) clauses.set(c.key, c.text)
    return clauses
  } finally {
    await server.close()
  }
}
