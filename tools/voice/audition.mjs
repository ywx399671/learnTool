// 把几个声音的试听录音做成一个网页：node tools/voice/audition.mjs 23 3 …
import { readFileSync, writeFileSync } from 'node:fs'
const names = '甲乙丙丁'
const cards = process.argv.slice(2).map((sid, i) => {
  const mp3 = readFileSync(new URL(`./models/demo-${sid}.mp3`, import.meta.url)).toString('base64')
  return `<li><b>声音${names[i]}</b><audio controls preload="metadata" src="data:audio/mpeg;base64,${mp3}"></audio></li>`
})
writeFileSync(new URL('../../release/声音试听.html', import.meta.url), `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>声音试听</title>
<style>body{font:18px/1.6 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;background:#bde7f5;color:#24384a;margin:0;padding:24px}main{max-width:620px;margin:auto}ul{list-style:none;padding:0;display:grid;gap:14px}li{background:#fff;border-radius:16px;padding:16px 20px;display:grid;gap:8px}audio{width:100%}</style>
<main><h1>选一个声音</h1><p>每段内容相同：打招呼、数数题、数一到五、发贴纸。</p><ul>${cards.join('')}</ul></main></html>`)
