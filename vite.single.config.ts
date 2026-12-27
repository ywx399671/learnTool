// 打包成一个可以直接双击打开的 HTML：npm run build:single
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const FILE_NAME = 'JOJO乐园.html'
const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))

function singleFile(): Plugin {
  return {
    name: 'single-file',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const page = bundle['index.html']
      if (page?.type !== 'asset') throw new Error('没有找到 index.html')
      let html = String(page.source)
      let js = ''
      let css = ''
      for (const [name, file] of Object.entries(bundle)) {
        if (file.type === 'chunk') js += file.code
        else if (name.endsWith('.css')) css += String(file.source)
        else if (name !== 'index.html') throw new Error(`有未内联的文件：${name}`)
        delete bundle[name]
      }
      const icon = `data:image/svg+xml;base64,${readFileSync(path('./public/icon.svg')).toString('base64')}`
      html = html
        .replace(/\s*<script[^>]*src=[^>]*><\/script>/g, '')
        .replace(/\s*<link[^>]*rel="(stylesheet|apple-touch-icon|modulepreload)"[^>]*>/g, '')
        .replace(/(<link rel="icon" href=")[^"]*/, (_m, start: string) => start + icon)
        .replace('</head>', () => `<style>${css}</style>\n</head>`)
        .replace('</body>', () => `<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>\n</body>`)
      this.emitFile({ type: 'asset', fileName: FILE_NAME, source: html })
    },
  }
}

export default defineConfig({
  base: './',
  mode: 'single',
  publicDir: false,
  build: { target: 'es2020', outDir: 'release', emptyOutDir: false, assetsInlineLimit: Infinity, modulePreload: false },
  resolve: { alias: { 'virtual:pwa-register': path('./src/lib/pwa-register-stub.ts') } },
  plugins: [react(), singleFile()],
})
