import { pick, randInt as r, shuffle } from '../lib/random'
import { bank, byLevel, choose, fill, mix, sentences, series, sum, vocabulary } from './quiz'
import { meaning, missingChar } from './idioms'
import { WORDS } from './words'
import { arrange, doDoes, plural, question, thereBe } from './grammar'
import { baBei, links, rhetoric } from './words-zh'
import type { GradeGames } from './index'

const time = () => pick([
  () => { const h = r(2, 6), m = r(1, 50); return fill(`${h} 小时 ${m} 分是多少分？`, h * 60 + m, `1 小时是 60 分，${h} 小时是 ${h * 60} 分，再加 ${m} 分。`) },
  () => { const d = r(2, 7); return fill(`${d} 天是多少小时？`, d * 24, `1 天是 24 小时，${d} × 24 = ${d * 24}。`) },
  () => { const [m, n] = pick([[1, 31], [3, 31], [4, 30], [5, 31], [6, 30], [7, 31], [8, 31], [9, 30], [10, 31], [11, 30], [12, 31]]); return fill(`${m} 月有多少天？`, n, `${m} 月是${n === 31 ? '大' : '小'}月，有 ${n} 天。`) },
  () => { const h = r(13, 22); return fill(`下午或晚上 ${h - 12} 时，用 24 时计时法是几时？`, h, `下午和晚上的时间要加 12：${h - 12} + 12 = ${h}。`) },
])()

export const P3: GradeGames = {
  math: [
    {
      name: '乘除计算', icon: '24×3', skill: '多位数乘除一位数、两位数乘两位数', home: '超市里估一估：3 盒牛奶大约多少钱',
      make: byLevel(
        () => { const a = r(12, 49), b = r(2, 6); return sum(`${a} × ${b}`, a * b) },
        () => { const a = r(102, 399), b = r(3, 8); return sum(`${a} × ${b}`, a * b) },
        () => { const b = r(2, 9), q = r(12, 120); return sum(`${b * q} ÷ ${b}`, q, `验算：${q} 乘 ${b} 是 ${b * q}`) },
        () => { const a = r(12, 49), b = r(11, 39); return sum(`${a} × ${b}`, a * b, `${a} 乘 ${b % 10} 是 ${a * (b % 10)}，${a} 乘 ${b - (b % 10)} 是 ${a * (b - (b % 10))}，加起来`) },
      ),
    },
    {
      name: '分数和图形', icon: '1/2', skill: '时间换算、简单分数、周长和面积', home: '切蛋糕或披萨时，说说一块是几分之几',
      make: byLevel(
        time,
        () => {
          const d = r(5, 9), a = r(1, d - 2), b = r(1, d - 1 - a)
          if (Math.random() < 0.6) return choose('算一算', `${a + b}/${d}`, [`${a + b}/${d * 2}`, `${Math.abs(a - b) || a + b + 1}/${d}`, `${a + b + 1}/${d}`, `${a + b}/${d + 1}`], `分母不变，分子相加：${a} + ${b} = ${a + b}。`, { show: `${a}/${d} + ${b}/${d} = ?` })
          const [x, y, z] = shuffle([2, 3, 4, 5, 6, 8]); const min = Math.min(x, y, z)
          return choose('哪个分数最大？', `1/${min}`, [`1/${x}`, `1/${y}`, `1/${z}`], `分子都是 1，分的份数越少，每份越大，所以 1/${min} 最大。`)
        },
        () => { const a = r(5, 20), b = r(2, a - 1); return Math.random() < 0.6 ? fill(`长方形长 ${a} 厘米，宽 ${b} 厘米，周长是多少厘米？`, 2 * (a + b), `周长 =（长 + 宽）× 2，（${a} + ${b}）× 2 = ${2 * (a + b)}。`) : fill(`正方形边长 ${a} 厘米，周长是多少厘米？`, 4 * a, `周长 = 边长 × 4，${a} × 4 = ${4 * a}。`) },
        () => { const a = r(5, 20), b = r(2, a - 1); return Math.random() < 0.6 ? fill(`长方形长 ${a} 米，宽 ${b} 米，面积是多少平方米？`, a * b, `面积 = 长 × 宽，${a} × ${b} = ${a * b}。`) : fill(`一个长方形面积是 ${a * b} 平方米，宽 ${b} 米，长是多少米？`, a, `长 = 面积 ÷ 宽，${a * b} ÷ ${b} = ${a}。`) },
      ),
    },
  ],
  logic: [
    {
      name: '搭配和重叠', icon: '3×2', skill: '不重复、不遗漏地数出所有可能', home: '早上数一数：今天有几种穿衣搭配',
      make: byLevel(
        () => { const a = r(2, 6), b = r(2, 6); const [x, y] = pick([['件上衣', '条裤子'], ['种饮料', '种点心'], ['顶帽子', '条围巾']]); return fill(`有 ${a} ${x}和 ${b} ${y}，各选一样，有几种搭配？`, a * b, `每选一种，都有 ${b} 种配法，${a} × ${b} = ${a * b}。`) },
        () => { const set = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, r(3, 4)).sort(); const zero = Math.random() < 0.4; const n = set.length; if (zero) set[0] = 0; const way = zero ? (n - 1) * (n - 1) : n * (n - 1); return fill(`用数字 ${set.join('、')} 能组成几个没有重复数字的两位数？`, way, zero ? `0 不能放在十位，十位有 ${n - 1} 种，个位有 ${n - 1} 种，一共 ${way} 个。` : `十位有 ${n} 种选法，个位剩下 ${n - 1} 种，一共 ${way} 个。`) },
        () => { const n = r(3, 8); const [who, what] = pick([['个小朋友', '每两人握一次手，一共握几次'], ['支球队', '每两队比赛一场，一共比几场']]); return fill(`${n} ${who}，${what}？`, (n * (n - 1)) / 2, `每个都要和另外 ${n - 1} 个配对，再除以 2：${n} × ${n - 1} ÷ 2 = ${(n * (n - 1)) / 2}。`) },
        () => { const a = r(10, 25), b = r(10, 25), c = r(2, 8); return fill(`喜欢画画的有 ${a} 人，喜欢唱歌的有 ${b} 人，两样都喜欢的有 ${c} 人。一共有多少人？`, a + b - c, `两样都喜欢的 ${c} 人数了两次，要减掉一次：${a} + ${b} − ${c} = ${a + b - c}。`) },
      ),
    },
    {
      name: '数字谜', icon: '□+8', skill: '倒着想，找出藏起来的数；看出变化的规律', home: '玩“我想了一个数”，请孩子倒着猜',
      make: byLevel(
        () => { const a = r(12, 60), b = r(12, 39); return Math.random() < 0.5 ? fill('方框里是几？', a, `${a + b} − ${b} = ${a}。`, { show: `□ + ${b} = ${a + b}` }) : fill('方框里是几？', a + b, `${a} + ${b} = ${a + b}。`, { show: `□ − ${b} = ${a}` }) },
        () => { const a = r(3, 12), b = r(3, 9); return Math.random() < 0.5 ? fill('方框里是几？', a, `${a * b} ÷ ${b} = ${a}。`, { show: `□ × ${b} = ${a * b}` }) : fill('方框里是几？', a * b, `${a} × ${b} = ${a * b}。`, { show: `□ ÷ ${b} = ${a}` }) },
        () => { const a = r(3, 12), b = r(2, 6), c = r(3, 20); return fill(`我想了一个数，先乘 ${b}，再加 ${c}，得 ${a * b + c}。这个数是几？`, a, `倒着算：${a * b + c} − ${c} = ${a * b}，${a * b} ÷ ${b} = ${a}。`) },
        () => { const a = r(1, 9), d = r(1, 3); const list = [a]; for (let i = 0; i < 5; i++) list.push(list[i] + d + i); return series(list, `相邻两个数的差依次是 ${[0, 1, 2, 3, 4].map((i) => d + i).join('、')}。`, r(3, 5)) },
      ),
    },
  ],
  chinese: [
    {
      name: '成语乐园', icon: '成语', skill: '会写常用成语，知道意思', home: '一人说一个成语，另一人讲讲它的故事',
      make: byLevel(missingChar(3, 0), missingChar(3, 1), meaning(3, 0), meaning(3, 1)),
    },
    {
      name: '句子修辞', icon: '像', skill: '比喻、拟人、排比，把字句和被字句，关联词', home: '看到云或树，请孩子说一句“像……”',
      make: byLevel(
        mix(bank(`
          这句话用了什么修辞？//弯弯的月亮像一只小船。|比喻|拟人|排比|夸张|把月亮比作小船，是比喻。
          这句话用了什么修辞？//小鸟在枝头快乐地唱歌。|拟人|比喻|排比|夸张|把小鸟当作人来写，是拟人。
          这句话用了什么修辞？//他饿得能吃下一头牛。|夸张|比喻|拟人|排比|故意说得很大，是夸张。
          这句话用了什么修辞？//公园里的花真多，有红的，有黄的，有紫的。|排比|比喻|拟人|夸张|三个结构相同的短句连在一起，是排比。
          这句话用了什么修辞？//露珠像珍珠一样闪闪发光。|比喻|拟人|排比|夸张|把露珠比作珍珠，是比喻。
          这句话用了什么修辞？//春姑娘悄悄地来到了人间。|拟人|比喻|排比|夸张|把春天当作人来写，是拟人。
          这句话用了什么修辞？//教室里静得连针掉在地上都听得见。|夸张|比喻|拟人|排比|故意说得特别安静，是夸张。
          这句话用了什么修辞？//太阳像个大火球。|比喻|拟人|排比|夸张|把太阳比作火球，是比喻。
          这句话用了什么修辞？//小草从土里探出头来，好奇地看着世界。|拟人|比喻|排比|夸张|把小草当作人来写，是拟人。`), rhetoric(`
          天上的白云像一团团棉花。|比喻
          荷叶像一个个碧绿的大圆盘。|比喻
          星星像宝石一样镶在夜空中。|比喻
          柳条像姑娘的长辫子。|比喻
          湖面像一面大镜子。|比喻
          弟弟的脸蛋像熟透的苹果。|比喻
          风儿轻轻地抚摸着我的脸。|拟人
          太阳公公露出了笑脸。|拟人
          小溪唱着歌跑向大海。|拟人
          花儿们争着展示自己的新衣裳。|拟人
          柳树弯着腰，在河边梳头发。|拟人
          闹钟大声地催我起床。|拟人
          他的嗓门大得能把房顶掀翻。|夸张
          这间屋子小得只能放下一张邮票。|夸张
          她高兴得一下子跳到了天上。|夸张
          我等得头发都白了，他还没来。|夸张
          他跑得比闪电还快。|夸张
          书是钥匙，书是阶梯，书是灯塔。|排比|三个“书是”连在一起，是排比。
          他爱唱歌，爱画画，爱跳舞。|排比
          操场上，有的同学在跑步，有的同学在跳绳，有的同学在踢球。|排比
          春天是播种的季节，春天是生长的季节，春天是希望的季节。|排比
          老师教我们读书，教我们写字，教我们做人。|排比`)),
        baBei,
        mix(bank(`
          选一组关联词//（　）下雨了，（　）我们没有去公园。|因为……所以……|虽然……但是……|如果……就……|一边……一边……|前面是原因，后面是结果。
          选一组关联词//（　）天很冷，（　）他坚持跑步。|虽然……但是……|因为……所以……|如果……就……|一边……一边……|前后意思相反，用“虽然……但是……”。
          选一组关联词//（　）明天下雨，我们（　）不去爬山了。|如果……就……|虽然……但是……|一边……一边……|又……又……|说的是假设的情况。
          选一组关联词//姐姐（　）听音乐，（　）画画。|一边……一边……|因为……所以……|如果……就……|虽然……但是……|两件事同时做。
          选一组关联词//苹果（　）大（　）甜。|又……又……|因为……所以……|如果……就……|虽然……但是……|两个特点同时有。
          选一组关联词//他（　）会唱歌，（　）会跳舞。|不但……而且……|因为……所以……|如果……就……|虽然……但是……|后面比前面更进一步。
          选一组关联词//（　）努力练习，（　）能取得进步。|只有……才……|虽然……但是……|一边……一边……|又……又……|努力练习是必须有的条件。
          选一组关联词//他（　）放学，（　）回家写作业。|一……就……|虽然……但是……|不但……而且……|又……又……|两件事紧接着发生，用“一……就……”。`), links(`
          （　）路上堵车，（　）他迟到了。|因果
          （　）妹妹生病了，（　）她没去上学。|因果
          （　）这本书很有趣，（　）我看了三遍。|因果
          （　）他跑得满头大汗，（　）一点也不觉得累。|转折
          （　）这道题很难，（　）我还是做出来了。|转折
          （　）爷爷年纪大了，（　）身体很结实。|转折
          （　）你有困难，我（　）来帮你。|假设
          （　）明天是晴天，我们（　）去爬山。|假设
          （　）没有水，鱼儿（　）活不了。|假设
          妈妈（　）做饭，（　）哼着歌。|并列
          同学们（　）走，（　）说笑。|并列
          弟弟（　）吃饭，（　）看电视，这样不好。|并列
          这间教室（　）宽敞（　）明亮。|并且
          她（　）聪明（　）能干。|并且
          这件衣服（　）便宜（　）好看。|并且
          小明（　）自己学得好，（　）常常帮助同学。|递进
          这种水果（　）好吃，（　）很有营养。|递进
          她（　）会写诗，（　）写得很好。|递进
          （　）坚持锻炼，身体（　）会强壮。|条件
          （　）认真听讲，（　）能学好知识。|条件
          （　）大家一起努力，（　）能完成任务。|条件
          （　）下雪了，（　）路上很滑。|因果`)),
        mix(sentences('排一排，变成通顺的句子', `
          秋天的雨/是/一把/神奇的钥匙。
          一群大雁/排成/整齐的/人字形。
          老师的话/深深地/印在/我的心里。
          金色的阳光/洒在/平静的湖面上。
          勤劳的蜜蜂/正忙着/在花丛中/采蜜。
          爷爷/给我们/讲了/一个有趣的故事。
          小河里的水/清得/能看见/河底的石头。
          弟弟/小心翼翼地/捧着/刚出生的小鸡。`), sentences('排一排，变成通顺的句子', `
          蓝蓝的天空/飘着/几朵/白云。
          明亮的教室里/传来/一阵阵/读书声。
          这座石桥/已经有/三百多年的/历史了。
          小女孩/把/捡到的钱包/交给了/警察叔叔。
          窗外的/小雨/沙沙地/下着。
          妈妈/给我/织了/一件/漂亮的毛衣。
          那只/受伤的小鸟/终于/飞上了/蓝天。
          我们的祖国/是/一个/美丽的大花园。
          满山的枫叶/像/一团团/燃烧的火。
          科学家/正在/研究/一种/新材料。
          爸爸/用/旧木板/做了/一把椅子。
          一只蜻蜓/轻轻地/停在/荷叶上。
          同学们/向/灾区的孩子/捐出了/自己的图书。
          奶奶家的/院子里/种着/一棵/老枣树。
          胆小的兔子/听到响声/立刻/躲进了/草丛。
          这个故事/告诉我们/做人/要诚实。
          雪后的田野/变成了/一片/白色的世界。
          顽皮的小猴/从树上/摘下/一个大桃子。
          春风/吹绿了/河边的/柳树。
          他的话/让我/明白了/许多道理。
          弟弟/被/精彩的表演/深深地/吸引住了。
          海浪/一下一下地/拍打着/岸边的礁石。`)),
      ),
    },
  ],
  english: [
    {
      name: '主题单词', icon: 'bus', skill: '身体、食物、交通、日期等 80 个单词', home: '坐车时说说看到的交通工具',
      make: vocabulary(...WORDS.p3),
    },
    {
      name: '句型练习', icon: 'do?', skill: '名词变复数、be 动词、一般问句和特殊问句', home: '每天用英语问一个 what 或 where 的问题',
      make: byLevel(
        mix(bank(`
          选出正确的复数//one cat, two ___|cats|cat|cates|caties|多数名词加 s。
          选出正确的复数//one box, three ___|boxes|boxs|box|boxies|以 x 结尾，加 es。
          选出正确的复数//one baby, two ___|babies|babys|babyes|baby|辅音加 y 结尾，把 y 变 i 再加 es。
          选出正确的复数//one foot, two ___|feet|foots|feets|footes|foot 的复数是 feet。
          选出正确的复数//one bus, four ___|buses|buss|busies|bus|以 s 结尾，加 es。
          选出正确的复数//one child, two ___|children|childs|childes|childrens|child 的复数是 children。
          选出正确的复数//one apple, five ___|apples|apple|applees|applies|apple 直接加 s。
          选出正确的复数//one man, two ___|men|mans|mens|manes|man 的复数是 men。`), plural),
        mix(bank(`
          选一个词填空//___ you like noodles?|Do|Does|Are|Is|主语是 you，用 Do 提问。
          选一个词填空//___ he like tea?|Does|Do|Is|Are|主语是 he，用 Does 提问。
          选一个词填空//There ___ a bird in the tree.|is|are|am|be|a bird 是一只，用 is。
          选一个词填空//There ___ three pens in the bag.|are|is|am|be|three pens 是复数，用 are。
          选一个词填空//My mother ___ milk.|likes|like|liking|to like|主语是 my mother，like 要加 s。
          选一个词填空//These ___ my books.|are|is|am|be|these 表示“这些”，用 are。
          选一个词填空//___ is your birthday?|When|Who|Whose|How old|问生日是什么时候，用 When。
          选一个词填空//This is ___ bag.（这是我的书包）|my|I|me|mine|“我的”放在名词前面，用 my。`), thereBe, doDoes),
        mix(bank(`
          选一个词提问//___ is that boy? — He's my brother.|Who|What|Where|When|回答是人，用 Who。
          选一个词提问//___ are my shoes? — Under the bed.|Where|Who|What|How many|回答是地方，用 Where。
          选一个词提问//___ pens do you have? — Six.|How many|How old|Where|Who|回答是数量，用 How many。
          选一个词提问//___ is it? — It's two yuan.|How much|How many|How old|Who|回答是价钱，用 How much。
          选一个词提问//___ do you go to school? — By bus.|How|Who|What|Whose|回答是方式，用 How。
          选一个词提问//___ would you like? — Some soup, please.|What|Who|When|How old|回答是东西，用 What。
          选一个词提问//___ bag is this? — It's Amy's.|Whose|Who|Where|When|问是谁的，用 Whose。
          选一个词提问//___ is your sister? — She's ten.|How old|How many|Who|Where|回答是年龄，用 How old。`), question),
        mix(sentences('排一排，变成一句英语', `
          There/is/a/big/tree/in/the/park.
          Where/is/my/ruler?
          How/many/birds/can/you/see?
          I/would/like/some/rice.
          She/goes/to/school/by/bus.
          Do/you/like/apples?
          He/has/two/big/eyes.
          What/do/you/do/on/Sundays?`, ' '), arrange('p3', `
          Do you like apples?|你喜欢苹果吗？
          He has two big eyes.|他有两只大眼睛。
          Where is my ruler?|我的尺子在哪里？
          She goes to school by bus.|她坐公共汽车上学。
          There are two cats under the tree.|树下有两只猫。
          The elephant has a long nose.|大象有一个长鼻子。
          My sister likes noodles.|我妹妹喜欢面条。
          We play football on Sunday.|我们星期天踢足球。`)),
      ),
    },
  ],
}
