// 从完整字体里只留下应用用到的字，生成 src/fonts：node tools/fonts/make.mjs <放原始字体的文件夹>
// 文件夹里放 ZCOOLKuaiLe.ttf、Baloo2.ttf、WenKaiGB.ttf，下载地址见 README；只放要重做的也行，其余保持不变
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import subsetFont from 'subset-font'

const from = process.argv[2]
if (!from) throw new Error('请写上放原始字体的文件夹')
const src = new URL('../../src/', import.meta.url)

const files = readdirSync(src, { recursive: true }).map(String).filter((f) => /\.(tsx?|json)$/.test(f) && !/test\.ts$|clips\.json$|coverage\.json$/.test(f))
const read = (f) => readFileSync(new URL(f.replaceAll('\\', '/'), src), 'utf8')
const unique = (text) => [...new Set(text)].filter((c) => c > ' ').sort().join('')

const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('')
// 小学的题目用系统字体，标题字体只要游戏名和图标上的字
const isQuiz = (f) => /^primary[\\/]/.test(f)
const labels = files.filter(isQuiz).flatMap((f) => [...read(f).matchAll(/(?:name|icon): '([^']+)'/g)].map((m) => m[1]))
const all = unique([...files.filter((f) => !isQuiz(f)).map(read), ...labels].join(''))
const chinese = [...all].filter((c) => /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef·—…“”‘’]/.test(c)).join('')
// 楷体只用在古诗、认字和词语上
const kai = [...unique(files.filter((f) => /data[\\/](poems|hanzi|words|magic)\.json$/.test(f)).map(read).join('') + '，。？！：、·山')].filter((c) => chinese.includes(c)).join('')

/** 字体里真正有的字：读 cmap 表（格式 4 和 12） */
function charsIn(font) {
  const v = new DataView(font.buffer, font.byteOffset, font.byteLength)
  let cmap = 0
  for (let i = 0; i < v.getUint16(4); i++) if (v.getUint32(12 + i * 16) === 0x636d6170) cmap = v.getUint32(20 + i * 16)
  const has = new Set()
  for (let i = 0; i < v.getUint16(cmap + 2); i++) {
    const t = cmap + v.getUint32(cmap + 8 + i * 8)
    if (v.getUint16(t) === 12) {
      for (let g = 0; g < v.getUint32(t + 12); g++) for (let c = v.getUint32(t + 16 + g * 12); c <= v.getUint32(t + 20 + g * 12); c++) has.add(c)
    } else if (v.getUint16(t) === 4) {
      const n = v.getUint16(t + 6) / 2
      for (let s = 0; s < n; s++) {
        const end = v.getUint16(t + 14 + s * 2), start = v.getUint16(t + 16 + (n + s) * 2)
        const delta = v.getUint16(t + 16 + (2 * n + s) * 2), at = t + 16 + (3 * n + s) * 2, range = v.getUint16(at)
        for (let c = start; c <= end && c < 0xffff; c++) {
          const glyph = range ? v.getUint16(at + range + (c - start) * 2) : c
          if (glyph && ((glyph + delta) & 0xffff)) has.add(c)
        }
      }
    }
  }
  return has
}

const coverage = JSON.parse(read('fonts/coverage.json'))
const jobs = [
  ['kuaile', 'ZCOOLKuaiLe.ttf', chinese, {}],
  ['baloo', 'Baloo2.ttf', ascii + '×−·', { variationAxes: { wght: 800 } }],
  ['kai', 'WenKaiGB.ttf', ascii + kai, {}],
]
for (const [name, file, text, options] of jobs) {
  if (!existsSync(join(from, file))) { console.log(`没有 ${file}，${name} 保持不变`); continue }
  const font = readFileSync(join(from, file))
  const has = charsIn(font)
  coverage[name] = [...text].filter((c) => has.has(c.codePointAt(0))).join('')
  const missing = [...text].filter((c) => !has.has(c.codePointAt(0))).join('')
  if (missing) console.log(`${file} 里没有这些字，会用系统字体：${missing}`)
  const out = await subsetFont(font, text, { targetFormat: 'woff2', ...options })
  writeFileSync(new URL(`fonts/${name}.woff2`, src), out)
  console.log(name, `${[...text].length} 字`, `${Math.round(out.length / 1024)} KB`)
}
writeFileSync(new URL('fonts/coverage.json', src), `${JSON.stringify(coverage, null, 1)}\n`)
