import { pick, randInt as r } from '../lib/random'
import { answers, bank, byLevel, fill, mix, poems, sentences, sum, tidy, vocabulary } from './quiz'
import { meaning, missingChar } from './idioms'
import { WORDS } from './words'
import { arrange, pronoun, timeWord } from './grammar'
import { sounds, spelled } from './words-zh'
import type { GradeGames } from './index'

export const P4: GradeGames = {
  math: [
    {
      name: '四则运算', icon: '(7+5)×3', skill: '带括号的混合运算、三位数乘除两位数、简便计算', home: '购物时口算：买 3 件每件 25 元，付 100 元找多少',
      make: byLevel(
        () => { const a = r(12, 60), b = r(3, 9), c = r(4, 12); return Math.random() < 0.5 ? sum(`${a} + ${b} × ${c}`, a + b * c, '先算乘法，再算加法') : sum(`${b * c + a} − ${b} × ${c}`, a, '先算乘法，再算减法') },
        () => { const a = r(5, 30), b = r(5, 30), c = r(3, 9); return Math.random() < 0.5 ? sum(`(${a} + ${b}) × ${c}`, (a + b) * c, '先算括号里面的') : sum(`${(a + 2) * c} ÷ (${c + b} − ${b})`, a + 2, '先算括号里面的') },
        () => { const a = r(102, 360), b = r(12, 45); return Math.random() < 0.5 ? sum(`${a} × ${b}`, a * b) : (() => { const q = r(5, 25); return sum(`${b * q} ÷ ${b}`, q, `验算：${b} 乘 ${q} 是 ${b * q}`) })() },
        () => pick([
          () => { const a = r(11, 99); return sum(`25 × ${a} × 4`, a * 100, '先算 25 乘 4，得 100') },
          () => { const a = r(11, 99); return sum(`125 × ${a} × 8`, a * 1000, '先算 125 乘 8，得 1000') },
          () => { const a = r(12, 89), b = r(21, 79); return sum(`${a} × ${b} + ${a} × ${100 - b}`, a * 100, `乘法分配律：${a} 乘（${b} 加 ${100 - b}）`) },
          () => { const a = r(12, 89); return sum(`${a} × 99 + ${a}`, a * 100, `99 个 ${a} 再加 1 个 ${a}，是 100 个 ${a}`) },
        ])(),
      ),
    },
    {
      name: '大数和小数', icon: '0.75', skill: '改写大数、小数加减、移动小数点、三角形内角和', home: '看价格标签，算两样东西一共多少钱',
      make: byLevel(
        () => { const w = r(12, 999); return pick([() => fill(`${w}0000 改写成用“万”作单位，是多少万？`, w, `去掉末尾 4 个 0，就是 ${w} 万。`), () => { const n = w * 10000 + r(1, 9) * 1000 + r(100, 999); const near4 = Math.round(n / 10000); return fill(`${n} 四舍五入到万位，约是多少万？`, near4, `看千位上的 ${Math.floor(n / 1000) % 10}，${Math.floor(n / 1000) % 10 > 4 ? '向前进 1' : '直接舍去'}，约是 ${near4} 万。`) }])() },
        () => { const a = r(11, 99) / 10, b = r(101, 899) / 100; const s = tidy(a + b); return Math.random() < 0.5 ? sum(`${a} + ${b}`, s, '小数点要对齐', true) : sum(`${s} − ${b}`, a, '小数点要对齐', true) },
        () => { const n = r(101, 999) / 100, k = pick([10, 100, 1000]); const way = k === 10 ? '一位' : k === 100 ? '两位' : '三位'; return Math.random() < 0.5 ? sum(`${n} × ${k}`, n * k, `小数点向右移动${way}`, true) : sum(`${tidy(n * 100)} ÷ ${k}`, (n * 100) / k, `小数点向左移动${way}`, true) },
        () => { const a = r(30, 80), b = r(30, 80); return Math.random() < 0.6 ? fill(`三角形的两个角是 ${a}° 和 ${b}°，第三个角是多少度？`, 180 - a - b, `内角和是 180°，180 − ${a} − ${b} = ${180 - a - b}。`) : fill(`直角三角形的一个锐角是 ${a}°，另一个锐角是多少度？`, 90 - a, `两个锐角合起来是 90°，90 − ${a} = ${90 - a}。`) },
      ),
    },
  ],
  logic: [
    {
      name: '鸡兔同笼', icon: '鸡兔', skill: '用假设法解决“两种东西混在一起”的问题', home: '用硬币玩：一共 10 枚，合计 7 元，1 元和 5 角各几枚',
      make: byLevel(
        () => { const a = r(2, 9), b = r(2, 9); return fill(`笼子里有 ${a} 只鸡和 ${b} 只兔，一共有几条腿？`, 2 * a + 4 * b, `鸡有 ${2 * a} 条腿，兔有 ${4 * b} 条腿，一共 ${2 * a + 4 * b} 条。`) },
        () => { const a = r(2, 9), b = r(2, 9), n = a + b, legs = 2 * a + 4 * b; return fill(`鸡和兔一共 ${n} 只，有 ${legs} 条腿。兔有几只？`, b, `假设全是鸡，有 ${2 * n} 条腿，少了 ${legs - 2 * n} 条；每只兔多 2 条，所以兔有 ${b} 只。`) },
        () => { const a = r(2, 9), b = r(2, 9), n = a + b, w = 2 * a + 3 * b; return fill(`自行车和三轮车一共 ${n} 辆，有 ${w} 个轮子。三轮车有几辆？`, b, `假设全是自行车，有 ${2 * n} 个轮子，少了 ${w - 2 * n} 个；每辆三轮车多 1 个，所以有 ${b} 辆。`) },
        () => { const n = pick([10, 12, 15, 20]), bad = r(1, 5), score = (n - bad) * 10 - bad * 5; return fill(`比赛共 ${n} 道题，答对一题得 10 分，答错一题扣 5 分。小明全答了，得 ${score} 分。他答错了几题？`, bad, `假设全对，得 ${n * 10} 分，少了 ${n * 10 - score} 分；错一题少 15 分，所以错了 ${bad} 题。`) },
        ),
    },
    {
      name: '行程和安排', icon: '60km', skill: '路程、速度和时间的关系，合理安排时间', home: '出门前算一算：几点出发才来得及',
      make: byLevel(
        () => { const v = r(4, 12) * 10, t = r(2, 8); return fill(`汽车每小时行 ${v} 千米，${t} 小时行多少千米？`, v * t, `路程 = 速度 × 时间，${v} × ${t} = ${v * t}。`) },
        () => { const v = r(4, 12) * 10, t = r(2, 8); return Math.random() < 0.5 ? fill(`甲乙两地相距 ${v * t} 千米，汽车每小时行 ${v} 千米，要行几小时？`, t, `时间 = 路程 ÷ 速度，${v * t} ÷ ${v} = ${t}。`) : fill(`汽车 ${t} 小时行了 ${v * t} 千米，每小时行多少千米？`, v, `速度 = 路程 ÷ 时间，${v * t} ÷ ${t} = ${v}。`) },
        () => { const a = r(50, 70), b = r(50, 80), t = r(3, 9); return fill(`两人从两地同时出发，面对面走。一人每分走 ${a} 米，另一人每分走 ${b} 米，${t} 分后相遇。两地相距多少米？`, (a + b) * t, `每分一共走 ${a + b} 米，${a + b} × ${t} = ${(a + b) * t}。`) },
        () => { const n = r(2, 9), m = r(2, 5); return fill(`一口锅一次最多烙 2 张饼，两面都要烙，每面要 ${m} 分。烙 ${n} 张饼最少要几分？`, n * m, `${n} 张饼有 ${n * 2} 面，每次烙 2 面，最少烙 ${n} 次：${n} × ${m} = ${n * m}。`) },
      ),
    },
  ],
  chinese: [
    {
      name: '字词成语', icon: '行', skill: '多音字、改错别字、成语和它的意思', home: '看到多音字，比一比谁组的词多',
      make: byLevel(
        sounds,
        mix(bank(`
          哪个词没有错别字？|再见|在见|再现代|在次|“再”表示又一次，再见。
          哪个词没有错别字？|已经|以经|己经|已径|“已经”的“已”半封口。
          哪个词没有错别字？|刻苦|克苦|刻古|客苦|刻苦的“刻”是雕刻的“刻”。
          哪个词没有错别字？|急躁|急燥|极躁|急噪|急躁和脚跺地有关，用足字旁。
          哪个词没有错别字？|干燥|干躁|干澡|干噪|干燥和火有关，用火字旁。
          哪个词没有错别字？|清晰|清淅|清浙|轻晰|清晰的“晰”是日字旁。
          哪个词没有错别字？|振奋|震奋|振愤|镇奋|振奋的“振”是提手旁。
          哪个词没有错别字？|辩论|辨论|辫论|辩轮|辩论要说话，中间是言字旁。
          哪个词没有错别字？|辨别|辩别|辫别|辨蹩|辨别的“辨”中间是一点一撇。
          哪个词没有错别字？|安详|安祥|按详|安样|安详的“详”是言字旁。`), spelled),
        () => missingChar(4, Math.random() < 0.5 ? 0 : 1)(),
        () => meaning(4, Math.random() < 0.5 ? 0 : 1)(),
      ),
    },
    {
      name: '古诗擂台', icon: '诗', skill: '读熟 9 首古诗，能接句、补字、认出作者和题目', home: '每周选一首，一起查查诗人的故事',
      make: poems(`
        暮江吟|白居易|一道残阳铺水中/半江瑟瑟半江红/可怜九月初三夜/露似真珠月似弓
        题西林壁|苏轼|横看成岭侧成峰/远近高低各不同/不识庐山真面目/只缘身在此山中
        雪梅|卢钺|梅雪争春未肯降/骚人阁笔费评章/梅须逊雪三分白/雪却输梅一段香
        出塞|王昌龄|秦时明月汉时关/万里长征人未还/但使龙城飞将在/不教胡马度阴山
        凉州词|王翰|葡萄美酒夜光杯/欲饮琵琶马上催/醉卧沙场君莫笑/古来征战几人回
        夏日绝句|李清照|生当作人杰/死亦为鬼雄/至今思项羽/不肯过江东
        别董大|高适|千里黄云白日曛/北风吹雁雪纷纷/莫愁前路无知己/天下谁人不识君
        芙蓉楼送辛渐|王昌龄|寒雨连江夜入吴/平明送客楚山孤/洛阳亲友如相问/一片冰心在玉壶
        宿新市徐公店|杨万里|篱落疏疏一径深/树头新绿未成阴/儿童急走追黄蝶/飞入菜花无处寻`),
    },
  ],
  english: [
    {
      name: '分类单词', icon: 'chef', skill: '教室、职业、天气、购物等 80 个单词', home: '说说家里人的职业，用英语怎么讲',
      make: vocabulary(...WORDS.p4),
    },
    {
      name: '情景对话', icon: 'OK?', skill: '问时间、价钱、天气、位置，物主代词', home: '玩买东西的游戏，用英语问价钱',
      make: byLevel(
        mix(bank(`
          怎么回答？//What time is it?|It's seven o'clock.|It's sunny.|It's ten yuan.|It's Monday.|What time 问的是时间。
          怎么回答？//How much is this skirt?|It's fifty yuan.|It's red.|It's six o'clock.|It's here.|How much 问的是价钱。
          怎么回答？//What's the weather like?|It's windy.|It's nine o'clock.|It's cheap.|I like it.|问的是天气。
          怎么回答？//Where is the library?|It's on the second floor.|It's three o'clock.|It's big.|It's a book.|Where 问的是地方。
          怎么回答？//What's your father's job?|He's a doctor.|He's tall.|He's at home.|He's my father.|job 问的是职业。
          怎么回答？//What would you like for dinner?|Some fish, please.|At six o'clock.|In the kitchen.|Yes, I do.|问晚餐想吃什么。
          怎么回答？//Can I help you?|Yes. I want a hat.|You're welcome.|I'm fine.|It's sunny.|店员问“您要买什么”，回答想买的东西。
          怎么回答？//Are these your shoes?|Yes, they are.|Yes, it is.|Yes, I am.|Yes, I can.|these 是复数，用 they 回答。`), answers(`
          What's the time?|It's half past six.|time|问的是时间。
          When does school start?|At eight o'clock.|time|When 问的是时间。
          What time do you go to bed?|At nine.|time|What time 问的是几点。
          How much are these shoes?|They're ninety yuan.|price|How much 问的是价钱。
          How much is the scarf?|It's twenty yuan.|price|How much 问的是价钱。
          Is it cold outside?|Yes. Put on your coat.|cold|外面冷，要穿外套。
          What's the weather like in Beijing?|It's cloudy.|weather|问的是天气。
          Is it hot in Sydney?|Yes, it's hot and sunny.|weather|问的是天气。
          Where is the gym?|It's next to the canteen.|where|Where 问的是地方。
          Where's the teachers' office?|It's on the first floor.|where|Where 问的是地方。
          What's your mother's job?|She's a nurse.|job|job 问的是职业。
          Is your uncle a driver?|No, he's a cook.|job|问叔叔的职业。
          Whose coat is this?|It's Sarah's.|whose|Whose 问的是谁的。
          Whose gloves are those?|They're mine.|whose|Whose 问的是谁的。
          Would you like some soup?|Yes, please.|reply|别人请你吃东西，想要就说 Yes, please。
          Do you want more rice?|No, thanks. I'm full.|reply|不想要就说 No, thanks。
          How many students are there in your class?|Forty-five.|number|How many 问的是数量。
          How many people are there in your family?|Four.|number|How many 问的是数量。
          Can I use your ruler?|Sure. Here you are.|reply|别人借东西，答应就说 Sure。
          Can I try this on?|Of course.|reply|在商店试穿，店员说 Of course。
          Let's clean the classroom!|Good idea!|reply|同意别人的建议，说 Good idea。
          Let's go home now.|OK. Let's go!|reply|同意别人的建议。`)),
        mix(bank(`
          选一个词填空//This is Amy. ___ hair is long.|Her|She|His|Hers|Amy 是女孩，“她的”用 Her。
          选一个词填空//That is my brother. ___ name is John.|His|He|Her|Him|brother 是男的，“他的”用 His。
          选一个词填空//The coat is ___.（这件外套是我的）|mine|my|me|I|后面没有名词，用 mine。
          选一个词填空//Is this ___ ruler?（你的）|your|yours|you|you're|后面有名词，用 your。
          选一个词填空//We love ___ school.|our|us|ours|we|“我们的”放在名词前，用 our。
          选一个词填空//The cows are big. ___ are fat.|They|Them|Their|It|做主语，用 They。
          选一个词填空//Look at ___.（看他）|him|he|his|she|放在 at 后面，用 him。
          选一个词填空//These shoes are ___.（是李明的）|Li Ming's|Li Ming|Li Mings|Li Mings'|表示“谁的”，加 's。`), pronoun),
        mix(bank(`
          选一个词填空//It's time ___ breakfast.|for|to|at|on|后面是名词，用 for。
          选一个词填空//It's time ___ go to bed.|to|for|at|in|后面是动作，用 to。
          选一个词填空//We have lunch ___ twelve o'clock.|at|on|in|to|几点钟前面用 at。
          选一个词填空//I play football ___ Saturday.|on|at|in|for|星期几前面用 on。
          选一个词填空//It is warm ___ spring.|in|on|at|to|季节前面用 in。
          选一个词填空//The teacher's desk is near ___ window.|the|a lot|an|some|说的是教室里那扇窗，用 the。
          选一个词填空//You ___ wear a coat. It's cold.|can|is|are|does|can 表示“可以”。
          选一个词填空//There ___ some milk in the glass.|is|are|am|be|milk 不能一个一个数，用 is。`), timeWord),
        mix(sentences('排一排，变成一句英语', `
          What/time/is/it/now?
          How/much/are/these/apples?
          It/is/time/for/dinner.
          My/mother/is/a/nurse.
          The/library/is/on/the/first/floor.
          Can/I/go/outside/now?
          Whose/coat/is/this?
          These/shoes/are/very/nice.`, ' '), arrange('p4', `
          What time is it now?|现在几点了？
          It is time for dinner.|该吃晚饭了。
          My mother is a nurse.|我妈妈是护士。
          Whose coat is this?|这是谁的外套？
          These shoes are very nice.|这双鞋很好看。
          The light is near the window.|灯在窗户旁边。
          She is wearing a yellow skirt.|她穿着一条黄色的短裙。
          The weather is cool today.|今天天气凉爽。
          How much is this umbrella?|这把雨伞多少钱？`)),
      ),
    },
  ],
}
