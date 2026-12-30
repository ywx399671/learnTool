// 做一个可以在 Google Colab 免费显卡上运行的笔记本：node tools/voice/qwen/notebook.mjs
// 只放还没通过核对的句子；加 --all 则全部重念
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { TRIAL, REF_TEXT, allLines } from './lines.mjs'

const read = (p) => readFileSync(new URL(p, import.meta.url))
const report = new URL('../wav/qwen/done.json', import.meta.url)
const done = existsSync(report) && !process.argv.includes('--all') ? JSON.parse(readFileSync(report, 'utf8')) : {}
const all = await allLines()
const slim = ({ id, text }) => ({ id, text })
const lines = all.filter((l) => done[l.key]?.errors !== 0)
for (const key of TRIAL) if (!all.some((l) => l.key === key)) throw new Error(`台词里没有：${key}`)
const trial = lines.filter((l) => TRIAL.includes(l.key))
const batch = new Date().toISOString().slice(0, 16).replace(/\D/g, '')
const data = Buffer.from(JSON.stringify({ batch, ref: read('ref.wav').toString('base64'), refText: REF_TEXT, trial: trial.map(slim), lines: lines.map(slim) })).toString('base64')

const cells = read('run.py').toString('utf8').replaceAll('\r', '').split(/^# %%/m).slice(1).map((part) => {
  const markdown = part.startsWith(' [markdown]')
  const body = part.slice(part.indexOf('\n') + 1).trimEnd()
  const source = (markdown ? body.replace(/^# ?/gm, '') : body.replace('@@DATA@@', () => data)).split(/(?<=\n)/)
  return markdown ? { cell_type: 'markdown', metadata: {}, source } : { cell_type: 'code', metadata: {}, execution_count: null, outputs: [], source }
})
writeFileSync(new URL('../../../release/千问配音.ipynb', import.meta.url), JSON.stringify({
  nbformat: 4, nbformat_minor: 0,
  metadata: { accelerator: 'GPU', colab: { gpuType: 'T4' }, kernelspec: { name: 'python3', display_name: 'Python 3' } },
  cells,
}))
console.log(`release/千问配音.ipynb：试听 ${trial.length} 句，全套 ${lines.length} 句`)
process.exit(0)
