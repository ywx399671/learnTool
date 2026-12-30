// 核对云端生成的录音：node tools/voice/qwen/import.mjs [zip 文件或文件夹]
// 人工听过没问题、只是识别听错的：node tools/voice/qwen/import.mjs --ok 五 九
// 结果存在 wav/qwen，不会改动应用里的声音
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))
const out = here('../wav/qwen/')

if (isMainThread) {
  const { allLines } = await import('./lines.mjs')
  const cache = `${out}done.json`
  const done = existsSync(cache) ? JSON.parse(readFileSync(cache, 'utf8')) : {}
  if (process.argv[2] === '--ok') {
    for (const word of process.argv.slice(3)) {
      const key = word.replace(/[，：。！？《》.,!?]/g, '')
      if (!done[key]) throw new Error(`还没有这一句的录音：${word}`)
      done[key].errors = 0
    }
    writeFileSync(cache, JSON.stringify(done))
    console.log('已记为通过')
    process.exit(0)
  }
  let from = process.argv[2] ?? here('../wav/qwen-voice.zip')
  if (!existsSync(from)) throw new Error(`找不到 ${from}`)
  mkdirSync(`${out}pcm`, { recursive: true })
  if (statSync(from).isFile()) {
    mkdirSync(`${out}raw`, { recursive: true })
    execFileSync('C:/Windows/System32/tar.exe', ['-xf', from, '-C', `${out}raw`])
    from = `${out}raw`
  }
  const all = await allLines()
  // 没变过的录音不重复核对
  const jobs = all.map((l) => ({ ...l, file: `${from}/${l.id}.wav` })).filter((l) => existsSync(l.file))
    .map((l) => ({ ...l, stamp: statSync(l.file).size + ':' + Math.round(statSync(l.file).mtimeMs) })).filter((l) => done[l.key]?.stamp !== l.stamp)
  console.log(`共 ${all.length} 句，这次核对 ${jobs.length} 句`)
  let count = 0
  const save = () => writeFileSync(cache, JSON.stringify(done))
  await Promise.all([0, 1].map(() => new Promise((resolve, reject) => {
    if (!jobs.length) return resolve()
    const worker = new Worker(new URL(import.meta.url), { workerData: { out } })
    const send = () => { const l = jobs.pop(); worker.postMessage({ ...l, before: done[l.key]?.errors ?? Infinity }) }
    const give = () => (jobs.length ? send() : worker.terminate().then(resolve))
    worker.on('error', reject)
    worker.on('message', ({ key, ...result }) => {
      // 重念的不如原来的就不换
      if (result.kept) done[key] = result
      else done[key].stamp = result.stamp
      if (++count % 100 === 0) { save(); console.log(`已核对 ${count} 句`) }
      give()
    })
    give()
  })))
  save()
  const missing = all.filter((l) => !done[l.key]), bad = all.filter((l) => done[l.key]?.errors)
  console.log(`通过 ${all.length - missing.length - bad.length} 句，没通过 ${bad.length} 句，还没有录音 ${missing.length} 句`)
  for (const l of bad) console.log(`  ${l.text} → ${done[l.key].heard || '没听清'}`)
  if (bad.length || missing.length) console.log('再运行 node tools/voice/qwen/notebook.mjs，会只重念这些句子')
  console.log('识别查不出声调，古诗、认字和多音字还要人工听一遍')
  process.exit(0)
} else {
  const { RATE, check } = await import('../speak.mjs')
  const { polish } = await import('../sound.mjs')
  const readWav = (file) => {
    const b = readFileSync(file)
    let p = 12
    while (b.toString('latin1', p, p + 4) !== 'data') { p += 8 + b.readUInt32LE(p + 4); if (p + 8 > b.length) throw new Error(`录音不完整：${file}`) }
    if (b.readUInt32LE(24) !== RATE || b.readUInt16LE(34) !== 16) throw new Error(`录音格式不对：${file}`)
    const d = b.subarray(p + 8, p + 8 + b.readUInt32LE(p + 4))
    return Float32Array.from({ length: d.length >> 1 }, (_, i) => d.readInt16LE(i * 2) / 32768)
  }
  parentPort.on('message', ({ key, text, file, id, stamp, before }) => {
    const samples = polish(readWav(file), RATE)
    const { heard, errors } = check([samples], text)
    // 没通过的也留着，方便人工听
    const kept = errors <= before
    if (kept) writeFileSync(`${workerData.out}pcm/${id}.pcm`, Buffer.from(Int16Array.from(samples, (v) => v * 32767).buffer))
    parentPort.postMessage({ key, id, stamp, seconds: samples.length / RATE, errors, heard, kept })
  })
}
