// 生成全部配音：node tools/voice/make.mjs [声音编号]
// 只补缺的句子，原始声音存在 wav/编号/pcm；再用 pack.mjs 打包进应用
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))
const NUMBERS = [...'一二三四五六七八九十']

if (isMainThread) {
  const { listClauses } = await import('./list-lines.mjs')
  const sid = Number(process.argv[2] ?? 23)
  const dir = here(`./wav/${sid}/`)
  mkdirSync(dir, { recursive: true })
  const cachePath = dir + 'done.json'
  // 单个数字直接念会带杂音，是另外挑好存下来的（pick-numbers.mjs）
  const done = JSON.parse(readFileSync(here(`./numbers/${sid}.json`), 'utf8'))
  if (existsSync(cachePath)) Object.assign(done, JSON.parse(readFileSync(cachePath, 'utf8')))
  const clauses = [...(await listClauses())]
  const fresh = clauses.filter(([key]) => !done[key]).length
  console.log(`共 ${clauses.length} 句，需要生成 ${fresh} 句`)

  let count = 0
  const workers = [0, 1].map(() => new Worker(new URL(import.meta.url), { workerData: { sid } }))
  const run = (jobs) => Promise.all(workers.map((worker) => new Promise((resolve, reject) => {
    const give = () => (jobs.length ? worker.postMessage(jobs.pop()) : resolve())
    worker.removeAllListeners()
    worker.on('error', reject)
    worker.on('message', (results) => {
      for (const r of results) {
        if (!done[r.key] || r.errors < done[r.key].errors)
        {
          writeFileSync(`${dir}pcm/${r.key}.pcm`, r.pcm)
          done[r.key] = { mp3: Buffer.from(r.mp3).toString('base64'), seconds: r.seconds, errors: r.errors, heard: r.heard }
        }
      }
      if (++count % 50 === 0) { writeFileSync(cachePath, JSON.stringify(done)); console.log(`已处理 ${count} 组`) }
      give()
    })
    give()
  })))

  // 每轮每句只试一次；没通过的换个语速进下一轮
  // 诗句和英文念得慢一点，方便跟读
  const verses = new Set(JSON.parse(readFileSync(here('../../src/data/poems.json'), 'utf8')).flatMap((p) => p.lines))
  const slower = (text) => (verses.has(text) ? 0.88 : /^[\x20-\x7e]+$/.test(text) ? 0.92 : 1)
  const isNumber = (key) => NUMBERS.includes(key)
  const { unreadable } = await import('./speak.mjs')
  const unknown = clauses.flatMap(([, text]) => unreadable(text))
  if (unknown.length) throw new Error(`模型不认识：${[...new Set(unknown)].join(' ')}，请补到 lexicon-extra.txt`)
  for (const [i, speed] of [0.88, 0.94, 0.82, 0.97, 0.8, 0.9, 0.86, 1].entries()) {
    const bare = i % 2 === 1
    const todo = clauses.filter(([key]) => !isNumber(key) && (!done[key] || done[key].errors))
    if (!todo.length) break
    await run(todo.sort(() => Math.random() - 0.5).map((c) => ({ item: c, speed: speed * slower(c[1]), bare })))
    writeFileSync(cachePath, JSON.stringify(done))
    console.log(`语速 ${speed} 之后还有 ${clauses.filter(([key]) => !isNumber(key) && done[key].errors).length} 句没通过`)
  }

  const doubtful = clauses.filter(([key]) => done[key].errors)
  console.log(`完成；需要留意 ${doubtful.length} 句。接着运行 node tools/voice/pack.mjs ${sid} 音调`)
  for (const [key] of doubtful) console.log(`  ${key} → ${done[key].heard} (${done[key].errors})`)
  process.exit(0)
} else {
  const { RATE, speakAlone } = await import('./speak.mjs')
  const { toMp3 } = await import('./sound.mjs')
  const { sid } = workerData
  const pcmDir = here(`./wav/${sid}/pcm/`)
  mkdirSync(pcmDir, { recursive: true })
  const pack = (key, r) => ({ key, pcm: Buffer.from(Int16Array.from(r.samples, (v) => v * 32767).buffer), mp3: toMp3(r.samples, RATE, 32), seconds: r.samples.length / RATE, errors: r.errors, heard: r.heard })
  parentPort.on('message', ({ item, speed, bare }) => parentPort.postMessage([pack(item[0], speakAlone(item[1], sid, speed, bare))]))
}
