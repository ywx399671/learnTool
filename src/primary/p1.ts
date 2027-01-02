import { pick, randInt as r, shuffle } from '../lib/random'
import { answers, bank, byLevel, choose, fill, mix, pairs, phrases, sentences, series, steps, sum, vocabulary } from './quiz'
import { WORDS } from './words'
import { arrange } from './grammar'
import { measure, otherTones } from './words-zh'
import type { GradeGames } from './index'

const INITIALS = [['zh', 'z'], ['ch', 'c'], ['sh', 's'], ['n', 'l'], ['b', 'p'], ['d', 't'], ['g', 'k'], ['j', 'q']]
/** 换成容易混的声母 */
const otherInitials = (py: string) => INITIALS.flatMap(([a, b]) =>
  py.startsWith(a) ? [b + py.slice(a.length)] : py.startsWith(b) && !(b.length === 1 && py[1] === 'h') ? [a + py.slice(b.length)] : [])
const syllables = (text: string) => text.trim().split(/\s+/).map((w) => w.split(':') as [string, string])

const EASY = syllables('花:huā 马:mǎ 大:dà 火:huǒ 米:mǐ 鱼:yú 手:shǒu 月:yuè 水:shuǐ 山:shān 土:tǔ 木:mù 口:kǒu 牛:niú 爸:bà 妈:mā 耳:ěr 田:tián 目:mù 日:rì 石:shí 头:tóu 飞:fēi 笑:xiào 白:bái 果:guǒ 叶:yè 虫:chóng 羊:yáng 包:bāo')
const INITIAL = syllables('竹:zhú 草:cǎo 车:chē 四:sì 书:shū 鸟:niǎo 六:liù 白:bái 跑:pǎo 刀:dāo 天:tiān 高:gāo 开:kāi 鸡:jī 七:qī 早:zǎo 住:zhù 字:zì 吃:chī 次:cì 睡:shuì 三:sān 牛:niú 蓝:lán 笔:bǐ 皮:pí 东:dōng 听:tīng 国:guó 哭:kū')
const READ = syllables('雨:yǔ 风:fēng 云:yún 雪:xuě 门:mén 灯:dēng 床:chuáng 星:xīng 红:hóng 绿:lǜ 黄:huáng 树:shù 山:shān 水:shuǐ 花:huā 草:cǎo 鸟:niǎo 虫:chóng 鱼:yú 月:yuè 日:rì 火:huǒ 石:shí 田:tián 手:shǒu 口:kǒu 耳:ěr 目:mù 牛:niú 羊:yáng 鸡:jī')
const PHRASES = syllables('老师:lǎo_shī 学校:xué_xiào 太阳:tài_yáng 苹果:píng_guǒ 飞机:fēi_jī 铅笔:qiān_bǐ 汽车:qì_chē 西瓜:xī_guā 春天:chūn_tiān 小鸟:xiǎo_niǎo 同学:tóng_xué 早晨:zǎo_chén 黄河:huáng_hé 火车:huǒ_chē 牛奶:niú_nǎi 国旗:guó_qí 书包:shū_bāo 白云:bái_yún 大树:dà_shù 红花:hóng_huā 青草:qīng_cǎo 操场:cāo_chǎng 雨伞:yǔ_sǎn 电话:diàn_huà 香蕉:xiāng_jiāo 熊猫:xióng_māo 足球:zú_qiú 公园:gōng_yuán 夏天:xià_tiān 秋天:qiū_tiān 老虎:lǎo_hǔ')

const spell = (list: [string, string][], others: (py: string) => string[]) => () => {
  const [char, raw] = pick(list)
  const py = raw.replace('_', ' ')
  return choose('哪个拼音是对的？', py, others(py), `${char}：${py}`, { show: char })
}

const clock = (minute: number) => () => {
  const h = r(1, 12)
  const text = (hour: number, m: number) => (m ? `${hour} 时半` : `${hour} 时`)
  const wrap = (v: number) => ((v + 11) % 12) + 1
  return choose('钟面上是几时？', text(h, minute), [text(wrap(h + 1), minute), text(h, 30 - minute), text(wrap(h - 1), minute)],
    minute ? `分针指着 6，时针在 ${h} 和 ${wrap(h + 1)} 中间，是 ${h} 时半。` : `分针指着 12，时针指着 ${h}，是 ${h} 时。`, { clock: [h, minute] })
}

export const P1: GradeGames = {
  math: [
    {
      name: '口算小能手', icon: '8+5', skill: '20 以内的加法和减法，会进位和退位', home: '买两样小东西，请孩子算一共多少钱',
      make: byLevel(
        () => { const a = r(2, 9), b = r(1, a); return Math.random() < 0.5 ? sum(`${a} − ${b}`, a - b) : sum(`${10 - a} + ${b}`, 10 - a + b) },
        () => { const a = r(11, 16), b = r(1, 19 - a); return Math.random() < 0.5 ? sum(`${a} + ${b}`, a + b) : sum(`${a + b} − ${b}`, a) },
        () => { const a = r(3, 9), b = r(11 - a, 9); return sum(`${a} + ${b}`, a + b, `先凑十：${a} 加 ${10 - a} 是 10，再加 ${b - 10 + a}`) },
        () => { const a = r(11, 17), b = r((a % 10) + 1, 9); return sum(`${a} − ${b}`, a - b, `想加法：${b} 加 ${a - b} 是 ${a}`) },
      ),
    },
    {
      name: '数和时间', icon: '36', skill: '100 以内的数、认整时和半时、元角分', home: '看着家里的钟，问一问现在几点',
      make: byLevel(
        () => { const a = r(2, 9), b = r(1, 9); return fill(`${a} 个十和 ${b} 个一，合起来是多少？`, a * 10 + b, `${a} 个十是 ${a * 10}，再加 ${b} 是 ${a * 10 + b}。`) },
        () => { const n = r(21, 89); const set = shuffle([n, n + r(1, 4), n - r(1, 4), n + r(5, 10)]); const big = Math.random() < 0.5; const a = big ? Math.max(...set) : Math.min(...set); return choose(big ? '哪个数最大？' : '哪个数最小？', a, set, `先比十位，十位一样再比个位，${big ? '最大' : '最小'}的是 ${a}。`, { show: set.join('　') }) },
        () => clock(Math.random() < 0.5 ? 0 : 30)(),
        () => { const a = r(1, 9), b = r(0, 9); return fill(b ? `${a} 元 ${b} 角是多少角？` : `${a} 元是多少角？`, a * 10 + b, `1 元是 10 角，${a} 元是 ${a * 10} 角${b ? `，再加 ${b} 角是 ${a * 10 + b} 角` : ''}。`) },
      ),
    },
  ],
  logic: [
    {
      name: '排队问题', icon: '第3', skill: '分清“几个”和“第几个”，会画图想问题', home: '排队时问：前面有几个人，你排第几',
      make: byLevel(
        () => { const a = r(1, 6), b = r(1, 6); return fill(`小明排队，前面有 ${a} 人，后面有 ${b} 人。这一队一共有多少人？`, a + b + 1, `前面 ${a} 人，后面 ${b} 人，别忘了小明自己，一共 ${a + b + 1} 人。`) },
        () => { const a = r(2, 7), b = r(2, 7); return fill(`从前面数，小红排第 ${a}；从后面数，她排第 ${b}。这一队一共有多少人？`, a + b - 1, `小红被数了两次，所以 ${a} + ${b} − 1 = ${a + b - 1}。`) },
        () => { const a = r(1, 6), b = a + r(2, 7); return fill(`小明排第 ${a}，小红排第 ${b}。他们中间有几个人？`, b - a - 1, `从第 ${a} 到第 ${b}，中间有 ${b - a - 1} 人，可以画图数一数。`) },
        () => { const n = r(8, 15), a = r(2, n - 2); return fill(`一队有 ${n} 人。小明从前面数排第 ${a}，从后面数排第几？`, n - a + 1, `小明后面有 ${n - a} 人，所以从后面数排第 ${n - a + 1}。`) },
      ),
    },
    {
      name: '数字规律', icon: '2,4,6', skill: '看出一列数是怎么变的', home: '两个两个、五个五个地数楼梯或积木',
      make: byLevel(
        () => { const s = r(1, 2); return series(steps(r(1, 9), s), `每次多 ${s}。`) },
        () => { const s = r(1, 3); return series(steps(r(4 * s, 19), -s), `每次少 ${s}。`) },
        () => { const s = pick([3, 5, 10]); return series(steps(r(1, 10), s), `每次多 ${s}。`) },
        () => { const a = r(1, 5), b = r(10, 15); return series([a, b, a + 1, b, a + 2, b, a + 3], `隔一个看一个：${a}、${a + 1}、${a + 2}、${a + 3} 每次多 1，中间都是 ${b}。`, pick([2, 3, 4, 6])) },
      ),
    },
  ],
  chinese: [
    {
      name: '拼音乐园', icon: 'ā á', skill: '分清四个声调和容易混的声母，会拼读词语', home: '看到招牌，一起拼一拼上面的字',
      make: byLevel(
        spell(EASY, otherTones),
        spell(INITIAL, (py) => [...otherInitials(py), ...otherTones(py)]),
        () => { const [char, py] = pick(READ); return choose('拼一拼，是哪个字？', char, shuffle(READ.filter((w) => w[0] !== char)).map((w) => w[0]), `${py}：${char}`, { show: py }) },
        spell(PHRASES, (py) => { const [a, b] = py.split(' '); return shuffle([...otherTones(a).slice(0, 2).map((t) => `${t} ${b}`), ...otherTones(b).slice(0, 2).map((t) => `${a} ${t}`)]) }),
      ),
    },
    {
      name: '字词句', icon: '字', skill: '反义词、量词、词语搭配，把词语排成句子', home: '说一个词，请孩子说出意思相反的词',
      make: byLevel(
        pairs((w) => `“${w}”的反义词是哪一个？`, '大:小 多:少 上:下 左:右 来:去 开:关 黑:白 长:短 高:低 冷:热 前:后 早:晚 有:无 新:旧 轻:重 远:近 里:外 快:慢 哭:笑 胖:瘦', (a, b) => `${a}和${b}，意思相反。`),
        measure,
        mix(bank(`
          选一个合适的词//（　）的天空|蓝蓝|弯弯|尖尖|甜甜|蓝蓝的天空。
          选一个合适的词//（　）的月亮|弯弯|绿绿|甜甜|长长|弯弯的月亮。
          选一个合适的词//（　）的苹果|红红|弯弯|蓝蓝|长长|红红的苹果。
          选一个合适的词//（　）的草地|绿绿|尖尖|甜甜|弯弯|绿绿的草地。
          选一个合适的词//（　）的白云|一朵朵|一棵棵|一本本|一条条|一朵朵白云，飘在天上。
          选一个合适的词//认真地（　）|写字|天空|桌子|月亮|认真地写字。“地”后面接动作。
          选一个合适的词//飞快地（　）|跑|花|书|大|飞快地跑。“地”后面接动作。
          选一个合适的词//唱（　）|歌|球|画|水|唱歌。
          选一个合适的词//踢（　）|球|歌|书|水|踢球。
          选一个合适的词//画（　）|画|歌|球|水|画画。`), bank(`
          选一个合适的词//（　）的小河|清清|尖尖|红红|圆圆|清清的小河。
          选一个合适的词//（　）的太阳|火红|细长|冰冷|弯弯|火红的太阳。
          选一个合适的词//（　）的西瓜|又大又圆|又细又长|又轻又软|又高又瘦|又大又圆的西瓜。
          选一个合适的词//（　）的雪花|洁白|火红|乌黑|翠绿|洁白的雪花。
          选一个合适的词//（　）的头发|乌黑|翠绿|圆圆|方方|乌黑的头发。
          选一个合适的词//（　）的小路|弯弯|甜甜|香香|胖胖|弯弯的小路。
          选一个合适的词//（　）的铅笔|尖尖|甜甜|清清|胖胖|尖尖的铅笔。
          选一个合适的词//（　）的花儿|美丽|勇敢|认真|着急|美丽的花儿。
          选一个合适的词//（　）的兔子|可爱|宽阔|高大|火红|可爱的兔子。
          选一个合适的词//（　）的大海|蓝色|方形|细长|胖胖|蓝色的大海。
          选一个合适的词//开心地（　）|笑|花|天空|书包|开心地笑。“地”后面接动作。
          选一个合适的词//大声地（　）|朗读|桌子|月亮|红色|大声地朗读。“地”后面接动作。
          选一个合适的词//慢慢地（　）|走|山|冷|草地|慢慢地走。“地”后面接动作。
          选一个合适的词//轻轻地（　）|关门|大树|天空|高兴|轻轻地关门。“地”后面接动作。
          选一个合适的词//打（　）|电话|苹果|河水|太阳|打电话。
          选一个合适的词//看（　）|电视|歌曲|味道|声音|看电视。
          选一个合适的词//穿（　）|衣服|帽子|手套|眼镜|穿衣服。帽子、手套和眼镜要用“戴”。
          选一个合适的词//戴（　）|帽子|裤子|鞋子|袜子|戴帽子。裤子、鞋子和袜子要用“穿”。
          选一个合适的词//骑（　）|自行车|火车|飞机|轮船|骑自行车。
          选一个合适的词//浇（　）|花|歌|球|书|浇花。
          选一个合适的词//洗（　）|手|歌|云|路|洗手。`)),
        mix(sentences('排一排，变成一句话', `
          小鸟/站在/树上/唱歌。
          妈妈/正在/厨房里/做饭。
          我/最喜欢/吃/苹果。
          弟弟/正在/搭/积木。
          老师/教/我们/写字。
          小猫/爱/吃/鱼。
          秋天的/树叶/变/黄了。
          我们/一起/去/公园。
          爷爷/最爱/种/花。
          小兔子/有/一双/红眼睛。`), sentences('排一排，变成一句话', `
          我/是/一名/小学生。
          爸爸/给我/买了/一本书。
          小狗/跟着/我/跑。
          天上/有/一道/彩虹。
          姐姐/帮/奶奶/洗菜。
          我的/书包/是/蓝色的。
          小鸭子/跳进/水里/游泳。
          同学们/都/喜欢/上体育课。
          这是/我们/美丽的/学校。
          月亮/像/一只/小船。
          青蛙/是/庄稼的/好朋友。
          哥哥/送给我/一个/新足球。
          蝴蝶/飞到/花朵/上面。
          小明/爱看/有趣的/故事书。
          公园里/开满了/五颜六色的/花。
          妹妹/有/一个/布娃娃。
          燕子/飞回/南方/过冬。
          我们/要/爱护/小动物。
          大象/有/一个/长鼻子。
          老奶奶/走在/回家的/路上。
          弟弟/把/玩具/收好了。`)),
      ),
    },
  ],
  english: [
    {
      name: '启蒙单词', icon: 'cat', skill: '动物、颜色、水果、文具等 80 个常见单词', home: '指着家里的东西，用英语说一说',
      make: vocabulary(...WORDS.p1),
    },
    {
      name: '打个招呼', icon: 'Hi!', skill: '问好、告别、道谢和简单的问答', home: '早上和睡前，用英语打个招呼',
      make: byLevel(
        mix(bank(`
          早上见到老师，说什么？|Good morning!|Good night!|Goodbye!|Thank you!|Good morning! 是“早上好”。
          睡觉以前，和妈妈说什么？|Good night!|Good morning!|Hello!|Sorry!|Good night! 是“晚安”。
          放学了，和同学说什么？|Goodbye!|Good morning!|Sorry!|Thank you!|Goodbye! 是“再见”。
          别人帮了你，说什么？|Thank you!|Sorry!|Goodbye!|Hello!|Thank you! 是“谢谢你”。
          不小心碰到别人，说什么？|Sorry!|Thank you!|Good night!|Hello!|Sorry! 是“对不起”。
          朋友过生日，说什么？|Happy birthday!|Good night!|Sorry!|Goodbye!|Happy birthday! 是“生日快乐”。
          下午见到老师，说什么？|Good afternoon!|Good morning!|Good night!|Sorry!|Good afternoon! 是“下午好”。
          见到朋友，打个招呼|Hello!|Goodbye!|Sorry!|Good night!|Hello! 是“你好”。`), phrases(`
          Good evening!|晚上好！
          Good afternoon!|下午好！
          Good morning!|早上好！
          Good night!|晚安！
          Goodbye!|再见！
          Thank you!|谢谢你！
          Excuse me.|打扰一下。
          Happy birthday!|生日快乐！
          Happy New Year!|新年快乐！
          See you tomorrow!|明天见！
          Welcome!|欢迎！
          Well done!|做得好！
          Here you are.|给你。
          Nice to meet you!|很高兴认识你！`)),
        mix(bank(`
          怎么回答？//What's your name?|I'm Lily.|I'm six.|It's red.|Goodbye!|What's your name? 问的是名字。
          怎么回答？//How old are you?|I'm six.|I'm Tom.|I'm fine.|It's a cat.|How old are you? 问的是几岁。
          怎么回答？//How are you?|I'm fine.|I'm Lily.|I'm seven.|It's blue.|How are you? 是“你好吗”。
          怎么回答？//Thank you!|You're welcome.|I'm fine.|Goodbye!|Hello!|You're welcome. 是“不客气”。
          怎么回答？//What colour is it?|It's green.|It's a dog.|I'm six.|Thank you!|What colour 问的是颜色。
          怎么回答？//Nice to meet you!|Nice to meet you, too!|I'm six.|Good night!|Sorry!|很高兴认识你，回答时加上 too，表示“也”。
          怎么回答？//What's this?|It's a book.|I'm Tom.|I'm fine.|Goodbye!|What's this? 是“这是什么”。
          怎么回答？//I'm sorry.|That's OK.|Thank you!|Hello!|I'm six.|That's OK. 是“没关系”。`), answers(`
          What's your name?|My name is Kate.|name|问名字，回答 My name is。
          Are you Tom?|Yes, I am.|yesam|用 Are you 问，用 I am 回答。
          How old is he?|He's seven.|age|How old 问的是几岁。
          How old are you?|I'm eight.|age|How old 问的是几岁。
          What colour is the cat?|It's black.|colour|What colour 问的是颜色。
          What colour is your bag?|It's blue.|colour|What colour 问的是颜色。
          What's that?|It's a bird.|thing|What's that? 是“那是什么”。
          What's in the box?|A ball.|thing|问盒子里有什么。
          How many cats?|Three cats.|number|How many 问的是多少。
          How many pens?|Five pens.|number|How many 问的是多少。
          Who's this?|This is my mum.|who|Who 问的是谁。
          Who's that boy?|He's my brother.|who|Who 问的是谁。
          Where is the dog?|Under the desk.|where|Where 问的是在哪里。
          Where is my pencil?|In your bag.|where|Where 问的是在哪里。
          Can you sing?|Yes, I can.|yescan|用 can 问，用 can 回答。
          Can you run?|No, I can't.|yescan|用 can 问，用 can't 回答“不会”。
          Do you like milk?|Yes, I do.|yesdo|用 Do 问，用 do 回答。
          Do you like fish?|No, I don't.|yesdo|用 Do 问，用 don't 回答“不”。
          How are you?|Fine, thank you.|fine|How are you? 是“你好吗”。
          Goodbye!|Bye! See you!|bye|别人说再见，也说再见。
          Happy birthday!|Thank you!|thanks|别人祝你生日快乐，要说谢谢。
          Here's a gift for you.|Oh, thank you!|thanks|收到礼物，要说谢谢。`)),
        mix(bank(`
          这句话是什么意思？//Stand up.|起立|坐下|开门|安静|Stand up. 是“起立”。
          这句话是什么意思？//Sit down.|坐下|起立|关门|过来|Sit down. 是“坐下”。
          这句话是什么意思？//Open your book.|打开书|合上书|拿出笔|看黑板|open 是“打开”。
          这句话是什么意思？//Close the door.|关门|开门|坐下|起立|close 是“关上”。
          这句话是什么意思？//Listen to me.|听我说|看我|跟我走|坐下|listen 是“听”。
          这句话是什么意思？//Look at me.|看着我|听我说|起立|关门|look 是“看”。
          这句话是什么意思？//Clap your hands.|拍拍手|跺跺脚|摸摸头|挥挥手|clap 是“拍手”。
          这句话是什么意思？//Touch your nose.|摸摸鼻子|摸摸耳朵|拍拍手|闭上眼睛|touch 是“摸”，nose 是“鼻子”。`), phrases(`
          Stand up.|起立。
          Sit down.|坐下。
          Close your eyes.|闭上眼睛。
          Open the window.|打开窗户。
          Raise your hand.|举起手。
          Come here.|过来。
          Be quiet.|安静。
          Line up.|排队。
          Turn around.|转一圈。
          Wash your hands.|洗洗手。
          Draw a circle.|画一个圆。
          Read after me.|跟我读。
          Touch your ears.|摸摸耳朵。
          Stamp your feet.|跺跺脚。`)),
        mix(sentences('排一排，变成一句英语', `
          I/am/six.
          This/is/my/mum.
          I/like/red/apples.
          It/is/a/cat.
          My/name/is/Tom.
          I/can/see/a/bird.
          She/is/my/teacher.
          Here/is/a/book.`, ' '), arrange('p1', `
          Here is a book.|这里有一本书。
          She is my teacher.|她是我的老师。
          My name is Tom.|我的名字叫汤姆。
          I am six.|我六岁。
          This is my nose.|这是我的鼻子。
          The apple is red.|这个苹果是红色的。
          He has a toy car.|他有一辆玩具车。
          I can draw a cat.|我会画一只猫。`)),
      ),
    },
  ],
}
