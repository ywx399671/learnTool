// 用微软云的几种声音念同样几句：node tools/voice/azure-sample.mjs
import { writeFileSync } from 'node:fs'
import { RATE, readKey, speak } from './azure.mjs'
import { join, polish, toMp3 } from './sound.mjs'

const VOICES = [
  ['晓晓-亲切', { voice: 'zh-CN-XiaoxiaoNeural', style: 'affectionate', rate: -8 }],
  ['晓晓-开心', { voice: 'zh-CN-XiaoxiaoNeural', style: 'cheerful', rate: -10 }],
  ['晓双-童声', { voice: 'zh-CN-XiaoshuangNeural', style: 'chat', rate: -8 }],
]
const LINES = [
  ['你好呀，我是啾啾！想玩哪一个？', 0.8],
  ['这里有五个苹果，又来了两个，现在一共有几个？', 0.9],
  ['哇，太厉害啦！还剩下三只小鸡！', 0.8],
  ['一', 0.4], ['二', 0.4], ['三', 0.3],
]

try {
  const account = readKey()
  let made = 0
  for (const [name, options] of VOICES) {
    try {
      const parts = []
      for (const [text, pause] of LINES) parts.push({ samples: polish(await speak(text, { ...account, ...options }), RATE), pause })
      writeFileSync(new URL(`../../release/微软-${name}.mp3`, import.meta.url), toMp3(join(parts, RATE), RATE, 64))
      console.log(`完成：${name}`)
      made++
    } catch (e) {
      console.log(`失败：${name}：${e.message}`)
    }
  }
  if (!made) process.exitCode = 1
} catch (e) {
  console.log(e.message)
  process.exitCode = 1
}
