// 用几种豆包音色念同样几句，生成试听：node tools/voice/doubao-sample.mjs
import { writeFileSync } from 'node:fs'
import { RATE, readKey, speak } from './doubao.mjs'
import { join, polish, toMp3 } from './sound.mjs'

const VOICES = [
  ['儿童绘本', 'zh_female_xiaoxue_uranus_bigtts'],
  ['少儿故事', 'zh_female_shaoergushi_uranus_bigtts'],
  ['萌丫头', 'zh_female_mengyatou_uranus_bigtts'],
  ['甜美小源', 'zh_female_tianmeixiaoyuan_uranus_bigtts'],
]
const STYLE = '用亲切、活泼、有耐心的幼儿园老师的语气，对四五岁的小朋友说话'
const LINES = [
  ['你好呀，我是啾啾！想玩哪一个？', 0.8],
  ['这里有五个苹果，又来了两个，现在一共有几个？', 0.9],
  ['哇，太厉害啦！还剩下三只小鸡！', 0.8],
  ['一', 0.4], ['二', 0.4], ['三', 0.3],
]

try {
  const key = readKey()
  let made = 0
  for (const [name, speaker] of VOICES) {
    try {
      const parts = []
      for (const [text, pause] of LINES) parts.push({ samples: polish(await speak(text, { key, speaker, style: STYLE }), RATE), pause })
      writeFileSync(new URL(`../../release/豆包-${name}.mp3`, import.meta.url), toMp3(join(parts, RATE), RATE, 64))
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
