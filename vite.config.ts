import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // 相对路径：放在域名根目录或子目录（如 GitHub Pages）都能用
  base: './',
  // 配音包按资源文件处理，测试里才能用 ?inline 读取
  assetsInclude: ['**/*.bin'],
  build: { target: 'es2020' },
  plugins: [
    react(),
    VitePWA({
      // 不自动刷新，避免孩子玩到一半页面重载；在家长区手动更新
      registerType: 'prompt',
      includeAssets: ['apple-touch-icon.png', 'icon.svg'],
      manifest: {
        name: 'JOJO乐园',
        short_name: 'JOJO乐园',
        description: '学前教育和小学互动小游戏',
        lang: 'zh-CN',
        display: 'standalone',
        orientation: 'any',
        background_color: '#C4EBE6',
        theme_color: '#C4EBE6',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp,webmanifest,bin,woff2}'],
        // 配音包有几 MB，也要离线可用
        maximumFileSizeToCacheInBytes: 40 * 1024 * 1024,
        navigateFallback: 'index.html',
      },
    }),
  ],
})
