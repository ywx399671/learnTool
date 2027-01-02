import { pick, shuffle } from '../lib/random'
import { choose, classify, sized, type Bank } from './quiz'

const TONES = ['āáǎà', 'ōóǒò', 'ēéěè', 'īíǐì', 'ūúǔù', 'ǖǘǚǜ']
/** 同一个音节换成别的声调 */
export const otherTones = (py: string) => {
  const row = TONES.find((t) => [...t].some((c) => py.includes(c)))!
  const now = [...row].find((c) => py.includes(c))!
  return shuffle([...row].filter((c) => c !== now).map((c) => py.replace(now, c)))
}

/** 量词，写成“东西:量词:也说得通的”，也说得通的不会拿来当错误选项 */
const MEASURES = `鱼:条:尾 树:棵:株 书:本 花:朵:枝束 牛:头 汽车:辆 小鸟:只 白马:匹 桌子:张 衣服:件 画:幅:张 纸:张:片页 雨伞:把 椅子:把:张 小船:只:条艘 飞机:架 铅笔:支:枝 高楼:座:幢栋 大山:座 石桥:座
  小河:条 毛巾:条:张块 裤子:条 帽子:顶 新鞋:双:只 筷子:双:支只把 床:张 水井:口 歌:首:支 古诗:首:本 小刀:把 米:粒:颗 珍珠:颗:粒 星星:颗:粒 信:封 门:扇:道`.trim().split(/\s+/).map((l) => l.split(':'))
export const measure = sized(() => {
  const [noun, right, also = ''] = pick(MEASURES)
  const others = [...new Set(MEASURES.map((m) => m[1]))].filter((m) => m !== right && !also.includes(m))
  return choose('填上合适的量词', right, shuffle(others), `一${right}${noun}。`, { show: `一（　）${noun}` })
}, MEASURES.length)

/** “把”字句和“被”字句，写成“谁|做了什么|东西” */
const ACTIONS = `小猫|打翻了|花瓶 大风|吹倒了|小树 妹妹|吃完了|蛋糕 爸爸|修好了|自行车 同学们|打扫干净了|教室 雨水|淋湿了|衣服 哥哥|喝光了|牛奶 小明|借走了|那本书 小狗|叼走了|骨头 弟弟|弄丢了|钥匙
  妈妈|洗干净了|床单 太阳|晒干了|稻谷 爷爷|浇湿了|菜地 小鸟|吃掉了|害虫 姐姐|画完了|风景画 工人|运走了|垃圾 洪水|冲垮了|木桥 老师|批改完了|作业`.trim().split(/\s+/).map((l) => l.split('|'))
export const baBei = sized(() => {
  const [who, did, what] = pick(ACTIONS), ba = Math.random() < 0.5
  const active = `${who}把${what}${did}。`, passive = `${what}被${who}${did}。`
  return choose(ba ? '改成“把”字句' : '改成“被”字句', ba ? active : passive, shuffle([ba ? passive : active, `${what}把${who}${did}。`, `${who}被${what}${did}。`]),
    ba ? `“把”后面接${what}。` : `“被”前面是${what}，后面是${who}。`, { show: `${who}${did}${what}。` })
}, ACTIONS.length * 2)

const LINKS: Record<string, [words: string, why: string, near: string]> = {
  因果: ['因为……所以……', '前面是原因，后面是结果。', '假设 充分 条件 递进'],
  转折: ['虽然……但是……', '前后意思相反。', '让步 递进'],
  假设: ['如果……就……', '说的是假设的情况。', '因果 充分 条件 让步'],
  并列: ['一边……一边……', '两件事同时做。', '并且 递进'],
  并且: ['既……又……', '两个特点同时有。', '并列 递进'],
  递进: ['不但……而且……', '后面比前面更进一步。', '并列 并且 因果'],
  条件: ['只有……才……', '前面是必须有的条件。', '充分 假设 因果'],
  充分: ['只要……就……', '有了前面的条件就够了。', '条件 假设 因果'],
  让步: ['即使……也……', '先假设，后面的结果不变。', '转折 假设'],
  取舍: ['宁可……也不……', '两样比较，选择前一样。', '选择 否定 转折 因果 并列 并且 让步'],
  选择: ['不是……就是……', '两样里一定有一样。', '取舍 否定 并列 并且 递进'],
  否定: ['不是……而是……', '否定前面，肯定后面。', '取舍 选择'],
}
/** 关联词，写成“句子|关系”；意思相近、可能也说得通的不当错误选项 */
export const links = (text: string): Bank => {
  const list = text.trim().split('\n').map((l) => l.trim().split('|'))
  const bad = list.find((l) => !LINKS[l[1]])
  if (bad) throw new Error(`没有这种关系：${bad.join('|')}`)
  return sized(() => {
    const [show, kind] = pick(list), [words, why, near] = LINKS[kind]
    return choose('选一组关联词', words, shuffle(Object.keys(LINKS).filter((k) => k !== kind && !near.includes(k))).map((k) => LINKS[k][0]), why, { show })
  }, list.length)
}

/** 多音字，写成“字:词拼音,词拼音” */
const SOUNDS = `行:银行háng,行走xíng 长:长大zhǎng,长短cháng 乐:音乐yuè,快乐lè 重:重新chóng,重量zhòng 觉:睡觉jiào,感觉jué 还:还书huán,还有hái 便:便宜pián,方便biàn 数:数一数shǔ,数学shù
  空:空地kòng,天空kōng 背:背书包bēi,后背bèi 干:干净gān,干活gàn 发:发现fā,头发fà 好:爱好hào,好人hǎo 少:多少shǎo,少年shào 为:因为wèi,成为wéi 种:种树zhòng,种子zhǒng
  教:教书jiāo,教室jiào 假:放假jià,真假jiǎ 降:下降jiàng,投降xiáng 散:散步sàn,散文sǎn 兴:高兴xìng,兴奋xīng 难:困难nán,灾难nàn`.trim().split(/\s+/).flatMap((l) => {
  const [char, words] = l.split(':')
  const pairs = words.split(',').map((w) => w.match(/^([\u4e00-\u9fff]+)(.+)$/)!.slice(1))
  return pairs.map((p, i) => ({ char, word: p[0], py: p[1], other: pairs[1 - i] }))
})
export const sounds = sized(() => {
  const { char, word, py, other } = pick(SOUNDS)
  return choose(`“${char}”读什么？`, py, [other[1], ...otherTones(py)], `${word} ${py}，${other[0]} ${other[1]}。`, { show: word })
}, SOUNDS.length)

/** 错别字，写成“对的:错的,错的” */
const SPELLED = `练习:炼习,练席 竞赛:竟赛,境赛 究竟:究竞,究境 漂亮:飘亮,票亮 飘扬:漂扬,飘杨 安静:安净,按静 干净:干静,干挣 蜜蜂:密蜂,蜜峰 秘密:秘蜜,密密 山峰:山蜂,山锋 刚才:刚材,钢才 木材:木才,木财
  欢迎:欢仰,欢赢 坐车:座车,作车 工作:工做,工坐 必须:必虚,毕须 恢复:灰复,恢覆 抱歉:报歉,抱欠 骄傲:娇傲,骄熬 浇水:绕水,饶水 燃烧:燃浇,然烧 渴望:喝望,竭望 温暖:温缓,湿暖 幸福:辛福,幸副
  辛苦:幸苦,辛若 拔河:拨河,跋河 偏僻:偏辟,编僻 暴躁:爆躁,暴燥`.trim().split(/\s+/).map((l) => l.split(/[:,]/))
export const spelled = sized(() => { const [right, ...wrong] = pick(SPELLED); return choose('哪个词没有错别字？', right, wrong, `正确的写法是“${right}”。`) }, SPELLED.length)

export const rhetoric = (text: string) => classify('这句话用了什么修辞？', {
  比喻: '把一样东西比作另一样东西，是比喻。', 拟人: '把东西当作人来写，是拟人。', 夸张: '故意说得很大、很小或很厉害，是夸张。', 排比: '三个结构相同的部分连在一起，是排比。',
}, text)
export const explaining = (text: string) => classify('用了什么说明方法？', {
  列数字: '用具体数字说明，是列数字。', 打比方: '把它比作另一样东西，是打比方。', 作比较: '和别的东西比，是作比较。', 举例子: '举出具体的例子，是举例子。', 分类别: '一类一类地说，是分类别。',
}, text)
export const illness = (text: string) => classify('这句话哪里有毛病？', { 前后矛盾: '', 搭配不当: '', 成分残缺: '', 重复啰唆: '', 顺序颠倒: '' }, text)

/** 转述，写成“谁|他还是她|说的话（第一人称开头，不带“我”）” */
const SAID = `妈妈|她|今天要加班 爸爸|他|明天去北京 小明|他|会帮助同学 小红|她|最喜欢画画 爷爷|他|年轻时当过兵 奶奶|她|想去公园走走 哥哥|他|已经写完作业了 姐姐|她|正在学弹琴 李老师|她|下周带大家去春游 弟弟|他|不想吃药
  小刚|他|一定会改正错误 小丽|她|昨天生病了 爸爸|他|喜欢下象棋 小军|他|捡到了一个钱包`.trim().split(/\s+/).map((l) => l.split('|'))
export const retell = sized(() => {
  const [who, he, said] = pick(SAID)
  return choose('改成转述的话', `${who}说，${he}${said}。`, shuffle([`${who}说，我${said}。`, `${who}说，你${said}。`, `我说，${who}${said}。`]), `转述时，引号里的“我”改成“${he}”。`, { show: `${who}说：“我${said}。”` })
}, SAID.length)
