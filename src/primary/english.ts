import { pick, sample, shuffle } from '../lib/random'
import type { PrimaryGradeId } from '../lib/state'
import { choose, order, type Make, type PrimaryGame, type Quiz } from './quiz'
import { READING, SENTENCES } from './english-texts'
import { pictureOf, WORDS, wordsOf, type Word } from './words'

const why = ([en, zh]: Word) => `${en} 的意思是“${zh}”。`

/** 两个单词有多像：开头一样、长度接近、共同的字母多 */
const alike = (a: string, b: string) =>
  (a[0] === b[0] ? 3 : 0) + (a.at(-1) === b.at(-1) ? 1 : 0) - Math.abs(a.length - b.length) + [...new Set(a)].filter((c) => b.includes(c)).length

/** 听单词选图或选意思 → 听单词选拼写 → 听句子选意思 → 听句子排单词 */
const listening = (grade: PrimaryGradeId): Make => {
  const lists = WORDS[grade].map(wordsOf)
  const sentences = SENTENCES[grade].trim().split('\n').map((l) => l.trim().split('|') as Word)
  return (level): Quiz => {
    if (level === 1) {
      const list = [...lists[0], ...lists[2]]
      const drawn = lists.flat().filter(([en]) => pictureOf(en))
      if (drawn.length >= 6 && Math.random() < 0.6) {
        const four = sample(drawn, 4)
        const word = four[0]
        return choose('听一听，是哪一个？', word[1], four.map((w) => w[1]), why(word), { listen: word[0], pictures: Object.fromEntries(four.map(([en, zh]) => [zh, pictureOf(en)!])) })
      }
      const word = pick(list)
      return choose('听一听，是什么意思？', word[1], shuffle(list).map((w) => w[1]), why(word), { listen: word[0] })
    }
    if (level === 2) {
      const list = lists.flat()
      const word = pick(list)
      const near = shuffle(list.filter((w) => w[0] !== word[0])).sort((a, b) => alike(word[0], b[0]) - alike(word[0], a[0]))
      return choose('听一听，是哪个单词？', word[0], near.slice(0, 3).map((w) => w[0]), why(word), { listen: word[0], cover: word[1] })
    }
    const sentence = pick(sentences)
    const [en, zh] = sentence
    if (level === 3) return choose('听一听，这句话是什么意思？', zh, shuffle(sentences).map((s) => s[1]), `${en} ${zh}`, { listen: en })
    return order('听一听，把句子排好', en.split(' '), `${en} ${zh}`, ' ', { listen: en, cover: zh })
  }
}

/** 英文和图片、中文连线 */
const matching = (grade: PrimaryGradeId): Make => {
  const lists = WORDS[grade].map(wordsOf)
  return (level): Quiz => {
    const list = lists[level - 1]
    const drawn = list.filter(([en]) => pictureOf(en))
    const withPictures = drawn.length >= 5 && Math.random() < 0.5
    const words = sample(withPictures ? drawn : list, level > 2 ? 5 : 4)
    return {
      kind: 'match', key: words.map((w) => w[0]).sort().join(), ask: withPictures ? '先点单词，再点它的图片' : '先点单词，再点它的意思',
      answer: words.map((w) => w.join(' ')).join('，'), left: words.map((w) => w[0]), right: shuffle(words.map((w) => w[1])),
      pairs: Object.fromEntries(words), pictures: withPictures ? Object.fromEntries(words.map(([en, zh]) => [zh, pictureOf(en)!])) : undefined,
      why: '全部配对成功！', hint: '不是这一对，再看一看。',
    }
  }
}

/** 把打乱的字母排成单词；词组就排单词。后两级要听着拼 */
const spelling = (grade: PrimaryGradeId): Make => {
  const lists = WORDS[grade].map(wordsOf)
  const fits = ([en]: Word, level: number) => (en.includes(' ') ? en.split(' ').length > 2 : /^[A-Za-z]+$/.test(en) && en.length > 2 && en.length <= (level === 1 ? 6 : 9))
  return (level): Quiz => {
    const own = lists[level - 1].filter((w) => fits(w, level))
    const word = pick(own.length >= 8 ? own : lists.flat().filter((w) => fits(w, level)))
    const [en, zh] = word
    const phrase = en.includes(' ')
    const ask = phrase ? '把单词排成词组' : '把字母排成单词'
    const parts = phrase ? en.split(' ') : [...en]
    const gap = phrase ? ' ' : ''
    return level > 2
      ? order(`听一听，${ask}`, parts, why(word), gap, { listen: en, cover: zh })
      : order(ask, parts, why(word), gap, { show: zh })
  }
}

interface Passage { text: string; asks: string[][] }
/** 短文题库：空行隔开两篇；第一行是短文（/ 表示换行），后面每行是“问题|答案|干扰|干扰|干扰|讲解” */
const passages = (text: string): Passage[] => text.trim().split(/\n\s*\n/).map((block) => {
  const [first, ...asks] = block.trim().split('\n').map((l) => l.trim())
  return { text: first.replaceAll(' / ', '\n'), asks: asks.map((a) => a.split('|')) }
})
const reading = (grade: PrimaryGradeId): Make => {
  const levels = READING[grade].map(passages)
  return (level): Quiz => {
    const { text, asks } = pick(levels[level - 1])
    const [ask, answer, ...rest] = pick(asks)
    return choose(ask, answer, rest.slice(0, -1), rest[rest.length - 1], { passage: text })
  }
}

/** 英语小摊的后四个游戏，各年级玩法一样，单词、句子和短文不同 */
export const englishModes = (grade: PrimaryGradeId): PrimaryGame[] => [
  { name: '听一听', icon: '', skill: '听懂单词和句子，从听词选图到听句子排词', home: '每天听一小段英语儿歌或对话', make: listening(grade) },
  { name: '配一配', icon: 'Aa', skill: '把英语单词和图片、意思连起来', home: '做几张单词卡，和孩子玩翻牌配对', make: matching(grade) },
  { name: '拼一拼', icon: '', skill: '记住单词的拼写，能听着拼出来', home: '用字母磁贴或写字板拼一个今天学的词', make: spelling(grade) },
  { name: '读一读', icon: 'A', skill: '读懂对话和小短文，能找到答案', home: '一起读一页英语绘本，问一个小问题', make: reading(grade) },
]
