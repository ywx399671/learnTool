import data from '../data/english.json'
import pictures from '../data/words.json'
import { pick, randInt, sample, shuffle } from '../lib/random'
import type { Level } from '../lib/state'
import type { Choice, PickQuestion } from './pick'

// 英文一律用完整的短句：既是启蒙的好习惯，也比孤零零一个单词念得清楚
export interface EnglishWord { zh: string; en: string; one: string; many: string; emoji: string; group: string }
export const WORDS: EnglishWord[] = data.words.map((w) => {
  const p = pictures.find((x) => x.word === w.zh)!
  return { ...w, emoji: p.emoji, group: p.group }
})
const word = (en: string) => WORDS.find((w) => w.en === en)!

const FIND = '听一听，再找一找。'
const RIGHT = '答对啦，真棒！'
const AGAIN = '不是这一个，再听一听。'
const LIT = '亮起来的就是它，点一点。'

const where = (en: string) => `Where is the ${en}?`
const itIs = (w: EnglishWord) => `It is ${w.one}!`

/** 5 岁 英语单词 */
export function makeWords(level: Level): PickQuestion {
  const answer = pick(WORDS)
  const same = WORDS.filter((w) => w !== answer && w.group === answer.group)
  const all = WORDS.filter((w) => w !== answer)
  const others = level <= 2 ? sample(all, level + 1) : shuffle(same).slice(0, level === 3 ? 3 : 5)
  return {
    key: answer.en,
    prompt: `${FIND}|${where(answer.en)}`,
    praise: `答对啦！这是${answer.zh}！|${itIs(answer)}`,
    reveal: `${answer.zh}在这里，点一点${answer.zh}。|${itIs(answer)}`,
    answer: answer.en,
    choices: shuffle([answer, ...others]).map((w) => ({
      id: w.en, label: w.en, face: { kind: 'picture', emoji: w.emoji }, hint: `这是${w.zh}，再找一找。|${where(answer.en)}`,
    })),
  }
}

const isRed = (en: string) => `It is ${en}!`
const digit = (n: number) => `This is number ${data.numbers[n - 1]}!`
const canSee = (n: number, w: EnglishWord) => `I can see ${data.numbers[n - 1]} ${n === 1 ? w.en : w.many}.`

function colorsFor(n: number) {
  for (;;) {
    const list = sample(data.colors, n)
    if (!data.avoidTogether.some((bad) => bad.every((en) => list.some((c) => c.en === en)))) return list
  }
}

const numberChoices = (answer: number, size: number, max: number) => {
  const start = Math.max(1, Math.min(max - size + 1, answer - randInt(0, size - 1)))
  return Array.from({ length: size }, (_, i) => start + i)
}

/** 5 岁 颜色和数字 */
export function makeColors(level: Level): PickQuestion {
  if (level === 1) {
    const list = colorsFor(3)
    const answer = list[0]
    return {
      key: answer.en,
      prompt: `${FIND}|${where(`${answer.en} one`)}`,
      praise: `${RIGHT}|${isRed(answer.en)}`,
      reveal: `${LIT}|${isRed(answer.en)}`,
      answer: answer.en,
      choices: shuffle(list).map((c) => ({
        id: c.en, label: c.en, face: { kind: 'blob', hex: c.hex }, hint: `这是${c.zh}，再找一找。|${where(`${answer.en} one`)}`,
      })),
    }
  }
  if (level <= 3) {
    const max = level === 2 ? 5 : 10
    const answer = randInt(1, max)
    const line = where(`number ${data.numbers[answer - 1]}`)
    return {
      key: `n${answer}`,
      prompt: `${FIND}|${line}`,
      praise: `${RIGHT}|${digit(answer)}`,
      reveal: `${LIT}|${digit(answer)}`,
      answer: String(answer),
      choices: numberChoices(answer, level + 1, max).map((n) => ({
        id: String(n), label: `number ${n}`, face: { kind: 'text', text: String(n) }, hint: `${AGAIN}|${line}`,
      })),
    }
  }
  const item = word(pick(data.counted))
  const answer = randInt(2, 5)
  const line = canSee(answer, item)
  return {
    key: `${item.en}${answer}`,
    prompt: `${FIND}|${line}`,
    praise: `${RIGHT}|${line}`,
    reveal: `${LIT}|${line}`,
    answer: String(answer),
    choices: shuffle(numberChoices(answer, 4, 5)).map((n) => ({
      id: String(n), label: `${n} ${item.many}`, face: { kind: 'group', emoji: item.emoji, n }, hint: `${AGAIN}|${line}`,
    })),
  }
}

const ALPHABET = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']
const letterWhere = (l: string) => where(`letter ${l}`)
const letterIs = (l: string) => `It is the letter ${l}!`
const isFor = (w: EnglishWord) => `${w.en[0].toUpperCase()} is for ${w.en}!`
const SMALL = '找一找，它的小写字母是哪一个？'
const FIRST = '听一听，它的第一个字母是什么？'

/** 6 岁 字母：大写 → 易混大写 → 大小写配对 → 单词的首字母 */
export function makeLetters(level: Level): PickQuestion {
  const target = level === 4 ? word(pick(data.phonics)) : undefined
  const answer = target ? target.en[0].toUpperCase() : pick(ALPHABET)
  const near = shuffle([...(data.lookalikes.find((g) => g.includes(answer)) ?? '')].filter((l) => l !== answer))
  const far = shuffle(ALPHABET.filter((l) => l !== answer && !near.includes(l)))
  // 小写 l 和大写 I 等在屏幕上几乎一样，配对时不放在一起
  const pool = level === 1 ? far : level === 3 ? far.filter((l) => !'IL'.includes(l)) : [...near, ...far]
  const line = target ? `It is ${target.one}!` : letterWhere(answer)
  const ask = target ? FIRST : level === 3 ? SMALL : FIND
  const done = target ? isFor(target) : letterIs(answer)
  return {
    key: target ? target.en : answer + level,
    prompt: `${ask}|${line}`,
    praise: `${RIGHT}|${done}`,
    reveal: `${LIT}|${done}`,
    answer,
    stage: target ? { kind: 'picture', emoji: target.emoji } : level === 3 ? { kind: 'text', text: answer } : undefined,
    choices: shuffle([answer, ...pool.slice(0, level === 1 ? 2 : 3)]).map((l): Choice => ({
      id: l, label: `letter ${l}`, face: { kind: 'text', text: level === 3 ? l.toLowerCase() : l }, hint: `${AGAIN}|${line}`,
    })),
  }
}

const like = (w: EnglishWord) => `I like ${w.many}.`
const likeBoth = ([a, b]: string[]) => `I like ${word(a).many} and ${word(b).many}.`
const isAt = (en: string, place: string) => `The ${en} is ${place} the table.`

/** 6 岁 英语句子：I like… → and → on / under / next to / behind */
export function makeSentences(level: Level): PickQuestion {
  const build = (line: string, answer: string, choices: Omit<Choice, 'hint'>[]): PickQuestion => ({
    key: line, prompt: `${FIND}|${line}`, praise: `${RIGHT}|${line}`, reveal: `${LIT}|${line}`, answer,
    choices: shuffle(choices).map((c) => ({ ...c, hint: `${AGAIN}|${line}` })),
  })
  if (level === 1) {
    const list = sample(data.liked, 4).map(word)
    return build(like(list[0]), list[0].en, list.map((w) => ({ id: w.en, label: w.many, face: { kind: 'picture', emoji: w.emoji } })))
  }
  if (level === 2) {
    const list = sample(data.pairs, 4)
    return build(likeBoth(list[0]), list[0].join(), list.map((p) => ({ id: p.join(), label: p.join(' and '), face: { kind: 'pair', emojis: p.map((en) => word(en).emoji) } })))
  }
  const animal = pick(data.hiders)
  const places = sample(data.places, level === 3 ? 3 : 4)
  // 第 4 级动物也不同，要同时听清“谁”和“在哪里”
  const other = pick(data.hiders.filter((h) => h !== animal))
  const options = level === 3
    ? places.map((p) => [animal, p])
    : [[animal, places[0]], [animal, places[1]], [other, places[0]], [other, places[1]]]
  return build(isAt(animal, places[0]), `${animal} ${places[0]}`, options.map(([en, p]) => ({
    id: `${en} ${p}`, label: `${en} ${p}`, face: { kind: 'place', emoji: word(en).emoji, where: p },
  })))
}

const bigOne = (big: boolean, en: string) => `${big ? 'big' : 'small'} ${en}`
const aThing = (en: string) => `It is a ${en}!`
const SHAPE_COLORS = data.colors.filter((c) => data.shapeColors.includes(c.en))
const BIG_SHAPES = ['circle', 'star']

/** 5 岁 大小形状：大和小 → 形状 → 颜色加形状 → 大小、颜色、形状一起听 */
export function makeSizes(level: Level): PickQuestion {
  const build = (thing: string, done: string, answer: string, choices: Omit<Choice, 'hint'>[]): PickQuestion => ({
    key: thing, prompt: `${FIND}|${where(thing)}`, praise: `${RIGHT}|${aThing(done)}`, reveal: `${LIT}|${aThing(done)}`, answer,
    choices: shuffle(choices).map((c) => ({ ...c, hint: `${AGAIN}|${where(thing)}` })),
  })
  if (level === 1) {
    const [a, b] = sample(data.sized, 2)
    const big = Math.random() < 0.5
    const face = (en: string, isBig: boolean) => ({ id: bigOne(isBig, en), label: bigOne(isBig, en), face: { kind: 'sized' as const, emoji: word(en).emoji, scale: isBig ? 1 : 0.45 } })
    return build(bigOne(big, a), bigOne(big, a), bigOne(big, a), [face(a, true), face(a, false), face(b, big)])
  }
  const [main, other] = (() => {
    for (;;) {
      const pair = sample(SHAPE_COLORS, 2)
      if (!data.avoidTogether.some((bad) => bad.every((en) => pair.some((c) => c.en === en)))) return pair
    }
  })()
  const face = (c: typeof main, shape: string, scale = 1) => {
    const name = `${scale < 1 ? 'small' : 'big'} ${c.en} ${shape}`
    return { id: name, label: name, face: { kind: 'shape' as const, shape, hex: c.hex, scale } }
  }
  if (level === 2) {
    const shapes = sample(data.shapes, 4)
    return build(shapes[0], shapes[0], `big ${main.en} ${shapes[0]}`, shapes.map((s) => face(main, s)))
  }
  if (level === 3) {
    const [s, t] = sample(data.shapes, 2)
    return build(`${main.en} ${s}`, `${main.en} ${s}`, `big ${main.en} ${s}`, [face(main, s), face(main, t), face(other, s), face(other, t)])
  }
  const [s, t] = shuffle(BIG_SHAPES)
  const big = Math.random() < 0.5
  const scale = big ? 1 : 0.5
  return build(bigOne(big, `${main.en} ${s}`), `${main.en} ${s}`, `${big ? 'big' : 'small'} ${main.en} ${s}`,
    [face(main, s, scale), face(main, s, big ? 0.5 : 1), face(other, s, scale), face(main, t, scale)])
}

const SPELL = {
  first: '听一听，第一个字母不见了，是哪一个？',
  last: '听一听，最后一个字母不见了，是哪一个？',
  middle: '听一听，中间的字母不见了，是哪一个？',
  whole: '听一听，是哪一个单词？',
}
const CONSONANTS = [...'bcdfghkmnprst']

/** 6 岁 拼单词：补第一个字母 → 最后一个 → 中间的元音 → 从相似的词里认出来 */
export function makeSpell(level: Level): PickQuestion {
  const how = (['first', 'last', 'middle', 'whole'] as const)[level - 1]
  const en = how === 'whole' ? pick(Object.keys(data.alike)) : pick(data.spell[how])
  const w = word(en)
  const at = how === 'first' ? 0 : how === 'last' ? en.length - 1 : en.search(/[aeiou]/)
  const letter = en[at]
  const others = how === 'whole' ? data.alike[en as keyof typeof data.alike]
    : how === 'middle' ? sample([...'aeiou'].filter((v) => v !== letter), 3)
      // c 和 k 听起来一样，不放在一起
      : sample(CONSONANTS.filter((c) => c !== letter && !('ck'.includes(letter) && 'ck'.includes(c))), 3)
  const answer = how === 'whole' ? en : letter
  return {
    key: en, prompt: `${SPELL[how]}|${itIs(w)}`, praise: `${RIGHT}|${itIs(w)}`, reveal: `${itIs(w)}|${LIT}`, answer,
    stage: how === 'whole' ? { kind: 'picture', emoji: w.emoji } : { kind: 'spell', emoji: w.emoji, text: `${en.slice(0, at)}_${en.slice(at + 1)}`, whole: en },
    choices: shuffle([answer, ...others]).map((t) => ({ id: t, label: t, face: { kind: how === 'whole' ? 'word' : 'text', text: t }, hint: `${AGAIN}|${itIs(w)}` })),
  }
}

export const englishLines = () => [
  ...Object.values(SPELL),
  ...data.sized.flatMap((en) => [true, false].flatMap((big) => [where(bigOne(big, en)), aThing(bigOne(big, en))])),
  ...data.shapes.flatMap((s) => [where(s), aThing(s), ...SHAPE_COLORS.flatMap((c) => [where(`${c.en} ${s}`), aThing(`${c.en} ${s}`)])]),
  ...BIG_SHAPES.flatMap((s) => SHAPE_COLORS.flatMap((c) => [true, false].map((big) => where(bigOne(big, `${c.en} ${s}`))))),
  FIND, RIGHT, AGAIN, LIT, SMALL, FIRST,
  ...WORDS.flatMap((w) => [where(w.en), itIs(w), `答对啦！这是${w.zh}！`, `${w.zh}在这里，点一点${w.zh}。`, `这是${w.zh}，再找一找。`]),
  ...data.colors.flatMap((c) => [where(`${c.en} one`), isRed(c.en), `这是${c.zh}，再找一找。`]),
  ...data.numbers.flatMap((n, i) => [where(`number ${n}`), digit(i + 1)]),
  ...data.counted.flatMap((en) => [2, 3, 4, 5].map((n) => canSee(n, word(en)))),
  ...ALPHABET.flatMap((l) => [letterWhere(l), letterIs(l)]),
  ...data.phonics.flatMap((en) => [itIs(word(en)), isFor(word(en))]),
  ...data.liked.map((en) => like(word(en))), ...data.pairs.map(likeBoth),
  ...data.hiders.flatMap((h) => data.places.map((p) => isAt(h, p))),
]
