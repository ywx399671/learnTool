import { pick, shuffle } from '../lib/random'
import type { PrimaryGradeId } from '../lib/state'
import { SENTENCES } from './english-texts'
import { choose, order, sized, type Bank } from './quiz'

/** 英语语法题：用词表和句型出题，变化多，答案由规则决定 */
const FILL = '选一个词填空'
const cloze = (show: string, answer: string, others: string[], why: string) => choose(FILL, answer, shuffle(others), why, { show })

const SUBJECTS: [subject: string, be: string, singular: boolean][] = [
  ['I', 'am', false], ['You', 'are', false], ['He', 'is', true], ['She', 'is', true], ['We', 'are', false], ['They', 'are', false],
  ['My mother', 'is', true], ['Tom', 'is', true], ['Tom and Amy', 'are', false], ['The children', 'are', false],
]
const STATES = ['happy', 'at home', 'in the park', 'very tired']
/** am、is、are */
export const beVerb = sized(() => {
  const [s, be] = pick(SUBJECTS)
  return cloze(`${s} ___ ${pick(STATES)}.`, be, ['am', 'is', 'are', 'can'], `${s} 后面用 ${be}。`)
}, 40)
/** have、has */
export const haveHas = sized(() => {
  const [s, , one] = pick(SUBJECTS)
  return cloze(`${s} ___ ${pick(['a new kite', 'two books', 'a big box'])}.`, one ? 'has' : 'have', ['have', 'has', 'is', 'am'], `${s} 后面用 ${one ? 'has' : 'have'}，表示“有”。`)
}, 30)
const VOWEL = ['apple', 'egg', 'orange', 'elephant', 'umbrella', 'ice cream', 'eraser', 'old man', 'insect']
const CONSONANT = ['dog', 'book', 'pencil', 'banana', 'tree', 'ball', 'red apple', 'big egg', 'hat']
/** a、an */
export const article = sized(() => {
  const an = Math.random() < 0.5
  const word = pick(an ? VOWEL : CONSONANT)
  return cloze(`This is ___ ${word}.`, an ? 'an' : 'a', ['a', 'an', 'two', 'are'], an ? `${word} 开头是元音，用 an。` : `${word} 开头不是元音，用 a。`)
}, 18)

const THINGS = [['cat', '猫'], ['ball', '球'], ['book', '书'], ['hat', '帽子']]
const PLACES = [['chair', '椅子'], ['bed', '床'], ['desk', '书桌']]
const WHERE = [['on', '上面'], ['under', '下面'], ['behind', '后面'], ['beside', '旁边']]
/** 方位：看英语选中文 */
export const position = sized(() => {
  const [t, zt] = pick(THINGS), [p, zp] = pick(PLACES), [w, zw] = pick(WHERE)
  const other = pick(THINGS.filter((x) => x[0] !== t))[1]
  return choose('选出正确的意思', `${zt}在${zp}${zw}`, [`${other}在${zp}${zw}`, ...shuffle(WHERE.filter((x) => x[0] !== w)).slice(0, 2).map((x) => `${zt}在${zp}${x[1]}`)], `${w} 是“在……${zw}”。`, { show: `The ${t} is ${w} the ${p}.` })
}, 48)

/** 名词复数，写成“单数:复数:规则” */
const PLURALS = `cat:cats:s dog:dogs:s book:books:s apple:apples:s pen:pens:s tree:trees:s boy:boys:oy toy:toys:oy day:days:oy key:keys:oy
  box:boxes:es bus:buses:es fox:foxes:es dress:dresses:es watch:watches:es dish:dishes:es brush:brushes:es peach:peaches:es glass:glasses:es
  baby:babies:y city:cities:y story:stories:y family:families:y strawberry:strawberries:y library:libraries:y
  leaf:leaves:f knife:knives:f wolf:wolves:f potato:potatoes:o tomato:tomatoes:o
  foot:feet:x tooth:teeth:x man:men:x woman:women:x child:children:x mouse:mice:x sheep:sheep:same`.trim().split(/\s+/).map((l) => l.split(':'))
const PLURAL_WHY: Record<string, string> = {
  s: '一般直接加 s。', oy: '元音加 y 结尾，直接加 s。', es: '以 s、x、ch、sh 结尾，加 es。', y: '辅音加 y 结尾，把 y 变 i 再加 es。',
  f: '以 f 或 fe 结尾，这个词变成 ves。', o: '这个以 o 结尾的词加 es。', x: '这个词的复数不规则，要单独记。', same: '这个词单数和复数一样。',
}
export const plural = sized(() => {
  const [one, many, rule] = pick(PLURALS)
  return choose('选出正确的复数', many, shuffle([`${one}s`, `${one}es`, `${one.slice(0, -1)}ies`, one, `${one}ses`]), `${one} 的复数是 ${many}。${PLURAL_WHY[rule]}`, { show: `one ${one}, two ___` })
}, PLURALS.length)

/** There is / There are */
const COUNTED: [string, boolean][] = [['a dog', true], ['a big tree', true], ['an old bike', true], ['some water', true], ['two cats', false], ['many books', false], ['five apples', false], ['some flowers', false]]
export const thereBe = sized(() => {
  const [what, one] = pick(COUNTED), place = pick(['in the garden', 'near the door', 'in the room'])
  const right = one ? 'is' : 'are'
  return cloze(`There ___ ${what} ${place}.`, right, ['is', 'are', 'am', 'have'], `${what} ${one ? '是单数或不能数的东西' : '是复数'}，用 ${right}。`)
}, 24)
/** do、does 提问和否定 */
export const doDoes = sized(() => {
  const [s, , one] = pick(SUBJECTS.slice(1)), what = pick(['like tea', 'go to school by bus', 'play football'])
  const low = /^(Tom|I\b)/.test(s) ? s : s.toLowerCase()
  if (Math.random() < 0.5) return cloze(`___ ${low} ${what}?`, one ? 'Does' : 'Do', ['Do', 'Does', 'Is', 'Are'], `主语是 ${low}，用 ${one ? 'Does' : 'Do'} 提问。`)
  return cloze(`${s} ___ ${what}.`, one ? "doesn't" : "don't", ["don't", "doesn't", "isn't", "aren't"], `主语是 ${s}，用 ${one ? "doesn't" : "don't"}。`)
}, 54)

/** 动词，写成“原形:单三:现在分词:过去式:后面的词”，空格用下划线 */
const VERBS = `play:plays:playing:played:football watch:watches:watching:watched:TV do:does:doing:did:homework read:reads:reading:read:books wash:washes:washing:washed:the_dishes
  go:goes:going:went:to_the_park have:has:having:had:lunch clean:cleans:cleaning:cleaned:the_room write:writes:writing:wrote:a_letter swim:swims:swimming:swam:in_the_lake
  run:runs:running:ran:in_the_park make:makes:making:made:a_cake take:takes:taking:took:photos sing:sings:singing:sang:songs draw:draws:drawing:drew:pictures
  fly:flies:flying:flew:a_kite study:studies:studying:studied:English eat:eats:eating:ate:noodles drink:drinks:drinking:drank:milk ride:rides:riding:rode:a_bike
  buy:buys:buying:bought:fruit see:sees:seeing:saw:a_film visit:visits:visiting:visited:grandma cook:cooks:cooking:cooked:dinner dance:dances:dancing:danced:with_friends`
  .trim().split(/\s+/).map((l) => l.replaceAll('_', ' ').split(':'))
const ONE = ['He', 'She', 'My father', 'Amy'], MANY = ['I', 'We', 'They']
const beOf = (s: string) => (s === 'I' ? 'am' : ONE.includes(s) ? 'is' : 'are')
/** 一般现在时 */
export const present = sized(() => {
  const [base, s3, ing, , rest] = pick(VERBS), one = Math.random() < 0.6, who = pick(one ? ONE : MANY), often = pick(['often', 'usually'])
  return cloze(`${who} ${often} ___ ${rest}.`, one ? s3 : base, [base, s3, ing, `is ${base}`], one ? `${often} 表示经常，主语是 ${who}，用 ${s3}。` : `主语是 ${who}，动词用原形 ${base}。`)
}, 300)
/** 现在进行时 */
export const continuous = sized(() => {
  const [base, s3, ing, , rest] = pick(VERBS), who = pick([...ONE, ...MANY])
  const plain = base.endsWith('e') ? `${base}ing` : ing === `${base}ing` ? `${base}ed` : `${base}ing`
  return cloze(`Look! ${who} ${beOf(who)} ___ ${rest}.`, ing, [base, s3, plain], `Look! 说明正在发生，be 后面用 ${ing}。`)
}, 300)
/** 一般过去时 */
export const past = sized(() => {
  const [base, s3, ing, ed, rest] = pick(VERBS), who = pick([...ONE, ...MANY]), when = pick(['yesterday', 'last week'])
  const way = Math.random()
  if (way < 0.25) return cloze(`Did ${who === 'I' ? 'you' : /^(Amy)/.test(who) ? who : who.toLowerCase()} ___ ${rest} ${when}?`, base, [s3, ing, ed === base ? `${base}ed` : ed], `Did 后面用动词原形 ${base}。`)
  return cloze(`${who} ___ ${rest} ${when}.`, ed, [ed === base ? `${base}ed` : base, s3, ing], `${when} 说的是过去，${base} 的过去式是 ${ed}。`)
}, 300)
/** 将来：be going to、will */
export const future = sized(() => {
  const [base, s3, ing, ed, rest] = pick(VERBS), who = pick([...ONE, ...MANY]), when = pick(['tomorrow', 'next week'])
  if (Math.random() < 0.3) return cloze(`${who} ___ going to ${base} ${rest} ${when}.`, beOf(who), ['am', 'is', 'are', 'will'], `主语是 ${who}，用 ${beOf(who)} going to。`)
  const lead = Math.random() < 0.5 ? `${beOf(who)} going to` : 'will'
  return cloze(`${who} ${lead} ___ ${rest} ${when}.`, base, [s3, ing, ed === base ? `to ${base}` : ed], `${lead} 后面用动词原形。`)
}, 300)

/** 形容词，写成“原级:比较级:最高级:常见的错写法:规则” */
const ADJECTIVES = `tall:taller:tallest:more_tall:er short:shorter:shortest:more_short:er long:longer:longest:more_long:er old:older:oldest:more_old:er young:younger:youngest:more_young:er strong:stronger:strongest:more_strong:er
  small:smaller:smallest:more_small:er fast:faster:fastest:more_fast:er slow:slower:slowest:more_slow:er cheap:cheaper:cheapest:more_cheap:er
  big:bigger:biggest:biger:double thin:thinner:thinnest:thiner:double fat:fatter:fattest:fater:double hot:hotter:hottest:hoter:double
  heavy:heavier:heaviest:heavyer:y happy:happier:happiest:happyer:y funny:funnier:funniest:funnyer:y early:earlier:earliest:earlyer:y
  nice:nicer:nicest:niceer:e large:larger:largest:largeer:e good:better:best:gooder:x bad:worse:worst:bader:x`.trim().split(/\s+/).map((l) => l.replaceAll('_', ' ').split(':'))
const COMPARE_WHY: Record<string, string> = { er: '一般直接加 er。', double: '要双写最后一个字母，再加 er。', y: '把 y 变 i，再加 er。', e: '以 e 结尾，只加 r。', x: '这个词不规则，要单独记。' }
export const comparative = sized(() => {
  const [adj, er, est, wrong, rule] = pick(ADJECTIVES)
  return cloze(pick([`This one is ___ than that one. (${adj})`, `Yours is ___ than mine. (${adj})`]), er, [adj, est, wrong], `than 前面用比较级 ${er}。${COMPARE_WHY[rule]}`)
}, ADJECTIVES.length * 2)

/** 代词：人物后面依次是 主格、宾格、形容词性物主、名词性物主 */
const PEOPLE = [['Tom', 'He', 'him', 'his', 'his'], ['Amy', 'She', 'her', 'her', 'hers'], ['my father', 'He', 'him', 'his', 'his'], ['my aunt', 'She', 'her', 'her', 'hers'], ['Tom and Amy', 'They', 'them', 'their', 'theirs'], ['my grandparents', 'They', 'them', 'their', 'theirs']]
const cap = (t: string) => t[0].toUpperCase() + t.slice(1)
export const pronoun = sized(() => {
  const [who, he, him, his, hiss] = pick(PEOPLE), many = he === 'They', lead = `${many ? 'Those are' : 'That is'} ${who}.`
  return pick([
    () => cloze(`${lead} ___ ${many ? 'are' : 'is'} very kind.`, he, [cap(him), cap(his), 'I', 'Me'], `放在句子开头做主语，用 ${he}。`),
    () => cloze(`${lead} ___ house is big.`, cap(his), [he, many ? 'Them' : 'Me', 'Mine', 'I'], `后面有名词 house，用 ${cap(his)}，表示“${many ? '他们' : he === 'He' ? '他' : '她'}的”。`),
    () => cloze(`${lead} I often help ___.`, him, [he.toLowerCase(), many ? 'theirs' : 'mine', 'my'], `放在动词 help 后面，用 ${him}。`),
    () => cloze(`This bag is ${who}'${who.endsWith('s') ? '' : 's'}. It is ___.`, hiss, [he.toLowerCase(), many ? 'them' : 'me', 'my'], `后面没有名词，用 ${hiss}。`),
  ])()
}, 24)

const MONTHS = ['January', 'March', 'June', 'August', 'October', 'December'], DAYS = ['Monday', 'Wednesday', 'Friday', 'Sunday']
/** at、on、in 加时间 */
export const timeWord = sized(() => {
  const [word, when, why] = pick([
    ['at', pick(["six o'clock", 'half past seven', 'noon', 'night', '9:30']), '几点钟、中午和夜里，用 at。'], ['on', pick([...DAYS, 'June 1st', 'May 4th', 'Monday morning']), '星期几和具体哪一天，用 on。'],
    ['in', pick([...MONTHS, 'spring', 'winter', '2026', 'the morning']), '月份、季节、年份和上午下午，用 in。'],
  ])
  return cloze(`${pick(['We have a party', 'They play games'])} ___ ${when}.`, word, ['at', 'on', 'in', 'to'], why)
}, 44)

/** 特殊疑问词，写成“问句|答句|疑问词|讲解” */
const QUESTIONS = `___ is that girl?|She's my sister.|Who|回答是人
  ___ is your teacher?|Miss White.|Who|回答是人
  ___ can help me?|Tom can.|Who|回答是人
  ___ is my cap?|It's on the sofa.|Where|回答是地方
  ___ do you live?|In Beijing.|Where|回答是地方
  ___ are the boys?|In the gym.|Where|回答是地方
  ___ is your birthday?|It's in May.|When|回答是时间
  ___ do you get up?|At six thirty.|When|回答是时间
  ___ is the party?|On Friday.|When|回答是时间
  ___ pencil is this?|It's Mike's.|Whose|问是谁的
  ___ shoes are these?|They're mine.|Whose|问是谁的
  ___ coat is that?|It's Amy's.|Whose|问是谁的
  ___ books do you have?|Ten.|How many|回答是数量
  ___ boys are there?|Twelve boys.|How many|回答是数量
  ___ eggs do you want?|Three, please.|How many|回答是数量
  ___ is this dress?|It's ninety yuan.|How much|回答是价钱
  ___ are the apples?|Five yuan.|How much|回答是价钱
  ___ is your brother?|He's twelve.|How old|回答是年龄
  ___ are you?|I'm nine years old.|How old|回答是年龄
  ___ do you like summer?|Because I can swim.|Why|回答里有 because，问原因
  ___ are you late?|Because I missed the bus.|Why|回答里有 because，问原因
  ___ is she happy?|Because it's her birthday.|Why|回答里有 because，问原因
  ___ is in the box?|A toy car.|What|回答是东西
  ___ do you want?|Some water.|What|回答是东西
  ___ are you doing?|I'm reading.|What|问在做什么`.split('\n').map((l) => l.trim().split('|'))
export const question = sized(() => {
  const [q, a, word, why] = pick(QUESTIONS)
  return choose('选一个词提问', word, shuffle(['Who', 'Where', 'When', 'Whose', 'How many', 'How old', 'Why', 'What']), `${why}，用 ${word}。`, { show: `${q} — ${a}` })
}, QUESTIONS.length)

/** 排句子：借用听力的句子，给出中文。带 and、but 的前后能换，不用 */
export const arrange = (grade: PrimaryGradeId, extra: string): Bank => {
  const list = [...SENTENCES[grade].trim().split('\n'), ...extra.trim().split('\n')].map((l) => l.trim().split('|'))
    .filter(([en]) => en.split(' ').length > 2 && !/ (and|but|or) /.test(en))
  return sized(() => { const [en, zh] = pick(list); return order('排一排，变成一句英语', en.split(' '), `${en} ${zh}`, ' ', { show: zh }) }, list.length)
}
