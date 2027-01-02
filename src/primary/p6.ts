import { pick, randInt as r } from '../lib/random'
import { fraction, gcd } from './p5'
import { bank, byLevel, choose, complete, fill, mix, poems, tidy, vocabulary } from './quiz'
import { WORDS } from './words'
import { comparative, future, past } from './grammar'
import type { GradeGames } from './index'

/** 最简分数，分子比分母小 */
const proper = () => { const b = r(3, 9); let a = r(1, b - 1); while (gcd(a, b) > 1) a = r(1, b - 1); return [a, b] as const }
const fractionChoice = (show: string, top: number, bottom: number, others: [number, number][], why: string) => {
  const right = fraction(top, bottom)
  return choose('算一算，结果用最简分数', right, [...others.map(([x, y]) => fraction(x, y)), fraction(top + 1, bottom), fraction(top + 2, bottom), fraction(top, bottom + 1)], `${why} = ${right}。`, { show: `${show} = ?` })
}
/** 互质的一对数，用来出比 */
const ratio = () => pick([[2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [2, 5], [1, 3], [5, 8], [4, 7]] as const)
const PI = 3.14

export const P6: GradeGames = {
  math: [
    {
      name: '分数百分数', icon: '25%', skill: '分数乘除法、百分数互化、折扣和求一个数的百分之几', home: '看到打折标签，一起算一算便宜了多少',
      make: byLevel(
        () => { const [a, b] = proper(); if (Math.random() < 0.5) { const k = r(2, 9); return fill(`${b * k} 的 ${a}/${b} 是多少？`, a * k, `${b * k} ÷ ${b} × ${a} = ${a * k}。`) } const [c, d] = proper(); return fractionChoice(`${a}/${b} × ${c}/${d}`, a * c, b * d, [[a + c, b + d], [a * d, b * c]], `分子乘分子，分母乘分母：${a * c}/${b * d}`) },
        () => { const [a, b] = proper(), [c, d] = proper(); return fractionChoice(`${a}/${b} ÷ ${c}/${d}`, a * d, b * c, [[a * c, b * d], [b * c, a * d]], `除以一个分数，等于乘它的倒数：${a}/${b} × ${d}/${c}`) },
        () => { const n = r(1, 99); const [a, b] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [1, 20], [7, 10]]); const v = tidy((a / b) * 100); return Math.random() < 0.5 ? choose('化成百分数', `${n}%`, [`${tidy(n / 10)}%`, `${n * 10}%`, `${tidy(n / 100)}%`], `小数点向右移动两位，加上百分号：${n}%。`, { show: String(n / 100) }) : choose('化成百分数', `${v}%`, [`${tidy(v / 10)}%`, `${v + 5}%`, `${a}${b}%`, `${v + 10}%`], `${a} ÷ ${b} = ${tidy(a / b)} = ${v}%。`, { show: `${a}/${b}` }) },
        () => { const p = r(2, 20) * 20, z = r(5, 9); return pick([
          () => fill(`一件衣服原价 ${p} 元，打${'零一二三四五六七八九'[z]}折后是多少元？`, (p * z) / 10, `打${'零一二三四五六七八九'[z]}折就是原价的 ${z * 10}%，${p} × ${z / 10} = ${(p * z) / 10}。`),
          () => fill(`全校有 ${p} 人，${z * 10}% 的人会游泳。会游泳的有多少人？`, (p * z) / 10, `${p} × ${z * 10}% = ${(p * z) / 10}。`),
          () => fill(`一本书看了 ${z * 10}%，正好是 ${(p * z) / 10} 页。这本书有多少页？`, p, `${(p * z) / 10} ÷ ${z * 10}% = ${p}。`),
        ])() },
      ),
    },
    {
      name: '圆和比', icon: '3.14', skill: '圆的周长和面积、化简比、按比分配、圆柱和圆锥', home: '量一量碗口的直径，算出它的周长',
      make: byLevel(
        () => { const n = r(1, 10); return Math.random() < 0.5 ? fill(`圆的直径是 ${n} 厘米，周长是多少厘米？（π 取 3.14）`, PI * n, `周长 = π × 直径，3.14 × ${n} = ${tidy(PI * n)}。`, { dot: true }) : fill(`圆的半径是 ${n} 厘米，面积是多少平方厘米？（π 取 3.14）`, PI * n * n, `面积 = π × 半径 × 半径，3.14 × ${n * n} = ${tidy(PI * n * n)}。`, { dot: true }) },
        () => { const [a, b] = ratio(), k = r(2, 9); return choose('化成最简整数比', `${a} : ${b}`, [`${b} : ${a}`, `${a + 1} : ${b}`, `${a} : ${b + 1}`], `前后都除以 ${k}，得 ${a} : ${b}。`, { show: `${a * k} : ${b * k}` }) },
        () => { const [a, b] = ratio(), k = r(3, 12), big = Math.random() < 0.5; return fill(`把 ${(a + b) * k} 本书按 ${a} : ${b} 分给甲班和乙班，${big ? '乙' : '甲'}班分到多少本？`, (big ? b : a) * k, `一共 ${a + b} 份，每份 ${k} 本，${big ? '乙' : '甲'}班有 ${big ? b : a} 份，是 ${(big ? b : a) * k} 本。`) },
        () => { const s = r(3, 20) * 3, h = r(2, 10); return pick([
          () => fill(`圆柱的底面积是 ${s} 平方厘米，高是 ${h} 厘米，体积是多少立方厘米？`, s * h, `体积 = 底面积 × 高，${s} × ${h} = ${s * h}。`),
          () => fill(`圆锥的底面积是 ${s} 平方厘米，高是 ${h} 厘米，体积是多少立方厘米？`, (s * h) / 3, `体积 = 底面积 × 高 ÷ 3，${s} × ${h} ÷ 3 = ${(s * h) / 3}。`),
          () => fill(`一个圆锥的体积是 ${s} 立方厘米，和它等底等高的圆柱体积是多少立方厘米？`, s * 3, `等底等高时，圆柱是圆锥的 3 倍，${s} × 3 = ${s * 3}。`),
        ])() },
      ),
    },
  ],
  logic: [
    {
      name: '鸽巢问题', icon: '鸽巢', skill: '从最不巧的情况想起，说明“至少”', home: '摸袜子游戏：至少摸几只，一定能配成一双',
      make: byLevel(
        () => { const box = r(3, 8), k = r(1, 3), rest = r(1, box - 1), n = box * k + rest; return fill(`把 ${n} 支铅笔放进 ${box} 个笔筒，总有一个笔筒里至少有几支？`, k + 1, `${n} ÷ ${box} = ${k} 余 ${rest}，平均放好后还剩 ${rest} 支，所以至少是 ${k} + 1 = ${k + 1} 支。`) },
        () => { const c = r(2, 12); return fill(`袋子里有 ${c} 种颜色的球，每种都有很多个。至少摸出几个，才能保证有 2 个颜色相同？`, c + 1, `最不巧时，${c} 种颜色各摸到 1 个，再摸 1 个就一定有相同的：${c} + 1 = ${c + 1}。`) },
        () => { const c = r(2, 6), same = r(3, 5); return fill(`袋子里有 ${c} 种颜色的球，每种都有很多个。至少摸出几个，才能保证有 ${same} 个颜色相同？`, c * (same - 1) + 1, `最不巧时，每种颜色都摸到 ${same - 1} 个，共 ${c * (same - 1)} 个，再摸 1 个就够了。`) },
        () => { const a = r(3, 8), b = r(3, 8), c = r(3, 8); const [name, n] = pick([['红球', a], ['黄球', b], ['蓝球', c]] as [string, number][]); return fill(`袋子里有 ${a} 个红球、${b} 个黄球、${c} 个蓝球。至少摸出几个，才能保证摸到${name}？`, a + b + c - n + 1, `最不巧时，先把另外 ${a + b + c - n} 个全摸出来，再摸 1 个一定是${name}。`) },
      ),
    },
    {
      name: '工程和数形', icon: '1+3+5', skill: '合作完成工作、用图形理解数列、比例尺、正负数', home: '看天气预报，算一算一天的温差',
      make: byLevel(
        () => { const [a, b, t] = pick([[3, 6, 2], [6, 12, 4], [10, 15, 6], [12, 4, 3], [20, 30, 12], [20, 5, 4], [15, 30, 10], [8, 24, 6], [12, 6, 4], [14, 35, 10], [18, 9, 6], [24, 12, 8]]); const [who, job] = pick([['甲队', '修一条路'], ['师傅', '做一批零件'], ['第一台机器', '加工一批布料']]); const other = { 甲队: '乙队', 师傅: '徒弟', 第一台机器: '第二台机器' }[who]!; return fill(`${job}，${who}单独做要 ${a} 天，${other}单独做要 ${b} 天。两边合作，几天完成？`, t, `每天一共完成 1/${a} + 1/${b} = 1/${t}，所以要 ${t} 天。`) },
        () => { const n = r(4, 15); return Math.random() < 0.6 ? fill(`从 1 开始，${n} 个连续奇数相加，和是多少？`, n * n, `能摆成每边 ${n} 个的正方形，和是 ${n} × ${n} = ${n * n}。`, { show: `1 + 3 + 5 + … + ${2 * n - 1}` }) : fill('从 1 一直加下去，和是多少？', (n * (n + 1)) / 2, `首尾配对：${n + 1} × ${n} ÷ 2 = ${(n * (n + 1)) / 2}。`, { show: `1 + 2 + 3 + … + ${n}` }) },
        () => { const k = pick([1000, 2000, 5000, 10000]), cm = r(2, 15); return fill(`比例尺是 1 : ${k}，图上 ${cm} 厘米表示实际多少米？`, (cm * k) / 100, `${cm} × ${k} = ${cm * k} 厘米，合 ${(cm * k) / 100} 米。`) },
        () => { const a = r(1, 12), b = r(2, 15); return Math.random() < 0.6 ? fill(`今天最低气温零下 ${a}℃，最高气温 ${b}℃。相差多少度？`, a + b, `从零下 ${a}℃ 到 0℃ 是 ${a} 度，再到 ${b}℃ 是 ${b} 度，一共 ${a + b} 度。`) : (() => { const set = [-a, -a - r(1, 4), b, 0]; const low = Math.min(...set); return choose('哪个数最小？', low, set, `负数比 0 小；负号后面的数越大，这个负数越小。最小的是 ${low}。`, { show: set.join('　') }) })() },
      ),
    },
  ],
  chinese: [
    {
      name: '文言和名著', icon: '文', skill: '名言警句、文言字词、名著人物和文学常识', home: '一起看一集名著动画，聊聊最喜欢的人物',
      make: byLevel(
        mix(bank(`
          把名言补完整//三人行，（　）|必有我师焉|不亦说乎|温故而知新|学而不厌|出自《论语》，别人身上总有值得学习的地方。
          把名言补完整//学而不思则罔，（　）|思而不学则殆|不亦说乎|不耻下问|必有我师焉|出自《论语》，学习和思考要结合。
          把名言补完整//温故而知新，（　）|可以为师矣|不亦乐乎|思而不学则殆|有志者事竟成|出自《论语》，复习旧的，能有新的体会。
          把名言补完整//有志者，（　）|事竟成|业精于勤|必有我师|贵有恒|有志向的人，事情最终会成功。
          把名言补完整//读书破万卷，（　）|下笔如有神|书山有路勤为径|其义自见|开卷有益|出自杜甫的诗，书读得多，写作才顺手。
          把名言补完整//少壮不努力，（　）|老大徒伤悲|白首方悔读书迟|一寸光阴一寸金|今日事今日毕|出自《长歌行》，要珍惜时间。
          把名言补完整//书山有路勤为径，（　）|学海无涯苦作舟|下笔如有神|老大徒伤悲|天道酬勤|勤奋刻苦，才能学到知识。
          把名言补完整//天下兴亡，（　）|匹夫有责|事竟成|有备无患|必有我师|国家的事，每个人都有责任。
          把名言补完整//千里之行，（　）|始于足下|事竟成|贵有恒|积土成山|出自《老子》，再远的路也从第一步开始。`), complete('把名言补完整', `
          不以规矩，（　）|不能成方圆|出自《孟子》，做事要有规矩。
          己所不欲，（　）|勿施于人|出自《论语》，自己不愿意的，不要强加给别人。
          知之为知之，（　）|不知为不知|出自《论语》，学习要老实。
          敏而好学，（　）|不耻下问|出自《论语》，向不如自己的人请教也不觉得丢脸。
          学而时习之，（　）|不亦说乎|出自《论语》，学了按时复习，是愉快的事。
          有朋自远方来，（　）|不亦乐乎|出自《论语》，朋友远道而来，很快乐。
          业精于勤，（　）|荒于嬉|出自韩愈《进学解》，学业靠勤奋才能精通。
          宝剑锋从磨砺出，（　）|梅花香自苦寒来|经过磨炼，才会有成就。
          海内存知己，（　）|天涯若比邻|出自王勃的诗，知心朋友再远也像在身边。
          不积跬步，（　）|无以至千里|出自《荀子·劝学》，成功要一点一点积累。
          不积小流，（　）|无以成江海|出自《荀子·劝学》，积少才能成多。
          近朱者赤，（　）|近墨者黑|环境和朋友会影响一个人。
          欲穷千里目，（　）|更上一层楼|出自王之涣《登鹳雀楼》，站得高才看得远。
          纸上得来终觉浅，（　）|绝知此事要躬行|出自陆游的诗，知识要亲自实践。
          莫等闲，白了少年头，（　）|空悲切|出自岳飞《满江红》，不要虚度年华。
          人无远虑，（　）|必有近忧|出自《论语》，要有长远打算。
          路漫漫其修远兮，（　）|吾将上下而求索|出自屈原《离骚》，要不断探索。
          谁言寸草心，（　）|报得三春晖|出自孟郊《游子吟》，母爱难以报答。
          问渠那得清如许，（　）|为有源头活水来|出自朱熹的诗，要不断学习新知识。
          落红不是无情物，（　）|化作春泥更护花|出自龚自珍《己亥杂诗》。
          勿以恶小而为之，（　）|勿以善小而不为|刘备告诫儿子的话，小坏事不做，小好事要做。
          玉不琢，（　）|不成器|出自《礼记》，人要学习才能成才。
          机不可失，（　）|时不再来|机会来了要抓住。`)),
        mix(bank(`
          加引号的字是什么意思？//思“援”弓缴而射之|引，拉|帮助|拿走|援军|出自《学弈》，“援”在这里是“拉”。
          加引号的字是什么意思？//孔子不能“决”也|判断|决心|冲开|告别|出自《两小儿辩日》，“决”是“判断”。
          加引号的字是什么意思？//孰为汝多“知”乎|智慧|知道|告诉|朋友|“知”在这里同“智”，是“智慧”。
          加引号的字是什么意思？//日初出大如车盖，“及”日中则如盘盂|到|和|来得及|以及|“及”在这里是“到”。
          加引号的字是什么意思？//郑人有“欲”买履者|想要|贪心|喜欢|应该|“欲”是“想要”。
          加引号的字是什么意思？//兔“走”触株，折颈而死|跑|步行|离开|拜访|古文里的“走”是“跑”。
          加引号的字是什么意思？//孔子东游，见两小儿辩“斗”|争论|打架|量具|星星|“辩斗”是“争论、辩论”。
          加引号的字是什么意思？//学而时习之，不亦“说”乎|愉快|说话|劝说|说明|“说”在这里同“悦”，是“愉快”。`), bank(`
          加引号的字是什么意思？//学弈：“弈”秋，通国之善弈者也|下棋|跳舞|射箭|唱歌|“弈”是“下棋”。
          加引号的字是什么意思？//使弈秋“诲”二人弈|教导|后悔|责骂|告别|“诲”是“教导”。
          加引号的字是什么意思？//虽与之“俱”学|一起|都会|害怕|工具|“俱”是“一起”。
          加引号的字是什么意思？//我以日始出时“去”人近|距离|前往|过去|除去|古文里的“去”常表示“离开、距离”。
          加引号的字是什么意思？//日初出沧沧凉凉，及其日中如探“汤”|热水|菜汤|河水|姓氏|古文里的“汤”是“热水”。
          加引号的字是什么意思？//宁信“度”，无自信也|量好的尺码|温度|度过|态度|《郑人买履》里的“度”是量好的尺码。
          加引号的字是什么意思？//先自度其足，而置之其“坐”|座位|坐下|坐车|作业|“坐”同“座”，是“座位”。
          加引号的字是什么意思？//因释其耒而守株，“冀”复得兔|希望|害怕|河北|记得|“冀”是“希望”。
          加引号的字是什么意思？//田中有“株”，兔走触株|树桩|珍珠|禾苗|石头|“株”是露在地面上的树桩。
          加引号的字是什么意思？//融四岁，能“让”梨|谦让|使得|责备|转卖|孔融让梨，“让”是“谦让”。
          加引号的字是什么意思？//父“异”焉，借旁近与之|感到奇怪|不同|分开|生气|《伤仲永》里的“异”是“对……感到奇怪”。
          加引号的字是什么意思？//有良田美池桑竹之“属”|类|属于|家属|下属|“属”在这里是“类”。
          加引号的字是什么意思？//群儿戏于庭，一儿登瓮，足跌“没”水中|沉没|没有|消失不见|淹死|《司马光》里的“没”是“沉入”。
          加引号的字是什么意思？//光持石击瓮破之，水“迸”|涌出|结冰|流走不见|变热|“迸”是“涌出”。
          加引号的字是什么意思？//众皆“弃”去|放弃，离开|捡起|哭泣|讨论|“弃”是“抛下”，大家都跑开了。
          加引号的字是什么意思？//遥“闻”水声，喜甚|听见|闻到|新闻|问|古文里的“闻”是“听见”。
          加引号的字是什么意思？//屠惧，“投”以骨|扔|投票|投降|寄出|“投”是“扔”。
          加引号的字是什么意思？//囊萤夜读：“家贫”不常得油|家里穷|家里远|家里吵|家里冷|“贫”是“穷”。
          加引号的字是什么意思？//胤“恭勤不倦”|谦逊勤奋，不知疲倦|又累又困|对人冷淡|喜欢睡觉|“恭”是谦逊，“勤”是勤奋。
          加引号的字是什么意思？//过是溪，逢老媪“方”磨铁杵|正在|方形|地方|方法|《铁杵成针》里的“方”是“正在”。
          加引号的字是什么意思？//太白感其意，“还”卒业|回去|还有|归还|仍然|“还”是“回去”，回去完成了学业。
          加引号的字是什么意思？//弗能“应”也|回答|应该|答应|反应|《自相矛盾》里的“应”是“回答”。
          加引号的字是什么意思？//吾盾之坚，物莫能“陷”也|刺穿|掉进|陷害|凹下|“陷”是“刺穿”。`)),
        mix(bank(`
          这个人物出自哪本书？//孙悟空|《西游记》|《水浒传》|《三国演义》|《红楼梦》|孙悟空保护唐僧取经，出自《西游记》。
          这个人物出自哪本书？//诸葛亮|《三国演义》|《水浒传》|《西游记》|《红楼梦》|草船借箭的诸葛亮，出自《三国演义》。
          这个人物出自哪本书？//武松|《水浒传》|《三国演义》|《西游记》|《红楼梦》|景阳冈打虎的武松，出自《水浒传》。
          这个人物出自哪本书？//林黛玉|《红楼梦》|《水浒传》|《三国演义》|《西游记》|林黛玉出自《红楼梦》。
          这个故事出自哪本书？//三顾茅庐|《三国演义》|《水浒传》|《西游记》|《红楼梦》|刘备三次请诸葛亮，出自《三国演义》。
          这个故事出自哪本书？//三借芭蕉扇|《西游记》|《水浒传》|《三国演义》|《红楼梦》|孙悟空向铁扇公主借扇子，出自《西游记》。
          这个故事出自哪本书？//倒拔垂杨柳|《水浒传》|《三国演义》|《西游记》|《红楼梦》|主人公是鲁智深，出自《水浒传》。
          这个人物出自哪本书？//星期五|《鲁滨逊漂流记》|《汤姆·索亚历险记》|《骑鹅旅行记》|《爱丽丝漫游奇境》|“星期五”是鲁滨逊在荒岛上救下的人。
          这个人物出自哪本书？//尼尔斯|《骑鹅旅行记》|《鲁滨逊漂流记》|《汤姆·索亚历险记》|《爱丽丝漫游奇境》|尼尔斯骑着鹅旅行，出自《骑鹅旅行记》。`), complete('出自哪本书？', `
          猪八戒|《西游记》|猪八戒出自《西游记》。
          唐僧|《西游记》|唐僧取经，出自《西游记》。
          大闹天宫|《西游记》|孙悟空大闹天宫，出自《西游记》。
          三打白骨精|《西游记》|孙悟空三打白骨精，出自《西游记》。
          关羽|《三国演义》|关羽出自《三国演义》。
          张飞|《三国演义》|张飞出自《三国演义》。
          曹操|《三国演义》|曹操出自《三国演义》。
          草船借箭|《三国演义》|诸葛亮草船借箭，出自《三国演义》。
          桃园三结义|《三国演义》|刘备、关羽、张飞结为兄弟，出自《三国演义》。
          空城计|《三国演义》|诸葛亮用空城计，出自《三国演义》。
          宋江|《水浒传》|宋江出自《水浒传》。
          林冲|《水浒传》|林冲出自《水浒传》。
          李逵|《水浒传》|李逵出自《水浒传》。
          景阳冈打虎|《水浒传》|武松打虎，出自《水浒传》。
          智取生辰纲|《水浒传》|吴用等人智取生辰纲，出自《水浒传》。
          贾宝玉|《红楼梦》|贾宝玉出自《红楼梦》。
          刘姥姥进大观园|《红楼梦》|刘姥姥出自《红楼梦》。
          王熙凤|《红楼梦》|王熙凤出自《红楼梦》。
          精卫填海|《山海经》|精卫填海的故事出自《山海经》。
          丑小鸭|《安徒生童话》|丑小鸭出自《安徒生童话》。
          卖火柴的小女孩|《安徒生童话》|出自《安徒生童话》。
          白雪公主|《格林童话》|白雪公主出自《格林童话》。
          灰姑娘|《格林童话》|灰姑娘出自《格林童话》。
          狐狸和葡萄|《伊索寓言》|狐狸吃不到葡萄说葡萄酸，出自《伊索寓言》。`)),
        mix(bank(`
          文学常识|《西游记》的作者是吴承恩|《西游记》的作者是曹雪芹|《西游记》的作者是施耐庵|《西游记》的作者是鲁迅|《西游记》的作者一般认为是明代的吴承恩。
          文学常识|李白被称为“诗仙”|李白被称为“诗圣”|杜甫被称为“诗仙”|王维被称为“诗圣”|李白是“诗仙”，杜甫是“诗圣”，王维是“诗佛”。
          文学常识|《史记》的作者是司马迁|《史记》的作者是司马光|《史记》的作者是孔子|《史记》的作者是屈原|《史记》是西汉司马迁写的。
          文学常识|《三国演义》的作者是罗贯中|《三国演义》的作者是吴承恩|《三国演义》的作者是曹雪芹|《三国演义》的作者是陈寿|陈寿写的是史书《三国志》。
          文学常识|《少年闰土》的作者是鲁迅|《少年闰土》的作者是老舍|《少年闰土》的作者是冰心|《少年闰土》的作者是巴金|《少年闰土》选自鲁迅的《故乡》。
          哪个节日吃粽子、赛龙舟？|端午节|中秋节|重阳节|元宵节|端午节在农历五月初五，人们纪念屈原。
          哪个节日登高、赏菊？|重阳节|端午节|清明节|元宵节|重阳节在农历九月初九。
          “但愿人长久，千里共婵娟”写的是哪个节日？|中秋节|重阳节|端午节|春节|出自苏轼的《水调歌头》，写中秋的月亮。
          “每逢佳节倍思亲”里的“佳节”是哪个节日？|重阳节|中秋节|春节|端午节|出自王维《九月九日忆山东兄弟》，九月九日是重阳节。`), complete('作者是谁？', `
          《红楼梦》（前八十回）|曹雪芹|《红楼梦》前八十回的作者是曹雪芹。
          《水浒传》|施耐庵|《水浒传》的作者一般认为是施耐庵。
          《聊斋志异》|蒲松龄|《聊斋志异》是清代蒲松龄写的。
          《本草纲目》|李时珍|《本草纲目》是明代李时珍写的医药书。
          《资治通鉴》|司马光|《资治通鉴》由北宋司马光主持编写。
          《离骚》|屈原|《离骚》的作者是屈原。
          《朝花夕拾》|鲁迅|《朝花夕拾》的作者是鲁迅。
          《骆驼祥子》|老舍|《骆驼祥子》的作者是老舍。
          《繁星》《春水》|冰心|《繁星》《春水》的作者是冰心。
          《匆匆》|朱自清|《匆匆》的作者是朱自清。
          《卖火柴的小女孩》|安徒生|作者是丹麦作家安徒生。
          《鲁滨逊漂流记》|笛福|作者是英国作家笛福。
          《汤姆·索亚历险记》|马克·吐温|作者是美国作家马克·吐温。
          《孙子兵法》|孙武|《孙子兵法》的作者是春秋时的孙武。`), complete('这是哪个传统节日？', `
          贴春联、吃团圆饭、放鞭炮|春节|春节在农历正月初一。
          赏花灯、猜灯谜、吃元宵|元宵节|元宵节在农历正月十五。
          扫墓祭祖、踏青|清明节|清明节在公历四月初。
          赛龙舟、挂艾草、吃粽子|端午节|端午节在农历五月初五。
          牛郎织女鹊桥相会|七夕节|七夕节在农历七月初七。
          赏月、吃月饼|中秋节|中秋节在农历八月十五。
          登高、插茱萸、赏菊|重阳节|重阳节在农历九月初九。
          喝腊八粥|腊八节|腊八节在农历十二月初八。`)),
      ),
    },
    {
      name: '古诗擂台', icon: '诗', skill: '读熟 9 首古诗，体会诗里的志向和品格', home: '选一句最喜欢的诗，写成书签',
      make: poems(`
        宿建德江|孟浩然|移舟泊烟渚/日暮客愁新/野旷天低树/江清月近人
        马诗|李贺|大漠沙如雪/燕山月似钩/何当金络脑/快走踏清秋
        六月二十七日望湖楼醉书|苏轼|黑云翻墨未遮山/白雨跳珠乱入船/卷地风来忽吹散/望湖楼下水如天
        书湖阴先生壁|王安石|茅檐长扫净无苔/花木成畦手自栽/一水护田将绿绕/两山排闼送青来
        寒食|韩翃|春城无处不飞花/寒食东风御柳斜/日暮汉宫传蜡烛/轻烟散入五侯家
        石灰吟|于谦|千锤万凿出深山/烈火焚烧若等闲/粉骨碎身浑不怕/要留清白在人间
        竹石|郑燮|咬定青山不放松/立根原在破岩中/千磨万击还坚劲/任尔东西南北风
        泊船瓜洲|王安石|京口瓜洲一水间/钟山只隔数重山/春风又绿江南岸/明月何时照我还
        浪淘沙|刘禹锡|九曲黄河万里沙/浪淘风簸自天涯/如今直上银河去/同到牵牛织女家`),
    },
  ],
  english: [
    {
      name: '提高单词', icon: 'dream', skill: '地点、情绪、职业、过去的事等 80 个单词', home: '睡前用英语说说今天的心情',
      make: vocabulary(...WORDS.p6),
    },
    {
      name: '语法闯关', icon: '-ed', skill: '将来时、比较级、一般过去时和短文理解', home: '每天用英语说一件昨天做过的事',
      make: byLevel(
        mix(bank(`
          选一个词填空//I'm going to ___ my grandma tomorrow.|visit|visited|visiting|visits|be going to 后面用动词原形。
          选一个词填空//What ___ you going to do tonight?|are|is|do|will|主语是 you，用 are。
          选一个词填空//She ___ going to see a film.|is|are|am|does|主语是 she，用 is。
          选一个词填空//I go to school ___ foot.|on|by|in|at|步行是 on foot。
          选一个词填空//He goes to work ___ subway.|by|on|in|at|乘交通工具用 by。
          选一个词填空//We ___ slow down at a yellow light.|must|are|is|does|must 表示“必须”。
          选一个词填空//Don't ___ sad. Cheer up!|be|is|are|am|Don't 后面用动词原形 be。
          选一个词填空//My brother ___ near the park.|lives|live|living|is live|主语是第三人称单数，动词加 s。`), future),
        mix(bank(`
          选一个词填空//I am ___ than you.|taller|tall|tallest|more tall|than 前面用比较级。
          选一个词填空//An elephant is ___ than a horse.|heavier|heavy|heavyer|heaviest|heavy 把 y 变 i，再加 er。
          选一个词填空//My bag is ___ than yours.|bigger|big|biger|biggest|big 要双写 g，再加 er。
          选一个词填空//Which is ___, the sun or the moon?|bigger|big|biggest|the big|两个相比，用比较级。
          选一个词填空//She runs ___ than me.|faster|fast|fastest|more fast|than 前面用比较级。
          选一个词填空//___ tall are you?|How|What|Which|Who|问身高用 How tall。
          选一个词填空//How ___ are you? — I'm 48 kilograms.|heavy|tall|old|long|回答是体重，用 How heavy。
          选一个词填空//Your feet are ___ than mine.|longer|long|longest|more long|than 前面用比较级。`), comparative),
        mix(bank(`
          选一个词填空//I ___ my room yesterday.|cleaned|clean|cleans|cleaning|yesterday 是昨天，用过去式。
          选一个词填空//She ___ to Beijing last week.|went|go|goes|goed|go 的过去式是 went。
          选一个词填空//We ___ some photos last Sunday.|took|take|taked|takes|take 的过去式是 took。
          选一个词填空//___ you go to the park yesterday?|Did|Do|Does|Are|问过去的事，用 Did。
          选一个词填空//Did you ___ a book last night?|read|reads|reading|to read|Did 后面用动词原形。
          选一个词填空//It ___ cold yesterday.|was|is|are|were|is 的过去式是 was。
          选一个词填空//They ___ at home last night.|were|was|are|is|主语是 they，过去式用 were。
          选一个词填空//He ___ fish for dinner last night.|ate|eat|eats|eated|eat 的过去式是 ate。
          选一个词填空//There ___ no library in my old school.|was|were|is|are|说的是以前的一座图书馆，用 was。`), past),
        mix(bank(`
          读一读，再回答：他怎么去的？//Tom went to the zoo by bus last Sunday.|By bus.|By bike.|On foot.|By train.|went … by bus，是坐公共汽车去的。
          读一读，再回答：谁最高？//Amy is taller than Lily. Lily is taller than Sue.|Amy|Lily|Sue|不知道|Amy 比 Lily 高，Lily 比 Sue 高，最高的是 Amy。
          读一读，再回答：她为什么没上学？//Lucy was ill yesterday, so she stayed at home.|She was ill.|She was angry.|It was Sunday.|She was happy.|ill 是“生病的”，so 后面是结果。
          读一读，再回答：他明天要做什么？//Jack is going to buy a comic book tomorrow.|Buy a book.|Read a map.|Go home.|See a film.|be going to 表示打算做的事。
          读一读，再回答：妈妈做什么工作？//My mother helps sick people. She works in a hospital.|She's a doctor.|She's a pilot.|She's a cook.|She's a reporter.|在医院里帮助病人，是医生。
          读一读，再回答：邮局在哪里？//Go straight and turn left. The post office is next to the cinema.|Next to the cinema.|Behind the school.|In the park.|Near the zoo.|next to 是“在旁边”。
          读一读，再回答：现在是几点？//It's 8:00. The film starts in thirty minutes.|8:00|8:30|7:30|9:00|电影 30 分钟后开始，现在是 8:00。
          读一读，再回答：他们昨天吃了什么？//We went to a farm yesterday. We picked apples and ate fish.|Fish.|Apples and eggs.|Noodles.|Chicken.|ate 是 eat 的过去式，吃的是 fish。`), bank(`
          读一读，再回答：他什么时候去？//Ben is going to the cinema this evening.|This evening.|Tomorrow.|Last night.|This morning.|this evening 是“今天傍晚”。
          读一读，再回答：谁跑得最快？//Jim runs faster than Sam. Sam runs faster than Leo.|Jim|Sam|Leo|不知道|Jim 比 Sam 快，Sam 比 Leo 快。
          读一读，再回答：她怎么去上班？//My aunt lives near her office, so she goes to work on foot.|On foot.|By car.|By bus.|By subway.|on foot 是“步行”。
          读一读，再回答：他的爱好是什么？//Peter has many stamps. He collects them from all over the world.|Collecting stamps.|Reading books.|Flying kites.|Playing chess.|collect stamps 是“集邮”。
          读一读，再回答：他现在感觉怎样？//John lost his new pen. He can't find it anywhere.|He is sad.|He is happy.|He is hungry.|He is proud.|丢了新钢笔，心里难过。
          读一读，再回答：他们周末去了哪里？//We went to the beach last weekend. The sea was so blue!|The beach.|The park.|The zoo.|The museum.|beach 是“海滩”。
          读一读，再回答：要往哪边转？//The bank is over there. Turn right at the school.|Right.|Left.|Go back.|Go straight.|turn right 是“右转”。
          读一读，再回答：盒子里有几支笔？//There were ten pens in the box. I gave three to Amy.|Seven.|Ten.|Three.|Thirteen.|10 减 3 等于 7。
          读一读，再回答：谁在帮忙？//The old man can't cross the road. A policeman is helping him.|A policeman.|The old man.|A teacher.|A driver.|policeman 是“警察”。
          读一读，再回答：为什么带伞？//Look at the black clouds! Take your umbrella.|It's going to rain.|It's sunny.|It's too late.|It's very hot.|black clouds 是“乌云”，快下雨了。
          读一读，再回答：他以前怎么样？//I was short two years ago. Now I am the tallest in my class.|Short.|Tall.|Strong.|Thin.|two years ago 是“两年前”，那时个子矮。
          读一读，再回答：她想当什么？//Lucy loves planes. She wants to fly one when she grows up.|A pilot.|A doctor.|A cook.|A singer.|开飞机的是 pilot，飞行员。
          读一读，再回答：这是什么地方？//"Two tickets for the seven o'clock film, please."|A cinema.|A hospital.|A library.|A bookstore.|买电影票，是在电影院。
          读一读，再回答：他们要做什么？//It's hot today. Let's go swimming after school!|Go swimming.|Go shopping.|Go home.|Go skating.|go swimming 是“去游泳”。
          读一读，再回答：哪本书更便宜？//The red book is 20 yuan. The blue book is 15 yuan.|The blue book.|The red book.|They are the same.|不知道|15 元比 20 元便宜。
          读一读，再回答：他昨晚做了什么？//Mike didn't watch TV last night. He did his homework.|Did his homework.|Watched TV.|Went to bed early.|Read a comic book.|didn't watch TV 是“没看电视”。
          读一读，再回答：火车几点开？//It's 9:10 now. The train leaves in twenty minutes.|9:30|9:10|9:20|8:50|9:10 再过 20 分钟是 9:30。
          读一读，再回答：谁的包更重？//Amy's bag is 3 kilograms. Sue's bag is 4 kilograms.|Sue's.|Amy's.|They are the same.|不知道|4 千克比 3 千克重。
          读一读，再回答：医生让他做什么？//"You have a cold," says the doctor. "Drink more water and stay in bed."|Rest.|Run.|Go to school.|Eat ice cream.|stay in bed 是“卧床休息”。
          读一读，再回答：今天星期几？//Yesterday was Tuesday. We had a music class.|Wednesday.|Tuesday.|Monday.|Thursday.|昨天是星期二，今天是星期三。
          读一读，再回答：他生气的原因是什么？//Dad is angry because my room is not clean.|The room is dirty.|He is ill.|It's too late.|He is hungry.|not clean 是“不干净”，就是 dirty。
          读一读，再回答：图书馆是什么时候建的？//There was no library here before. They built one in 2020.|In 2020.|In 2002.|In 2012.|Last week.|built 是 build 的过去式，“建造”。
          读一读，再回答：她喜欢哪个季节？//I love to make snowmen, so I like this season best.|Winter.|Summer.|Spring.|Autumn.|堆雪人是在冬天。`)),
      ),
    },
  ],
}
