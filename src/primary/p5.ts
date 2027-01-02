import { pick, randInt as r } from '../lib/random'
import { answers, bank, byLevel, choose, fill, mix, poems, series, sum, tidy, vocabulary } from './quiz'
import { WORDS } from './words'
import { continuous, present, thereBe, timeWord } from './grammar'
import { explaining, illness, links, retell } from './words-zh'
import type { GradeGames } from './index'

export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
/** 约成最简分数，整数就只写整数 */
export const fraction = (a: number, b: number) => { const g = gcd(a, b); return b / g === 1 ? String(a / g) : `${a / g}/${b / g}` }

/** 不同分母的分数加法 */
const addFractions = () => {
  const [b, d] = pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [4, 6], [6, 8], [3, 7]])
  const a = r(1, b - 1), c = r(1, d - 1), m = (b * d) / gcd(b, d)
  const x = (a * m) / b, y = (c * m) / d, top = x + y
  const right = fraction(top, m)
  return choose('算一算，结果用最简分数', right, [fraction(a + c, b + d), fraction(top + 1, m), fraction(top + 2, m), fraction(top + 3, m)],
    `先通分：${x}/${m} + ${y}/${m} = ${top}/${m}${right === `${top}/${m}` ? '' : `，化简是 ${right}`}。`, { show: `${a}/${b} + ${c}/${d} = ?` })
}

export const P5: GradeGames = {
  math: [
    {
      name: '小数和方程', icon: 'x=?', skill: '小数乘除法，会解简单的方程', home: '用“x”编一道生活里的题，互相考一考',
      make: byLevel(
        () => { const a = r(11, 99) / 10, b = Math.random() < 0.5 ? r(2, 9) : r(2, 9) / 10; return sum(`${a} × ${b}`, a * b, '先按整数乘，再点小数点', true) },
        () => { const q = r(11, 99) / 10, b = Math.random() < 0.5 ? r(2, 9) : r(2, 9) / 10; return sum(`${tidy(q * b)} ÷ ${b}`, q, `验算：${q} 乘 ${b} 是 ${tidy(q * b)}`, true) },
        () => { const x = r(3, 30), a = r(2, 9), c = r(5, 40); return pick([
          () => fill('解方程，x 等于几？', x, `两边同时减 ${c}，x = ${x}。`, { show: `x + ${c} = ${x + c}` }),
          () => fill('解方程，x 等于几？', x, `两边同时除以 ${a}，x = ${x}。`, { show: `${a}x = ${a * x}` }),
          () => fill('解方程，x 等于几？', x + c, `两边同时加 ${c}，x = ${x + c}。`, { show: `x − ${c} = ${x}` }),
        ])() },
        () => { const x = r(3, 20), a = r(2, 9), c = r(5, 30); return Math.random() < 0.5 ? fill('解方程，x 等于几？', x, `先减 ${c}，${a}x = ${a * x}；再除以 ${a}，x = ${x}。`, { show: `${a}x + ${c} = ${a * x + c}` }) : fill('解方程，x 等于几？', x, `先除以 ${a}，x + ${c} = ${x + c}；再减 ${c}，x = ${x}。`, { show: `${a}(x + ${c}) = ${a * (x + c)}` }) },
      ),
    },
    {
      name: '因数和面积', icon: '底×高', skill: '最大公因数、多边形面积、异分母分数加法、长方体体积', home: '量一量纸盒的长宽高，算出它的体积',
      make: byLevel(
        () => { const g = r(2, 8), [p, q] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [1, 2], [1, 3], [4, 5]]); const a = g * p, b = g * q; return Math.random() < 0.5 ? fill(`${a} 和 ${b} 的最大公因数是几？`, g, `${a} = ${g} × ${p}，${b} = ${g} × ${q}，最大公因数是 ${g}。`) : fill(`${a} 和 ${b} 的最小公倍数是几？`, g * p * q, `${a} × ${q} = ${b} × ${p} = ${g * p * q}。`) },
        () => { const a = r(3, 15), h = r(2, 10) * 2, b = a + r(1, 8); return pick([
          () => fill(`平行四边形的底是 ${a} 厘米，高是 ${h} 厘米，面积是多少平方厘米？`, a * h, `面积 = 底 × 高，${a} × ${h} = ${a * h}。`),
          () => fill(`三角形的底是 ${a} 厘米，高是 ${h} 厘米，面积是多少平方厘米？`, (a * h) / 2, `面积 = 底 × 高 ÷ 2，${a} × ${h} ÷ 2 = ${(a * h) / 2}。`),
          () => fill(`梯形的上底是 ${a} 厘米，下底是 ${b} 厘米，高是 ${h} 厘米，面积是多少平方厘米？`, ((a + b) * h) / 2, `面积 =（上底 + 下底）× 高 ÷ 2，${a + b} × ${h} ÷ 2 = ${((a + b) * h) / 2}。`),
        ])() },
        addFractions,
        () => { const a = r(3, 12), b = r(2, 9), c = r(2, 9); return pick([
          () => fill(`长方体长 ${a} 厘米，宽 ${b} 厘米，高 ${c} 厘米，体积是多少立方厘米？`, a * b * c, `体积 = 长 × 宽 × 高，${a} × ${b} × ${c} = ${a * b * c}。`),
          () => fill(`正方体的棱长是 ${b} 厘米，表面积是多少平方厘米？`, 6 * b * b, `一个面是 ${b * b} 平方厘米，6 个面是 ${6 * b * b} 平方厘米。`),
          () => fill(`长方体长 ${a} 厘米，宽 ${b} 厘米，高 ${c} 厘米，表面积是多少平方厘米？`, 2 * (a * b + a * c + b * c), `（${a * b} + ${a * c} + ${b * c}）× 2 = ${2 * (a * b + a * c + b * c)}。`),
        ])() },
      ),
    },
  ],
  logic: [
    {
      name: '植树问题', icon: '树树', skill: '分清“段数”和“棵数”的关系', home: '走路时数路灯，算一算一共走了多远',
      make: byLevel(
        () => { const d = r(2, 10), k = r(5, 20); return fill(`一条路长 ${d * k} 米，每隔 ${d} 米种一棵树，两端都种。要种几棵？`, k + 1, `${d * k} ÷ ${d} = ${k} 段，两端都种，棵数比段数多 1，是 ${k + 1} 棵。`) },
        () => { const d = r(2, 10), k = r(5, 20); return fill(`两座楼相距 ${d * k} 米，中间每隔 ${d} 米种一棵树，两端不种。要种几棵？`, k - 1, `${d * k} ÷ ${d} = ${k} 段，两端不种，棵数比段数少 1，是 ${k - 1} 棵。`) },
        () => { const d = r(2, 10), k = r(6, 30); return fill(`圆形池塘一周长 ${d * k} 米，每隔 ${d} 米种一棵树。要种几棵？`, k, `围成一圈时，棵数和段数相等，${d * k} ÷ ${d} = ${k} 棵。`) },
        () => { const t = r(2, 9), n = r(4, 12), from = r(3, 6); return Math.random() < 0.5 ? fill(`把一根木头锯成 ${n} 段，每锯一次要 ${t} 分，一共要几分？`, (n - 1) * t, `锯成 ${n} 段要锯 ${n - 1} 次，${n - 1} × ${t} = ${(n - 1) * t}。`) : fill(`小明从 1 楼走到 ${from} 楼用了 ${(from - 1) * t * 4} 秒。照这样，从 1 楼走到 ${from + 3} 楼要几秒？`, (from + 2) * t * 4, `走到 ${from} 楼是 ${from - 1} 层，每层 ${t * 4} 秒；走到 ${from + 3} 楼是 ${from + 2} 层。`) },
      ),
    },
    {
      name: '可能和次品', icon: '1/6', skill: '可能性、找次品、奇数偶数、图形数列', home: '掷骰子玩：猜单双，记下 20 次的结果',
      make: byLevel(
        () => { const a = r(1, 5), b = r(1, 5), c = r(1, 5); const total = a + b + c; const [name, n] = pick([['红球', a], ['黄球', b], ['蓝球', c]] as [string, number][]); return choose(`袋子里有 ${a} 个红球、${b} 个黄球、${c} 个蓝球。任意摸一个，摸到${name}的可能性是多少？`, fraction(n, total), [fraction(n, total + 1), fraction(n + 1, total), fraction(1, total + 2), fraction(n + 2, total + 3)], `一共 ${total} 个球，${name}有 ${n} 个，可能性是 ${n}/${total}${fraction(n, total) === `${n}/${total}` ? '' : ` = ${fraction(n, total)}`}。`) },
        () => { const n = r(3, 27); const k = n <= 3 ? 1 : n <= 9 ? 2 : 3; return choose(`${n} 个零件里有 1 个次品，次品轻一些。用天平称，至少称几次能保证找出来？`, `${k} 次`, ['1 次', '2 次', '3 次', '4 次', '5 次'], `每次尽量平均分成 3 份。称 1 次最多分辨 3 个，2 次 9 个，3 次 27 个，所以要 ${k} 次。`) },
        () => { const odd = (n: number) => (n % 2 ? '奇数' : '偶数'); const a = r(101, 999), b = r(101, 999); const op = pick(['+', '×']); const v = op === '+' ? a + b : a * b; return choose('不用算出得数，结果是奇数还是偶数？', odd(v), ['奇数', '偶数', '没办法判断'], `${a} 是${odd(a)}，${b} 是${odd(b)}，${op === '+' ? '一奇一偶相加得奇数，同奇同偶相加得偶数' : '两个奇数相乘得奇数，只要有一个偶数就得偶数'}，所以是${odd(v)}。`, { show: `${a} ${op} ${b}` }) },
        () => pick([
          () => { const s = r(1, 6); return series(Array.from({ length: 5 }, (_, i) => (s + i) ** 2), `每个数都是一个数乘它自己：${s} × ${s}、${s + 1} × ${s + 1}……`, r(2, 4)) },
          () => { const a = r(1, 4), b = r(a, 6); const list = [a, b]; for (let i = 0; i < 4; i++) list.push(list[i] + list[i + 1]); return series(list, '从第三个数起，每个数都是前两个数的和。', r(3, 5)) },
          () => { const s = r(1, 5); return series(Array.from({ length: 5 }, (_, i) => ((s + i) * (s + i + 1)) / 2), `相邻两个数的差依次是 ${[2, 3, 4, 5].map((k) => s + k - 1).join('、')}。`, r(2, 4)) },
        ])(),
      ),
    },
  ],
  chinese: [
    {
      name: '句子医院', icon: '改', skill: '改病句、转换句子、认识说明方法', home: '读一读自己写的作文，找出一句可以改得更好的',
      make: byLevel(
        mix(bank(`
          这句话哪里有毛病？//我断定他可能生病了。|前后矛盾|搭配不当|成分残缺|顺序颠倒|“断定”是肯定，“可能”是不肯定，前后矛盾。
          这句话哪里有毛病？//通过这次活动，使我明白了道理。|成分残缺|前后矛盾|重复啰唆|顺序颠倒|少了主语，去掉“通过”或“使”。
          这句话哪里有毛病？//他穿着一件蓝上衣和一顶帽子。|搭配不当|前后矛盾|成分残缺|重复啰唆|帽子要用“戴”，不能用“穿”。
          这句话哪里有毛病？//我们要认真克服缺点，发扬优点，改正缺点。|重复啰唆|前后矛盾|成分残缺|顺序颠倒|“克服缺点”和“改正缺点”意思重复。
          这句话哪里有毛病？//我们认真地讨论并听取了校长的报告。|顺序颠倒|前后矛盾|成分残缺|重复啰唆|要先听取，再讨论。
          这句话哪里有毛病？//教室里的灯全都亮着，只有一盏没亮。|前后矛盾|搭配不当|成分残缺|顺序颠倒|“全都亮”和“一盏没亮”矛盾。
          这句话哪里有毛病？//他的学习成绩有了很大的改进和增加。|搭配不当|前后矛盾|成分残缺|顺序颠倒|成绩应该说“提高”。
          这句话哪里有毛病？//看了这部电影，很受感动。|成分残缺|前后矛盾|重复啰唆|搭配不当|没有说是谁受感动，少了主语。`), illness(`
          我估计他肯定会来。|前后矛盾|“估计”是不确定，“肯定”是确定，前后矛盾。
          全班同学都到齐了，只有小明没来。|前后矛盾|“都到齐”和“小明没来”矛盾。
          夜晚，伸手不见五指，月光照亮了大地。|前后矛盾|“伸手不见五指”和“月光照亮”矛盾。
          他是多少个死难者中幸免的一个。|前后矛盾|既然幸免，就不是死难者。
          天空万里无云，飘着几朵白云。|前后矛盾|“万里无云”就没有白云。
          经过努力，他的成绩提高了很多缺点。|搭配不当|“提高”不能和“缺点”搭配。
          我们要养成爱清洁的好品质和习惯。|搭配不当|“养成”可以配“习惯”，不能配“品质”。
          秋天的香山是美丽的季节。|搭配不当|香山是地方，不是季节。
          他戴着红领巾和白衬衫。|搭配不当|衬衫要用“穿”。
          妈妈做的饭菜真好听。|搭配不当|饭菜应该说“好吃”。
          同学们的眼睛都集中到黑板上。|搭配不当|应该是“目光”集中到黑板上。
          听了老师的话，受到了很大的教育。|成分残缺|没有说是谁受到了教育。
          为了班级的荣誉，每天坚持训练。|成分残缺|没有说是谁在训练。
          我们要学习雷锋的。|成分残缺|少了“精神”，话没说完整。
          在老师的帮助下，使我进步很快。|成分残缺|去掉“使”，主语“我”才出来。
          他的作文写得很好，受到了老师。|成分残缺|少了“的表扬”，话没说完整。
          国庆节那天，街上到处都挂满了许多国旗。|重复啰唆|“挂满了”和“许多”意思重复。
          他忍不住不由得笑了起来。|重复啰唆|“忍不住”和“不由得”意思重复。
          这本书的内容和插图很丰富多彩极了。|重复啰唆|“很”和“极了”重复，留一个。
          我第一次首先发言。|重复啰唆|“第一次”和“首先”说得啰唆。
          我们把教室打扫并整理好桌椅，然后走进了教室。|顺序颠倒|要先走进教室，再打扫整理。
          同学们改正并发现了作业中的错误。|顺序颠倒|要先发现错误，再改正。
          他穿好鞋子和袜子，就出门了。|顺序颠倒|要先穿袜子，再穿鞋子。
          医生治好并检查了他的病。|顺序颠倒|要先检查，再治好。`)),
        mix(bank(`
          哪一句和原句意思相同？//这么美的景色，怎能不让人喜爱呢？|这么美的景色，让人喜爱。|这么美的景色，不让人喜爱。|这么美的景色，谁也不喜爱。|景色美不美，没有人知道。|反问句“怎能不”，意思是“能”。
          哪一句和原句意思相同？//难道我们能浪费粮食吗？|我们不能浪费粮食。|我们能浪费粮食。|我们没有粮食。|我们应该浪费粮食。|反问句“难道能”，意思是“不能”。
          哪一句和原句意思相同？//他不得不离开这里。|他只好离开这里。|他不想离开这里，所以没走。|他不能离开这里。|他不会离开这里。|“不得不”是双重否定，表示只能这样。
          哪一句和原句意思相同？//没有一个同学不喜欢他。|同学们都喜欢他。|同学们都不喜欢他。|只有一个同学喜欢他。|有一个同学不喜欢他。|两个否定合起来，表示肯定。
          改成转述的话//妈妈说：“我今天要加班。”|妈妈说，她今天要加班。|妈妈说，我今天要加班。|妈妈说，你今天要加班。|我说，妈妈今天要加班。|转述时，引号里的“我”改成“她”。
          改成转述的话//小明对我说：“我把书还给你。”|小明对我说，他把书还给我。|小明对我说，我把书还给你。|小明对我说，他把书还给你。|小明对我说，我把书还给他。|“我”改成“他”，“你”改成“我”。
          哪一句是缩句，只留主干？//美丽的蝴蝶在花丛中快乐地飞舞。|蝴蝶飞舞。|美丽的蝴蝶飞舞。|蝴蝶在花丛中。|花丛中飞舞。|去掉修饰的词，剩下“蝴蝶飞舞”。
          哪一句是缩句，只留主干？//勤劳的农民在田里收割金黄的稻子。|农民收割稻子。|勤劳的农民收割。|农民在田里。|田里有稻子。|去掉修饰的词，剩下“农民收割稻子”。`), retell, bank(`
          哪一句和原句意思相同？//难道你不知道要排队吗？|你应该知道要排队。|你不知道要排队。|你不应该排队。|没有人知道要排队。|“难道不知道”，意思是应该知道。
          哪一句和原句意思相同？//我们怎么能忘记老师的教导呢？|我们不能忘记老师的教导。|我们能忘记老师的教导。|我们忘记了老师的教导。|老师没有教导我们。|反问句“怎么能”，意思是“不能”。
          哪一句和原句意思相同？//这幅画不是很美吗？|这幅画很美。|这幅画不美。|这幅画不太美。|这不是一幅画。|反问句“不是很美吗”，意思是“很美”。
          哪一句和原句意思相同？//我非去看爷爷不可。|我一定要去看爷爷。|我不可以去看爷爷。|我不想去看爷爷。|我不用去看爷爷。|“非……不可”表示一定要。
          哪一句和原句意思相同？//谁不想有一个幸福的家？|人人都想有一个幸福的家。|没有人想要幸福的家。|有人不想要幸福的家。|谁也没有幸福的家。|“谁不想”，意思是人人都想。
          哪一句是缩句，只留主干？//可爱的小熊猫津津有味地吃着鲜嫩的竹子。|小熊猫吃着竹子。|可爱的小熊猫吃着。|小熊猫津津有味。|鲜嫩的竹子。|去掉修饰的词，剩下“小熊猫吃着竹子”。
          哪一句是缩句，只留主干？//火红的太阳从东方慢慢地升起。|太阳升起。|火红的太阳。|从东方升起。|太阳火红。|去掉修饰的词，剩下“太阳升起”。
          哪一句是缩句，只留主干？//全校师生在操场上庄严地升国旗。|师生升国旗。|全校师生在操场上。|操场上升国旗。|师生庄严。|去掉修饰的词，剩下“师生升国旗”。
          哪一句是缩句，只留主干？//聪明的小明解开了这道复杂的难题。|小明解开了难题。|聪明的小明解开了。|小明很聪明。|这道题很复杂。|去掉修饰的词，剩下“小明解开了难题”。
          哪一句是缩句，只留主干？//一群活泼的孩子在草地上放风筝。|孩子放风筝。|一群孩子在草地上。|草地上放风筝。|孩子活泼。|去掉修饰的词，剩下“孩子放风筝”。`)),
        mix(bank(`
          用了什么说明方法？//鲸的体重最大可达 160 吨以上。|列数字|打比方|作比较|举例子|用具体数字说明，是列数字。
          用了什么说明方法？//松鼠的尾巴像一把撑开的小伞。|打比方|列数字|作比较|举例子|把尾巴比作小伞，是打比方。
          用了什么说明方法？//大象重，鲸比大象还要重得多。|作比较|列数字|打比方|分类别|和大象比，是作比较。
          用了什么说明方法？//许多动物会冬眠，例如刺猬和蛇。|举例子|列数字|作比较|打比方|“例如”后面举出例子。
          用了什么说明方法？//鲸分为两大类，一类有须，一类有齿。|分类别|列数字|作比较|打比方|一类一类地说，是分类别。
          用了什么说明方法？//这座桥长 50 米，宽 9 米。|列数字|打比方|举例子|分类别|用具体数字说明，是列数字。
          用了什么说明方法？//火星比地球小，直径只有地球的一半左右。|作比较|打比方|举例子|分类别|和地球比，是作比较。
          用了什么说明方法？//石拱桥的桥洞像天上的彩虹。|打比方|列数字|作比较|分类别|把桥洞比作彩虹，是打比方。`), explaining(`
          故宫有房屋九千多间。|列数字
          长江全长约 6300 千米。|列数字
          蜂鸟的体重只有 2 克左右。|列数字
          这棵古树已经活了 800 多年。|列数字
          猎豹每小时能跑 110 千米。|列数字
          长城像一条长龙，在群山中盘旋。|打比方
          仙人掌的刺像一根根细针。|打比方
          地球像一个巨大的磁铁。|打比方
          叶绿素就像一座座小工厂。|打比方
          肺就像身体里的两个大气球。|打比方
          亚洲比欧洲大得多。|作比较
          和汽车相比，飞机的速度快多了。|作比较
          鸵鸟蛋比鸡蛋大二十多倍。|作比较|和鸡蛋比大小，主要是作比较。
          月球比地球小得多。|作比较
          有些动物会变色，比如变色龙和章鱼。|举例子
          植物也会“运动”，例如向日葵会跟着太阳转。|举例子
          许多鸟不会飞，如鸵鸟和企鹅。|举例子
          水能变成不同的样子，比如冰和水蒸气。|举例子
          云按高度可以分为高云、中云和低云。|分类别
          树木分为常绿树和落叶树两类。|分类别
          书可以分成纸质书和电子书两种。|分类别
          昆虫的嘴有几类：一类会咬，一类会吸，一类会舔。|分类别`)),
        mix(bank(`
          选一组关联词//（　）困难再大，我们（　）要坚持。|即使……也……|因为……所以……|不是……就是……|一边……一边……|先假设，后面的结果不变。
          选一组关联词//他（　）承认错误，（　）改正了错误。|不仅……还……|因为……所以……|虽然……但是……|宁可……也不……|后面比前面更进一步。
          选一组关联词//战士们（　）牺牲自己，（　）向敌人低头。|宁可……也不……|因为……所以……|一边……一边……|不但……而且……|两样比较，选择前一样。
          选一组关联词//（　）我们多练习，（　）能学会游泳。|只要……就……|虽然……但是……|宁可……也不……|一边……一边……|多练习这个条件就够了。
          选一组关联词//这本书（　）我的，（　）小红的。|不是……而是……|因为……所以……|即使……也……|只要……就……|否定前面，肯定后面。
          选一组关联词//（　）天气寒冷，（　）他们按时出发了。|尽管……但是……|因为……所以……|只有……才……|宁可……也不……|前后意思相反，用“尽管……但是……”。
          选一组关联词//（　）路途遥远，（　）我们坐飞机去。|因为……所以……|虽然……但是……|即使……也……|宁可……也不……|前面是原因，后面是结果。
          选一组关联词//（　）在家看电视，（　）去户外走走。|与其……不如……|因为……所以……|虽然……但是……|只有……才……|两样比较，选择后一样。`), links(`
          （　）明天下大雨，比赛（　）要举行。|让步
          （　）没有人看见，我们（　）不能乱扔垃圾。|让步
          （　）你说得再好听，我（　）不会相信。|让步
          他（　）饿着肚子，（　）吃别人施舍的东西。|取舍
          小红（　）自己吃亏，（　）让别人为难。|取舍
          我（　）走路回家，（　）坐超载的车。|取舍
          周末他（　）去图书馆，（　）去游泳，从不闲着。|选择
          这几天（　）刮风，（　）下雨。|选择
          他每天放学后（　）练琴，（　）画画。|选择
          打碎花瓶的（　）小猫，（　）我。|否定
          真正的朋友（　）只会说好话，（　）能指出你的错误。|否定
          失败（　）终点，（　）新的开始。|否定
          （　）坚持到底，（　）一定有收获。|充分
          （　）大家都出一份力，困难（　）能克服。|充分
          （　）按时吃药，病（　）会好起来。|充分
          （　）山路很难走，（　）没有一个人掉队。|转折
          （　）已经是深夜，（　）老师还在批改作业。|转折
          （　）大家齐心协力，（　）我们赢得了比赛。|因果
          （　）天气突然变冷，（　）很多人感冒了。|因果
          这篇文章（　）语言优美，（　）感情真挚。|递进
          他（　）没有生气，（　）笑着安慰我。|递进
          （　）亲自去试一试，（　）知道难不难。|条件`)),
      ),
    },
    {
      name: '古诗擂台', icon: '诗', skill: '读熟 9 首古诗，了解诗人的爱国之情和田园生活', home: '读完一首，说说诗人当时的心情',
      make: poems(`
        示儿|陆游|死去元知万事空/但悲不见九州同/王师北定中原日/家祭无忘告乃翁
        题临安邸|林升|山外青山楼外楼/西湖歌舞几时休/暖风熏得游人醉/直把杭州作汴州
        己亥杂诗|龚自珍|九州生气恃风雷/万马齐喑究可哀/我劝天公重抖擞/不拘一格降人才
        枫桥夜泊|张继|月落乌啼霜满天/江枫渔火对愁眠/姑苏城外寒山寺/夜半钟声到客船
        从军行|王昌龄|青海长云暗雪山/孤城遥望玉门关/黄沙百战穿金甲/不破楼兰终不还
        四时田园杂兴|范成大|昼出耘田夜绩麻/村庄儿女各当家/童孙未解供耕织/也傍桑阴学种瓜
        稚子弄冰|杨万里|稚子金盆脱晓冰/彩丝穿取当银钲/敲成玉磬穿林响/忽作玻璃碎地声
        秋夜将晓出篱门迎凉有感|陆游|三万里河东入海/五千仞岳上摩天/遗民泪尽胡尘里/南望王师又一年
        黄鹤楼送孟浩然之广陵|李白|故人西辞黄鹤楼/烟花三月下扬州/孤帆远影碧空尽/唯见长江天际流`),
    },
  ],
  english: [
    {
      name: '进阶单词', icon: 'June', skill: '性格、月份、家务、自然等 80 个单词', home: '在日历上用英语标出家人的生日月份',
      make: vocabulary(...WORDS.p5),
    },
    {
      name: '时态入门', icon: '-ing', skill: '一般现在时、现在进行时和日常问答', home: '做家务时说一句 I am …ing',
      make: byLevel(
        mix(bank(`
          选一个词填空//He often ___ football after school.|plays|play|playing|is play|often 表示经常，主语是 he，动词加 s。
          选一个词填空//I usually ___ up at seven.|get|gets|getting|am get|主语是 I，动词用原形。
          选一个词填空//She ___ her homework every day.|does|do|doing|is do|every day 表示每天，主语是 she，用 does。
          选一个词填空//My father ___ TV on Sundays.|watches|watch|watchs|watching|以 ch 结尾，加 es。
          选一个词填空//They ___ to school by bike.|go|goes|going|is going|主语是 they，动词用原形。
          选一个词填空//Tom ___ like carrots.|doesn't|don't|isn't|aren't|主语是 Tom，用 doesn't。
          选一个词填空//We ___ have classes on Sunday.|don't|doesn't|isn't|aren't|主语是 we，用 don't。
          选一个词填空//___ your sister clean her room?|Does|Do|Is|Are|主语是 your sister，用 Does。`), present),
        mix(bank(`
          选一个词填空//Look! The dog is ___.|running|run|runs|runing|正在做，用 be 加 ing；run 要双写 n。
          选一个词填空//Listen! She is ___ English songs.|singing|sing|sings|sang|Listen 说明正在发生，用 singing。
          选一个词填空//They ___ playing chess now.|are|is|am|do|主语是 they，用 are。
          选一个词填空//I am ___ a letter.|writing|write|writeing|writes|write 去掉 e 再加 ing。
          选一个词填空//What ___ you doing?|are|is|do|does|you 用 are。
          选一个词填空//He is ___ in the lake.|swimming|swim|swiming|swims|swim 要双写 m。
          选一个词填空//The birds are ___ in the sky.|flying|flies|fly|flys|fly 直接加 ing。
          选一个词填空//___ he reading a book?|Is|Are|Does|Do|问正在做什么，主语是 he，用 Is。`), continuous),
        mix(bank(`
          怎么回答？//What are you doing?|I am reading.|I read every day.|I can read.|Yes, I am.|问正在做什么，用 am 加 ing 回答。
          怎么回答？//When do you get up?|At six thirty.|In my room.|By bus.|With my mum.|when 问的是时间。
          怎么回答？//Which season do you like best?|Autumn.|Sunday.|At six.|In the park.|season 是“季节”。
          怎么回答？//Why do you like winter?|Because I can play in the snow.|At seven o'clock.|In December.|Yes, I do.|why 问原因，用 because 回答。
          怎么回答？//When is your birthday?|It's on June 1st.|It's sunny.|It's nine o'clock.|I'm eleven.|问生日，回答几月几日。
          怎么回答？//What's she like?|She's kind.|She likes tea.|She's a teacher.|She's here.|问她是什么样的人，用形容词回答。
          怎么回答？//What do you often do on weekends?|I often play football.|I am playing football.|It's Saturday.|Yes, I do.|问经常做什么，用一般现在时。
          怎么回答？//Whose dog is it?|It's mine.|It's me.|It's brown.|It's sleeping.|whose 问的是谁的。`), answers(`
          What is your father doing?|He is cooking.|doing|问正在做什么，用 is 加 ing 回答。
          Are they playing chess?|Yes, they are.|yes|用 Are 问，用 are 回答。
          When do you do morning exercises?|At seven o'clock.|when|When 问的是时间。
          When is Tree Planting Day?|In March.|when|When 问的是时间。
          When is the school trip?|It's in autumn.|when|When 问的是时间。
          Which season do you like best?|Winter.|when|season 是“季节”。
          Why do you like autumn?|Because it's cool.|why|Why 问原因，用 because 回答。
          Why are you so happy?|Because it's my birthday.|why|Why 问原因，用 because 回答。
          Who is your music teacher?|Mr Jones.|who|Who 问的是谁。
          Who is that young lady?|She's our new teacher.|who|Who 问的是谁。
          What's he like?|He's tall and funny.|like|问他是什么样的人。
          Is she strict?|Yes, but she's kind.|like|问她的性格。
          What would you like to eat?|A sandwich, please.|food|问想吃什么。
          What's your favourite food?|Beef noodles.|food|favourite food 是“最喜欢的食物”。
          What can you do for the party?|I can sing English songs.|ability|问能做什么，用 can 回答。
          Can you do any kung fu?|No, I can't.|can|用 Can 问，用 can't 回答“不会”。
          Is there a river in the forest?|No, there isn't.|there|用 Is there 问，用 there isn't 回答“没有”。
          Are there any tall buildings?|Yes, there are.|there|用 Are there 问，用 there are 回答。
          Where is the ball?|It's in front of the dog.|where|Where 问的是地方。
          Where are the rabbits?|They're behind the tree.|where|Where 问的是地方。
          Whose picture is it?|It's Zhang Peng's.|whose|Whose 问的是谁的。
          How often do you play sports?|Every day.|when|How often 问的是多久一次。`)),
        mix(bank(`
          选一个词填空//My birthday is ___ April 4th.|on|in|at|to|具体哪一天，用 on。
          选一个词填空//Tree Planting Day is ___ March.|in|on|at|to|月份前面用 in。
          选一个词填空//There ___ any lakes in the village.|aren't|isn't|don't|doesn't|lakes 是复数，用 aren't。
          选一个词填空//I like spring ___ it's warm.|because|but|so|or|后面说的是原因。
          选一个词填空//The photo is ___ the wall.|on|in|at|to|挂在墙上，用 on。
          选一个词填空//There is a clock ___ the computer.（在电脑旁边）|beside|behind|under|above|beside 是“在旁边”。
          选一个词填空//She is good ___ singing.|at|in|on|for|be good at 是“擅长”。
          选一个词填空//The yellow picture is ___.（是我们的）|ours|our|us|we|后面没有名词，用 ours。`), timeWord, thereBe),
      ),
    },
  ],
}
