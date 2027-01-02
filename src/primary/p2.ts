import { pick, randInt as r, shuffle } from '../lib/random'
import { answers, bank, byLevel, choose, fill, mix, pairs, poems, sentences, series, steps, sum, vocabulary } from './quiz'
import { WORDS } from './words'
import { arrange, article, beVerb, haveHas, position } from './grammar'
import type { GradeGames } from './index'

const opposite = (text: string) => pairs((w) => `“${w}”的反义词是哪一个？`, text, (a, b) => `“${a}”和“${b}”意思相反。`)
const similar = (text: string) => pairs((w) => `“${w}”的近义词是哪一个？`, text, (a, b) => `“${a}”和“${b}”意思相近。`)
const NAMES = ['小明', '小红', '小刚', '小丽', '小军', '小美']

export const P2: GradeGames = {
  math: [
    {
      name: '乘法口诀', icon: '6×7', skill: '背熟乘法口诀，会用口诀求商', home: '上楼梯或坐车时，轮流对口诀',
      make: byLevel(
        () => { const a = r(2, 5), b = r(2, 9); return sum(`${a} × ${b}`, a * b) },
        () => { const a = r(6, 9), b = r(3, 9); return sum(`${a} × ${b}`, a * b) },
        () => { const a = r(2, 9), b = r(2, 9); return sum(`${a * b} ÷ ${a}`, b, `想口诀：${a} 乘 ${b} 得 ${a * b}`) },
        () => { const a = r(3, 9), b = r(3, 9), c = r(2, 9); return Math.random() < 0.5 ? sum(`${a} × ${b} + ${c}`, a * b + c, `先算乘法，${a} 乘 ${b} 是 ${a * b}`) : sum(`${a} × ${b} − ${c}`, a * b - c, `先算乘法，${a} 乘 ${b} 是 ${a * b}`) },
      ),
    },
    {
      name: '量一量', icon: '米', skill: '长度和重量单位、认几时几分、有余数的除法', home: '用尺子量一量桌子，猜一猜水果有多重',
      make: byLevel(
        () => { const m = r(1, 9), c = r(1, 99); return Math.random() < 0.4 ? fill(`${m} 米是多少厘米？`, m * 100, `1 米是 100 厘米，${m} 米是 ${m * 100} 厘米。`) : fill(`${m} 米 ${c} 厘米是多少厘米？`, m * 100 + c, `${m} 米是 ${m * 100} 厘米，再加 ${c} 厘米是 ${m * 100 + c} 厘米。`) },
        () => { const h = r(1, 12), k = r(1, 11), m = k * 5; const t = (a: number, b: number) => `${a}:${String(b).padStart(2, '0')}`; const next = (h % 12) + 1; return choose('钟面上是几时几分？', t(h, m), [t(next, m), t(h, ((k % 11) + 1) * 5), t(k, h === 12 ? 0 : h * 5), t(next, 60 - m)], `分针指着 ${k}，是 ${m} 分；时针走过了 ${h}，所以是 ${t(h, m)}。`, { clock: [h, m] }) },
        bank(`
          选一个合适的单位//一个鸡蛋约重 50（　）|克|千克|米|厘米|鸡蛋比较轻，用“克”。
          选一个合适的单位//一袋大米重 10（　）|千克|克|米|厘米|大米比较重，用“千克”。
          选一个合适的单位//铅笔长约 18（　）|厘米|米|克|千克|铅笔不长，用“厘米”。
          选一个合适的单位//教室长约 9（　）|米|厘米|克|千克|教室比较长，用“米”。
          选一个合适的单位//小明体重 25（　）|千克|克|米|厘米|人的体重用“千克”。
          选一个合适的单位//一枚 1 元硬币约重 6（　）|克|千克|厘米|米|硬币很轻，用“克”。
          选一个合适的单位//大树高约 8（　）|米|厘米|千克|克|树很高，用“米”。
          选一个合适的单位//橡皮长约 4（　）|厘米|米|千克|克|橡皮很短，用“厘米”。
          哪一个更重？|1 千克棉花和 1 千克铁一样重|1 千克铁|1 千克棉花|没办法比|都是 1 千克，所以一样重。`),
        () => { const b = r(3, 9), q = r(2, 9), rest = r(1, b - 1), n = b * q + rest; return choose('算一算，商和余数是多少？', `${q} …… ${rest}`, [`${q} …… ${rest + 1}`, `${q + 1} …… ${rest}`, `${q - 1} …… ${rest + b}`], `${b} 乘 ${q} 是 ${b * q}，还剩 ${rest}。余数要比除数小。`, { show: `${n} ÷ ${b} = ?` }) },
      ),
    },
  ],
  logic: [
    {
      name: '小侦探', icon: '谁?', skill: '根据几句话一步一步推出答案', home: '玩“猜猜我想的是什么”，只回答是或不是',
      make: byLevel(
        () => { const [a, b, c] = shuffle(NAMES); const tall = Math.random() < 0.5; return choose(`${a}比${b}高，${b}比${c}高。谁最${tall ? '高' : '矮'}？`, tall ? a : c, [a, b, c], `从高到矮是${a}、${b}、${c}，最${tall ? '高' : '矮'}的是${tall ? a : c}。`) },
        () => { const [a, b, c] = shuffle(NAMES); return choose(`${a}比${b}跑得快，${c}比${b}跑得慢。谁跑在中间？`, b, [a, c], `从快到慢是${a}、${b}、${c}，中间的是${b}。`) },
        () => { const [a, b, c] = shuffle(NAMES); const [x, y, z] = shuffle(['猫', '狗', '兔子', '金鱼']); return choose(`三人各养一种动物：${x}、${y}、${z}。${a}养的是${x}，${b}养的不是${y}。${c}养的是什么？`, y, [x, z], `${a}养${x}，剩下${y}和${z}。${b}不养${y}，就养${z}，所以${c}养${y}。`) },
        () => { const a = r(2, 5), b = r(2, 5); const [x, y, z] = pick([['西瓜', '菠萝', '苹果'], ['大皮球', '中皮球', '小皮球'], ['大箱子', '中箱子', '小箱子']]); return fill(`1 个${x}和 ${a} 个${y}一样重，1 个${y}和 ${b} 个${z}一样重。1 个${x}和几个${z}一样重？`, a * b, `把每个${y}换成 ${b} 个${z}，${a} 个${y}就是 ${a * b} 个${z}。`) },
      ),
    },
    {
      name: '规律和间隔', icon: '1,2,4', skill: '更难的数列、循环规律和剪绳子问题', home: '剪纸条时先猜：剪 3 次会变成几段',
      make: byLevel(
        () => { const s = r(3, 9); return Math.random() < 0.5 ? series(steps(r(1, 20), s), `每次多 ${s}。`) : series(steps(r(4 * s + 1, 60), -s), `每次少 ${s}。`) },
        () => { const a = r(1, 9), k = Math.random() < 0.7 || a > 4 ? 2 : 3; return series(Array.from({ length: 5 }, (_, i) => a * k ** i), `每次都乘 ${k}。`) },
        () => { const set = shuffle(['红', '黄', '蓝', '绿']).slice(0, r(3, 4)); const n = r(10, 29), i = (n - 1) % set.length; return choose(`彩灯按“${set.join('')}”的顺序一直重复。第 ${n} 盏是什么颜色？`, set[i], set, `${set.length} 盏一组，${n} ÷ ${set.length} ${n % set.length ? `余 ${n % set.length}，是一组里的第 ${n % set.length} 盏` : '正好分完，是一组里的最后一盏'}：${set[i]}。`) },
        () => { const n = r(3, 12); return pick([() => fill(`一根绳子剪 ${n} 次，能剪成几段？`, n + 1, `段数比剪的次数多 1，是 ${n + 1} 段。`), () => fill(`把一根木头锯成 ${n} 段，要锯几次？`, n - 1, `锯的次数比段数少 1，是 ${n - 1} 次。`)])() },
      ),
    },
  ],
  chinese: [
    {
      name: '近反义词', icon: '反', skill: '分清意思相近和意思相反的词', home: '读故事时，挑一个词请孩子换一种说法',
      make: byLevel(
        opposite('高兴:难过 认真:马虎 干净:肮脏 安静:吵闹 勇敢:胆小 简单:复杂 开始:结束 忘记:记得 寒冷:炎热 聪明:愚笨 新鲜:腐烂 美丽:丑陋 喜欢:讨厌 进步:退步 增加:减少 上升:下降'),
        similar('美丽:漂亮 高兴:快乐 立刻:马上 仔细:认真 常常:经常 著名:有名 忽然:突然 害怕:恐惧 好像:仿佛 寻找:搜寻 刚刚:刚才 温暖:暖和 非常:十分 帮助:帮忙 生气:发怒 大概:也许'),
        opposite('骄傲:谦虚 勤劳:懒惰 粗心:细心 热闹:冷清 温暖:寒冷 宽阔:狭窄 困难:容易 弯曲:笔直 熟悉:陌生 表扬:批评 整齐:杂乱 温柔:粗暴 明亮:昏暗 光滑:粗糙 安全:危险 成功:失败'),
        similar('陆续:接连 疲倦:疲劳 宽敞:宽阔 观察:察看 特别:特殊 担心:担忧 明白:清楚 爱护:保护 奇怪:古怪 欢喜:喜悦 赞美:称赞 惊讶:吃惊 渐渐:慢慢 居然:竟然 柔和:温和 立即:马上'),
      ),
    },
    {
      name: '古诗接龙', icon: '诗', skill: '读熟 8 首古诗，能接上下句、补字、排整首', home: '散步时一人一句接着背',
      make: poems(`
        登鹳雀楼|王之涣|白日依山尽/黄河入海流/欲穷千里目/更上一层楼
        夜宿山寺|李白|危楼高百尺/手可摘星辰/不敢高声语/恐惊天上人
        江雪|柳宗元|千山鸟飞绝/万径人踪灭/孤舟蓑笠翁/独钓寒江雪
        悯农（其一）|李绅|春种一粒粟/秋收万颗子/四海无闲田/农夫犹饿死
        舟夜书所见|查慎行|月黑见渔灯/孤光一点萤/微微风簇浪/散作满河星
        小儿垂钓|胡令能|蓬头稚子学垂纶/侧坐莓苔草映身/路人借问遥招手/怕得鱼惊不应人
        望庐山瀑布|李白|日照香炉生紫烟/遥看瀑布挂前川/飞流直下三千尺/疑是银河落九天
        晓出净慈寺送林子方|杨万里|毕竟西湖六月中/风光不与四时同/接天莲叶无穷碧/映日荷花别样红`),
    },
  ],
  english: [
    {
      name: '生活单词', icon: 'sun', skill: '家人、天气、动作、衣服等 80 个单词', home: '出门时用英语说说天气和衣服',
      make: vocabulary(...WORDS.p2),
    },
    {
      name: '简单句子', icon: 'I can', skill: '用 can、have、this 和 that 说简单的句子', home: '轮流说一句 I can…，再做出动作',
      make: byLevel(
        mix(bank(`
          选一个词填空//I ___ swim.（我会游泳）|can|am|is|has|can 表示“会、能”。
          选一个词填空//She ___ my sister.（她是我妹妹）|is|am|are|can|she 后面用 is。
          选一个词填空//I ___ a boy.（我是男孩）|am|is|are|can|I 后面用 am。
          选一个词填空//They ___ my friends.（他们是我的朋友）|are|am|is|has|they 后面用 are。
          选一个词填空//I ___ a dog.（我有一只狗）|have|has|am|is|I 后面用 have，表示“有”。
          选一个词填空//He ___ a ball.（他有一个球）|has|have|am|are|he 后面用 has，表示“有”。
          选一个词填空//It's ___ apple.（这是一个苹果）|an|a|two|am|apple 开头是元音，用 an。
          选一个词填空//It's ___ dog.（这是一只狗）|a|an|two|are|dog 开头不是元音，用 a。`), beVerb, haveHas, article),
        mix(bank(`
          怎么回答？//Can you swim?|Yes, I can.|Yes, I am.|Yes, it is.|No, I'm not.|用 can 问，就用 can 回答。
          怎么回答？//Is this a cat?|Yes, it is.|Yes, I can.|Yes, I am.|No, I can't.|Is this 问的是东西，用 it is 回答。
          怎么回答？//Are you a student?|Yes, I am.|Yes, you are.|Yes, it is.|Yes, I can.|问 you，用 I 回答。
          怎么回答？//Do you like milk?|Yes, I do.|Yes, I am.|Yes, I can.|Yes, it is.|用 do 问，就用 do 回答。
          怎么回答？//Who is she?|She's my mother.|She's six.|It's a book.|I'm fine.|who 问的是“谁”。
          怎么回答？//Where is my bag?|It's on the desk.|It's red.|It's six.|I'm Tom.|where 问的是“在哪里”。
          怎么回答？//How many books?|Five books.|It's blue.|I'm five.|On the desk.|how many 问的是“多少”。
          怎么回答？//What can you do?|I can sing.|I am seven.|It's a pen.|I'm fine.|问会做什么，用 I can 回答。`), answers(`
          Can she dance?|Yes, she can.|can|用 can 问，用 can 回答。
          Can you fly?|No, I can't.|can|用 can 问，用 can't 回答“不能”。
          Is he your father?|Yes, he is.|is|用 Is 问，用 is 回答。
          Is it cold today?|No, it isn't.|is|用 Is 问，用 isn't 回答“不”。
          Are they your friends?|Yes, they are.|are|问 they，用 they are 回答。
          Are these your socks?|No, they aren't.|are|这是问复数，用 they aren't 回答。
          Do you like rain?|No, I don't.|do|用 Do 问，用 don't 回答“不”。
          Do you have a sister?|Yes, I do.|do|用 Do 问，用 do 回答。
          Who is that man?|He's my uncle.|who|Who 问的是谁。
          Who is the baby?|She's my sister.|who|Who 问的是谁。
          Where is Grandma?|In the kitchen.|where|Where 问的是在哪里。
          Where are my shoes?|Under the bed.|where|Where 问的是在哪里。
          Where is the moon?|In the sky.|where|Where 问的是在哪里。
          How many stars can you see?|I can see ten.|many|How many 问的是多少。
          How many brothers do you have?|One.|many|How many 问的是多少。
          What colour is your coat?|It's yellow.|colour|What colour 问的是颜色。
          What colour are the flowers?|They're red.|colour|What colour 问的是颜色。
          What's the weather like?|It's sunny.|weather|问的是天气。
          Is it raining?|Yes. Take your umbrella.|is|正在下雨，要带伞。
          What is he doing?|He's sleeping.|doing|问正在做什么。
          What's this?|It's a lamp.|thing|What's this? 是“这是什么”。
          What do you want?|A cup of water.|thing|问想要什么。`)),
        mix(bank(`
          选出正确的意思//The cat is under the chair.|猫在椅子下面|猫在椅子上面|狗在椅子下面|猫在椅子里面|under 是“在下面”。
          选出正确的意思//The book is on the desk.|书在桌子上|书在桌子下|书在书包里|笔在桌子上|on 是“在上面”。
          选出正确的意思//The pen is in the bag.|钢笔在书包里|钢笔在书包上|书在书包里|钢笔在桌子上|in 是“在里面”。
          选出正确的意思//It is raining.|正在下雨|正在下雪|刮大风|天晴了|rain 是“下雨”。
          选出正确的意思//I am hungry.|我饿了|我渴了|我累了|我很高兴|hungry 是“饿”。
          选出正确的意思//Let's go to the park.|我们去公园吧|我们去学校吧|我们回家吧|我们去吃饭吧|park 是“公园”。
          选出正确的意思//Put on your coat.|穿上外套|脱下外套|穿上鞋子|戴上帽子|put on 是“穿上”。
          选出正确的意思//She likes singing.|她喜欢唱歌|她喜欢跳舞|他喜欢唱歌|她会游泳|like 是“喜欢”。`), position),
        mix(sentences('排一排，变成一句英语', `
          I/can/ride/a/bike.
          She/has/a/red/dress.
          He/is/my/brother.
          The/cat/is/on/the/chair.
          We/go/to/school.
          Can/you/swim?
          What/is/your/name?
          They/are/my/friends.`, ' '), arrange('p2', `
          I can ride a bike.|我会骑自行车。
          She has a red dress.|她有一条红色的连衣裙。
          He is my brother.|他是我的兄弟。
          They are my friends.|他们是我的朋友。
          What is your name?|你叫什么名字？
          The bird is in the tree.|小鸟在树上。
          My shoes are under the bed.|我的鞋在床下。
          She is a good student.|她是一个好学生。
          Can you draw a horse?|你会画马吗？`)),
      ),
    },
  ],
}
