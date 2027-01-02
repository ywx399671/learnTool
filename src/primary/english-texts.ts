import type { PrimaryGradeId } from '../lib/state'

/** 听力用的句子：英文|中文。同一个年级里中文意思不能重复 */
export const SENTENCES: Record<PrimaryGradeId, string> = {
  p1: `I have a dog.|我有一只狗。
    This is my mum.|这是我的妈妈。
    I like apples.|我喜欢苹果。
    It is a red ball.|这是一个红色的球。
    I can see a bird.|我能看见一只鸟。
    My cat is black.|我的猫是黑色的。
    Open your book, please.|请打开你的书。
    I have two eyes.|我有两只眼睛。
    Here is your pencil.|给你铅笔。
    The fish is blue.|这条鱼是蓝色的。
    I am seven years old.|我七岁了。
    Let's play together.|我们一起玩吧。
    I have a new kite.|我有一个新风筝。
    The panda is big.|这只熊猫很大。
    I like milk and bread.|我喜欢牛奶和面包。
    This is my school bag.|这是我的书包。
    I can see three ducks.|我能看见三只鸭子。
    The banana is yellow.|这根香蕉是黄色的。
    Close the door, please.|请关上门。
    She is my friend.|她是我的朋友。
    It is a white rabbit.|这是一只白色的兔子。
    Touch your nose.|摸摸你的鼻子。
    I want some water.|我想要一些水。
    What is your name?|你叫什么名字？`,
  p2: `She is my sister.|她是我的姐妹。
    It is hot today.|今天很热。
    I can ride a bike.|我会骑自行车。
    He is reading a book.|他正在看书。
    The moon is in the sky.|月亮在天空中。
    My father is a teacher.|我爸爸是老师。
    Where is my hat?|我的帽子在哪里？
    We go to school together.|我们一起去上学。
    The cat is on the sofa.|猫在沙发上。
    I don't like rain.|我不喜欢下雨。
    Please stop talking.|请不要说话了。
    She has long hair.|她有长头发。
    The sky is blue today.|今天天空很蓝。
    My mother can dance.|我妈妈会跳舞。
    There is a cup on the table.|桌子上有一个杯子。
    Put on your shoes.|穿上你的鞋子。
    He has two brothers.|他有两个兄弟。
    I can hear the wind.|我能听见风声。
    The baby is sleeping.|宝宝正在睡觉。
    Look at the stars!|看那些星星！
    We sing and play together.|我们一起唱歌玩耍。
    Grandma is in the kitchen.|奶奶在厨房里。
    Do you like my dress?|你喜欢我的连衣裙吗？
    It is cold in winter.|冬天很冷。`,
  p3: `I would like some soup.|我想要一些汤。
    We have music on Monday.|我们星期一有音乐课。
    My brother is tall and strong.|我哥哥又高又壮。
    There are ten boys here.|这里有十个男孩。
    He goes to school by bus.|他坐公共汽车上学。
    What do you have for lunch?|你午餐吃什么？
    The library is near the park.|图书馆在公园附近。
    Don't eat too much candy.|不要吃太多糖果。
    She gets up at six.|她六点起床。
    Is this your schoolbag?|这是你的书包吗？
    The train is very long.|这列火车很长。
    We can go tomorrow.|我们可以明天去。
    My grandpa is 70 years old.|我爷爷七十岁了。
    There are some carrots in the soup.|汤里有一些胡萝卜。
    I have a math class this afternoon.|我今天下午有数学课。
    The hospital is next to the bank.|医院在银行旁边。
    She wants to ride a bike.|她想骑自行车。
    Wash your hands before dinner.|晚饭前洗手。
    My feet are cold.|我的脚很冷。
    We can see a plane in the sky.|我们能看见天上有一架飞机。
    He doesn't like vegetables.|他不喜欢蔬菜。
    What day is it today?|今天星期几？
    Brush your teeth every morning.|每天早上刷牙。
    How many people are in your family?|你家有几口人？`,
  p4: `The computer is near the door.|电脑在门的旁边。
    It's time to go home.|该回家了。
    How much is this scarf?|这条围巾多少钱？
    It will be cold tonight.|今晚会很冷。
    My aunt is a nurse.|我阿姨是护士。
    These shoes are too small.|这双鞋太小了。
    Can I wear my new shirt?|我可以穿我的新衬衫吗？
    The canteen is on the first floor.|食堂在一楼。
    Turn off the light, please.|请把灯关掉。
    Are those your gloves?|那些是你的手套吗？
    It's windy in the north.|北方在刮风。
    I want a pair of boots.|我想要一双靴子。
    There are four fans in the classroom.|教室里有四台风扇。
    My father is a bus driver.|我爸爸是公交车司机。
    It's raining, so take an umbrella.|正在下雨，所以带上伞。
    The music room is on the second floor.|音乐教室在二楼。
    Whose hat is this?|这是谁的帽子？
    She is washing her trousers.|她正在洗裤子。
    Is it cold in Beijing?|北京冷吗？
    The notebook is two yuan.|这个笔记本两元。
    Let's clean the window.|我们来擦窗户吧。
    My cousin is a football player.|我的表哥是足球运动员。
    The sweater is pretty but expensive.|这件毛衣漂亮但是贵。
    Breakfast is at seven o'clock.|早餐在七点。`,
  p5: `My birthday is in October.|我的生日在十月。
    She is cooking in the kitchen.|她正在厨房里做饭。
    I often clean my room on Sunday.|我经常在星期天打扫房间。
    There is a bridge over the river.|河上有一座桥。
    Our English teacher is very funny.|我们的英语老师很有趣。
    What are the children doing?|孩子们正在做什么？
    Winter is my favourite season.|冬天是我最喜欢的季节。
    He can play the guitar well.|他吉他弹得很好。
    We are going to have a party.|我们打算开一个聚会。
    Keep your desk clean.|保持你的书桌整洁。
    The rabbit is eating a carrot.|兔子正在吃胡萝卜。
    My grandpa does exercise every morning.|我爷爷每天早上锻炼身体。
    April Fool's Day is on April 1st.|愚人节在四月一日。
    Is your new teacher strict?|你的新老师严厉吗？
    There are many trees in the forest.|森林里有很多树。
    I'd like a sandwich, please.|我想要一个三明治。
    She is listening to music.|她正在听音乐。
    We often play sports after school.|我们放学后经常做运动。
    The leaves fall in autumn.|秋天树叶飘落。
    Can you do some kung fu?|你会功夫吗？
    These oranges are sweet and fresh.|这些橙子又甜又新鲜。
    My room is not big but tidy.|我的房间不大但是整齐。
    Are there any boats on the lake?|湖上有船吗？
    Please wait for me at the gate.|请在大门口等我。`,
  p6: `I went to the museum last week.|我上周去了博物馆。
    She is taller than her mother.|她比她妈妈高。
    Turn right at the traffic light.|在红绿灯处右转。
    He was ill yesterday.|他昨天生病了。
    I want to be a scientist.|我想成为一名科学家。
    We are going to visit our grandparents.|我们打算去看望祖父母。
    Take a deep breath and relax.|深呼吸，放松。
    How do you come to school?|你怎么来学校？
    They watched a film last night.|他们昨晚看了一部电影。
    My uncle works in a factory.|我叔叔在工厂工作。
    There was no gym in my school before.|以前我的学校没有体育馆。
    You should see a doctor.|你应该去看医生。
    Go along this street for five minutes.|沿着这条街走五分钟。
    Don't be nervous before the test.|考试前不要紧张。
    My pen pal lives in London.|我的笔友住在伦敦。
    Is there a pharmacy near here?|这附近有药店吗？
    I bought a new dictionary yesterday.|我昨天买了一本新词典。
    He goes to work on foot.|他步行去上班。
    We had a great time at the beach.|我们在海滩玩得很开心。
    What are you going to do tomorrow?|你明天打算做什么？
    This box is heavier than that one.|这个盒子比那个重。
    She didn't go to the party.|她没有去聚会。
    Wear a warm hat in winter.|冬天戴一顶暖和的帽子。
    The pilot is talking to the passengers.|飞行员正在和乘客说话。`,
}

/** 每个年级四级，每级四篇 */
export const READING: Record<PrimaryGradeId, string[]> = {
  p1: [
    `Hello! I am Ben. I am six. I have a cat.
     他叫什么名字？|Ben|Tom|Sam|Amy|I am Ben. 他叫 Ben。
     他几岁了？|六岁|五岁|七岁|八岁|six 是“六”。
     他有什么动物？|猫|狗|鸟|鱼|cat 是“猫”。
     短文第一句 Hello! 是什么意思？|你好|再见|谢谢|对不起|Hello 是“你好”。

     This is a dog. It is black. It can run.
     这是什么动物？|狗|猫|猪|鸭子|dog 是“狗”。
     它是什么颜色？|黑色|白色|黄色|红色|black 是“黑色”。
     它会做什么？|跑|飞|游泳|唱歌|run 是“跑”。
     哪个单词是“黑色”？|black|dog|run|this|black 是“黑色”。

     Hi! I am Lucy. I am a girl. I like pink. I have a pink doll.
     她叫什么名字？|Lucy|Lily|Amy|Kate|I am Lucy. 她叫 Lucy。
     她喜欢什么颜色？|粉色|红色|蓝色|绿色|pink 是“粉色”。
     她有什么玩具？|洋娃娃|风筝|球|小汽车|doll 是“洋娃娃”。
     girl 是什么意思？|女孩|男孩|老师|妈妈|girl 是“女孩”。

     I see a duck. It is yellow. It is in the water. It can swim.
     “我”看见了什么？|鸭子|鸟|鱼|猫|duck 是“鸭子”。
     它是什么颜色？|黄色|白色|黑色|棕色|yellow 是“黄色”。
     它在哪里？|水里|树上|家里|桌子上|in the water 是“在水里”。
     它会做什么？|游泳|飞|唱歌|画画|swim 是“游泳”。`,
    `I have a red bag. I have two books and one pen.
     书包是什么颜色？|红色|蓝色|绿色|黄色|red 是“红色”。
     有几本书？|两本|一本|三本|四本|two books 是“两本书”。
     有几支钢笔？|一支|两支|三支|五支|one pen 是“一支钢笔”。
     短文里没有说到什么？|尺子|书包|书|钢笔|文中有 bag、books、pen，没有 ruler。

     Look! Three birds. One is blue. Two are yellow.
     一共有几只鸟？|三只|一只|两只|四只|three 是“三”。
     蓝色的鸟有几只？|一只|两只|三只|没有|One is blue. 一只是蓝色的。
     黄色的鸟有几只？|两只|一只|三只|四只|Two are yellow. 两只是黄色的。
     Look! 是什么意思？|看|听|走|坐|look 是“看”。

     I am seven. My sister is four. My brother is ten.
     “我”几岁？|七岁|四岁|十岁|六岁|seven 是“七”。
     谁四岁？|姐妹|兄弟|我|妈妈|My sister is four.
     谁的年龄最大？|兄弟|姐妹|我|一样大|brother 十岁，年龄最大。
     ten 是几？|10|4|7|9|ten 是“十”。

     Look at my hands. I have ten fingers. I can clap my hands. Clap, clap, clap!
     短文说的是什么？|手|脚|眼睛|耳朵|hands 是“手”。
     “我”有几个手指？|十个|五个|八个|两个|ten fingers 是“十个手指”。
     clap my hands 是什么意思？|拍拍手|跺跺脚|摸摸头|挥挥手|clap 是“拍”。
     短文里说了几次 Clap？|三次|一次|两次|四次|Clap, clap, clap! 是三次。`,
    `Mum: Do you like apples? / Lily: Yes! I like apples and milk. / Mum: Here you are.
     Lily 喜欢什么水果？|苹果|香蕉|梨|葡萄|apples 是“苹果”。
     Lily 还喜欢喝什么？|牛奶|水|果汁|茶|milk 是“牛奶”。
     谁在和 Lily 说话？|妈妈|爸爸|老师|哥哥|Mum 是“妈妈”。
     Here you are. 是什么意思？|给你|你好|再见|谢谢|递东西给别人时说 Here you are。

     I am a panda. I am black and white. I like to eat and sleep.
     “我”是什么动物？|熊猫|老虎|猴子|兔子|panda 是“熊猫”。
     “我”是什么颜色？|黑色和白色|黑色和黄色|红色和白色|棕色|black and white 是“黑白相间”。
     “我”喜欢做什么？|吃和睡觉|唱歌和跳舞|跑步|画画|eat 是“吃”，sleep 是“睡觉”。
     and 在这里是什么意思？|和|但是|或者|因为|and 表示“和”。

     I have a cake. Mum has an orange. Dad has an egg. Yum!
     谁有蛋糕？|我|妈妈|爸爸|老师|I have a cake.
     妈妈有什么？|橙子|蛋糕|鸡蛋|苹果|orange 在这里是“橙子”。
     爸爸有什么？|鸡蛋|牛奶|面包|橙子|egg 是“鸡蛋”。
     Yum! 是什么意思？|真好吃|真难过|再见|对不起|吃到好吃的东西时说 Yum!

     The monkey likes bananas. The rabbit likes carrots. The bear likes fish.
     猴子喜欢吃什么？|香蕉|胡萝卜|鱼|苹果|bananas 是“香蕉”。
     谁喜欢胡萝卜？|兔子|猴子|熊|猫|The rabbit likes carrots.
     熊喜欢吃什么？|鱼|香蕉|米饭|蛋糕|fish 是“鱼”。
     短文里有几种动物？|三种|两种|四种|一种|monkey、rabbit、bear，一共三种。`,
    `This is my room. I see a desk and a chair. My doll is on the chair.
     这是什么地方？|我的房间|教室|公园|商店|my room 是“我的房间”。
     洋娃娃在哪里？|椅子上|书桌上|床上|书包里|on the chair 是“在椅子上”。
     房间里有什么？|书桌和椅子|床和窗户|猫和狗|电脑|desk 是“书桌”，chair 是“椅子”。
     my 是什么意思？|我的|你的|他的|她的|my 是“我的”。

     Tom: Happy birthday, Amy! / Amy: Thank you, Tom! / Tom: This kite is for you.
     今天是谁的生日？|Amy|Tom|妈妈|老师|Tom 对 Amy 说生日快乐。
     Tom 送了什么？|风筝|球|蛋糕|书|kite 是“风筝”。
     Amy 说了什么？|谢谢|对不起|再见|晚安|Thank you 是“谢谢”。
     for you 是什么意思？|给你的|给我的|给他的|在这里|for you 是“给你的”。

     Teacher: Good morning, class! / Class: Good morning, Miss Li! / Teacher: Sit down, please. Open your books.
     这是什么时候？|早上|下午|晚上|半夜|Good morning 是“早上好”。
     老师姓什么？|李|王|张|陈|Miss Li 是“李老师”。
     老师先让同学们做什么？|坐下|起立|唱歌|画画|Sit down 是“坐下”。
     然后要做什么？|打开书|合上书|关上门|拿出尺子|Open your books 是“打开书”。

     My eraser is white. My ruler is long. My pencil is short and green. They are in my bag.
     橡皮是什么颜色？|白色|绿色|黄色|蓝色|My eraser is white.
     什么东西是长的？|尺子|铅笔|橡皮|书包|My ruler is long.
     铅笔是什么样的？|又短又绿|又长又红|又长又绿|又短又白|short 是“短的”，green 是“绿色”。
     它们都在哪里？|书包里|桌子上|椅子上|手里|in my bag 是“在我的书包里”。`,
  ],
  p2: [
    `My name is Kate. This is my family. My father is tall. My mother is a teacher. I have a baby brother.
     Kate 的妈妈做什么工作？|老师|医生|司机|农民|teacher 是“老师”。
     谁个子高？|爸爸|妈妈|Kate|弟弟|My father is tall. 爸爸个子高。
     Kate 有什么人？|一个小弟弟|一个姐姐|一个妹妹|一个哥哥|baby brother 是“小弟弟”。
     短文在介绍什么？|家人|学校|天气|动物|family 是“家庭、家人”。

     It is hot. The sun is in the sky. I have a hat. I drink water.
     天气怎么样？|很热|很冷|下雨|下雪|hot 是“热的”。
     天空中有什么？|太阳|月亮|星星|彩虹|sun 是“太阳”。
     “我”有什么？|帽子|雨伞|手套|外套|hat 是“帽子”。
     “我”喝什么？|水|牛奶|果汁|茶|water 是“水”。

     This is my friend, Leo. He is eight. He is a student. His sister is a baby. She can't walk.
     Leo 是谁？|我的朋友|我的哥哥|我的老师|我的爸爸|my friend 是“我的朋友”。
     Leo 几岁？|八岁|七岁|九岁|六岁|He is eight.
     谁还不会走路？|他的妹妹|Leo|“我”|老师|She can't walk. 她还是个婴儿。
     student 是什么意思？|学生|老师|司机|朋友|student 是“学生”。

     It is snowing. The trees are white. I put on my coat, my hat and my gloves. Let's go out!
     天气怎么样？|下雪|下雨|晴天|刮风|It is snowing. 正在下雪。
     树是什么颜色？|白色|绿色|黄色|红色|The trees are white.
     “我”没有穿戴什么？|裙子|外套|帽子|手套|文中有 coat、hat、gloves，没有 skirt。
     Let's go out! 是什么意思？|我们出去吧|我们睡觉吧|我们吃饭吧|我们回家吧|go out 是“出去”。`,
    `Sam can swim. Ann can sing and dance. Jack can't swim, but he can draw.
     谁会游泳？|Sam|Ann|Jack|没有人|Sam can swim.
     Ann 会做什么？|唱歌和跳舞|画画|游泳|骑车|sing and dance 是“唱歌和跳舞”。
     Jack 会做什么？|画画|游泳|唱歌|跳舞|he can draw 是“他会画画”。
     can't 是什么意思？|不会|会|喜欢|想要|can't 是 can not，“不会、不能”。

     Where is my ball? It is not on the bed. It is not in the box. Oh! It is under the chair.
     “我”在找什么？|球|帽子|书|鞋子|ball 是“球”。
     东西最后在哪里？|椅子下面|床上|盒子里|桌子上|under the chair 是“在椅子下面”。
     盒子里有球吗？|没有|有|不知道|有两个|It is not in the box.
     under 是什么意思？|在下面|在上面|在里面|在后面|under 是“在……下面”。

     Mum: What can you do, Lily? / Lily: I can draw. Look! / Mum: Is this a cloud? / Lily: No! It's a sheep!
     Lily 会做什么？|画画|唱歌|跳舞|游泳|I can draw.
     妈妈以为画的是什么？|云|羊|树|鸟|Is this a cloud? 妈妈以为是云。
     Lily 画的到底是什么？|羊|云|花|狗|It's a sheep! 是一只羊。
     draw 是什么意思？|画画|写字|阅读|听|draw 是“画画”。

     There is a box on the bed. What is in the box? It is small. It says "Meow". It is a kitten!
     盒子在哪里？|床上|桌子上|椅子下|门后|on the bed 是“在床上”。
     盒子里是什么？|小猫|小狗|小鸟|玩具|kitten 是“小猫”。
     它怎么叫？|喵|汪|嘎|叽|Meow 是猫的叫声。
     small 是什么意思？|小的|大的|红的|高的|small 是“小的”。`,
    `It is raining. Lily and her friend can't play in the garden. They read books in the house. They are happy.
     天气怎么样？|下雨|晴天|下雪|刮风|It is raining. 正在下雨。
     她们不能去哪里玩？|花园|学校|公园|海边|garden 是“花园”。
     她们在家做什么？|看书|唱歌|画画|睡觉|read books 是“看书”。
     她们心情怎么样？|高兴|难过|生气|害怕|happy 是“高兴的”。

     A: Is this your coat? / B: No, it isn't. My coat is green. / A: Is that your coat? / B: Yes, it is. Thank you!
     B 在找什么？|外套|帽子|鞋子|裙子|coat 是“外套”。
     B 的外套是什么颜色？|绿色|红色|蓝色|黑色|My coat is green.
     第一件外套是 B 的吗？|不是|是|不知道|是 A 的|No, it isn't. 不是。
     that 是什么意思？|那个|这个|这些|哪里|that 指远处的，“那个”。

     My father can cook. He cooks noodles for us. My mother can't cook, but she washes the cups. I eat! That's my job.
     谁会做饭？|爸爸|妈妈|“我”|奶奶|My father can cook.
     爸爸做了什么？|面条|米饭|蛋糕|汤|noodles 是“面条”。
     妈妈做什么？|洗杯子|做饭|扫地|睡觉|she washes the cups.
     “我”的任务是什么？|吃|洗碗|做饭|唱歌|I eat! That's my job. 真有趣。

     It is night. The moon is in the sky. I can see many stars. Grandma tells me a story. I am sleepy. Good night!
     这是什么时候？|夜晚|早上|中午|下午|night 是“夜晚”。
     天空中有什么？|月亮和星星|太阳|彩虹|云和雨|moon 是“月亮”，stars 是“星星”。
     谁在讲故事？|奶奶|妈妈|爸爸|老师|Grandma tells me a story.
     sleepy 是什么意思？|困了|饿了|渴了|生气|sleepy 是“想睡觉的”。`,
    `My grandpa has a garden. There are red flowers and a big tree. I like to sit under the tree and listen to the birds.
     谁有花园？|爷爷|爸爸|奶奶|老师|grandpa 是“爷爷”。
     花是什么颜色？|红色|黄色|白色|蓝色|red flowers 是“红色的花”。
     “我”喜欢坐在哪里？|树下|房子里|椅子上|河边|under the tree 是“在树下”。
     “我”在听什么？|鸟叫|音乐|故事|风声|listen to the birds 是“听鸟叫”。

     Good morning! I get up and drink milk. I put on my shoes. I walk to school with my sister. I say hello to my teacher.
     “我”早上喝什么？|牛奶|水|果汁|汤|drink milk 是“喝牛奶”。
     “我”怎么去学校？|走路|坐车|骑车|坐船|walk 是“走路”。
     “我”和谁一起去？|姐妹|妈妈|老师|朋友|with my sister 是“和姐妹一起”。
     到学校以后先做什么？|和老师打招呼|吃早餐|看书|睡觉|say hello 是“打招呼、问好”。

     After the rain, there is a rainbow. It is red, orange, yellow, green, blue and purple. The leaves are wet. A little bird sings on the house. What a nice day!
     彩虹什么时候出现？|雨后|下雪后|晚上|早饭后|After the rain 是“下雨以后”。
     叶子怎么样？|湿的|干的|红的|大的|wet 是“湿的”。
     小鸟在哪里唱歌？|房子上|树上|地上|船上|on the house 是“在房子上”。
     What a nice day! 是什么意思？|真是美好的一天|今天星期几|天气真冷|再见|nice 是“美好的”。

     Ben's phone is not in his bag. It is not on the sofa. "Ring, ring!" Ben can hear it. It is under his hat!
     Ben 在找什么？|手机|帽子|书包|钥匙|phone 是“电话、手机”。
     它不在哪里？|沙发上|帽子下面|家里|房间里|It is not on the sofa.
     Ben 怎么找到它的？|听到铃声|妈妈告诉他|看见了光|问了朋友|Ring, ring! Ben can hear it.
     它最后在哪里？|帽子下面|书包里|沙发上|桌子上|under his hat 是“在帽子下面”。`,
  ],
  p3: [
    `Hi, I'm Mike. I get up at seven. I have eggs and milk for breakfast. I go to school by bike.
     Mike 几点起床？|七点|六点|八点|九点|I get up at seven.
     他早餐吃什么？|鸡蛋和牛奶|面条和汤|面包和茶|米饭和肉|eggs and milk 是“鸡蛋和牛奶”。
     他怎么去学校？|骑自行车|坐公交车|走路|坐地铁|by bike 是“骑自行车”。
     breakfast 是什么意思？|早餐|午餐|晚餐|水果|breakfast 是“早餐”。

     My monkey is thin. It has long arms and a long tail. It has a small face. It likes bananas. It is very cute.
     这是什么动物？|猴子|大象|熊猫|兔子|monkey 是“猴子”。
     它的胳膊怎么样？|很长|很短|很粗|很小|long arms 是“长长的胳膊”。
     它喜欢吃什么？|香蕉|苹果|胡萝卜|草|bananas 是“香蕉”。
     thin 是什么意思？|瘦的|胖的|高的|矮的|thin 是“瘦的”。

     Hello, I'm Wu Yifan. I'm nine. I have short hair and big eyes. I'm not tall, but I'm strong. I like sports.
     Wu Yifan 几岁？|九岁|八岁|十岁|七岁|I'm nine.
     他的头发怎么样？|短|长|白|黄|short hair 是“短头发”。
     他个子高吗？|不高|很高|最高|没有说|I'm not tall.
     sports 是什么意思？|运动|音乐|书|食物|sports 是“运动”。

     The rabbit has long ears and a short tail. The elephant has a long nose and a short tail. The giraffe has a long neck.
     谁的耳朵长？|兔子|大象|长颈鹿|猴子|The rabbit has long ears.
     大象什么很长？|鼻子|尾巴|脖子|耳朵|a long nose 是“长长的鼻子”。
     谁的尾巴短？|兔子和大象|兔子和长颈鹿|只有大象|只有兔子|兔子和大象都有 a short tail。
     neck 是什么意思？|脖子|腿|头|脸|neck 是“脖子”。`,
    `Waiter: What would you like? / Ann: I'd like some noodles, please. / Waiter: Anything to drink? / Ann: Some tea. Thank you.
     对话发生在哪里？|餐馆|学校|医院|图书馆|服务员在问想吃什么，是在餐馆。
     Ann 想吃什么？|面条|米饭|三明治|沙拉|noodles 是“面条”。
     Ann 想喝什么？|茶|咖啡|牛奶|水|tea 是“茶”。
     What would you like? 是什么意思？|你想要什么|你好吗|你是谁|你在哪里|would like 是“想要”。

     Today is Saturday. We are at the zoo. There are two lions and five monkeys. The elephant is big, but it is friendly.
     今天星期几？|星期六|星期日|星期五|星期一|Saturday 是“星期六”。
     他们在哪里？|动物园|农场|公园|商店|zoo 是“动物园”。
     有几只猴子？|五只|两只|三只|七只|five monkeys 是“五只猴子”。
     大象怎么样？|大而友好|又小又瘦|很凶|很慢|big 是“大”，friendly 是“友好的”。

     Dinner is ready! We have rice, fish and tomato soup. Dad likes fish. I like soup. My sister says, "Where is the chicken?"
     这是哪一餐？|晚餐|早餐|午餐|点心|dinner 是“晚餐”。
     汤是什么做的？|西红柿|土豆|胡萝卜|鸡肉|tomato soup 是“西红柿汤”。
     爸爸喜欢什么？|鱼|汤|米饭|鸡肉|Dad likes fish.
     妹妹想吃什么？|鸡肉|鱼|汤|面条|Where is the chicken? 她在找鸡肉。

     Mum: We need some fruit. / Tim: Can I have some bananas? / Mum: OK. How many? / Tim: Six! One for you, one for Dad and four for me.
     他们要买什么？|水果|蔬菜|肉|衣服|fruit 是“水果”。
     Tim 想要几根香蕉？|六根|四根|一根|两根|Six! 六根。
     Tim 自己要几根？|四根|六根|一根|两根|four for me 是“给我四根”。
     How many 问的是什么？|数量|颜色|时间|地方|How many 是“多少”。`,
    `On Monday I have music. On Wednesday I play football. On Friday I go to the library. I like Friday best because I love books.
     星期一有什么？|音乐课|足球|去图书馆|画画|On Monday I have music.
     哪天踢足球？|星期三|星期一|星期五|星期二|On Wednesday I play football.
     “我”最喜欢哪天？|星期五|星期一|星期三|星期日|I like Friday best.
     为什么最喜欢这一天？|因为爱看书|因为爱踢球|因为不上学|因为有音乐课|because I love books 是“因为我爱书”。

     Tom is at the station. He wants to go to the airport. The taxi is fast, but it is not cheap. The subway is fast and cheap. He takes the subway.
     Tom 想去哪里？|机场|车站|酒店|银行|airport 是“机场”。
     出租车怎么样？|快但不便宜|慢但便宜|又慢又贵|又快又便宜|fast, but not cheap 是“快，但不便宜”。
     他最后坐什么？|地铁|出租车|公交车|火车|He takes the subway.
     cheap 是什么意思？|便宜的|昂贵的|快的|慢的|cheap 是“便宜的”。

     Look at the map. The park is next to the school. The shop is near the hospital. The library is behind the park. I am at the school, and I want to read.
     公园在哪里？|学校旁边|医院附近|图书馆后面|商店旁边|next to the school 是“在学校旁边”。
     医院附近有什么？|商店|学校|公园|农场|The shop is near the hospital.
     “我”应该去哪里？|图书馆|商店|医院|动物园|I want to read，想看书要去图书馆。
     behind 是什么意思？|在后面|在前面|在里面|在上面|behind 是“在……后面”。

     It is Tuesday. Zip has PE in the morning. Zoom has art in the afternoon. After school they fly a kite in the park. "I like Tuesdays," says Zip.
     今天星期几？|星期二|星期四|星期一|星期三|Tuesday 是“星期二”。
     Zoom 下午上什么课？|美术|体育|音乐|数学|art 是“美术”。
     他们放学后做什么？|放风筝|踢球|看书|游泳|fly a kite 是“放风筝”。
     Zip 什么时候上体育课？|上午|下午|晚上|中午|PE in the morning 是“上午有体育课”。`,
    `There is a farm near my home. It has ten cows, six sheep and many hens. In the morning the farmer gives them food. I help him on weekends. I get fresh eggs for my grandma.
     农场在哪里？|我家附近|学校旁边|城市里|海边|near my home 是“在我家附近”。
     有几头奶牛？|十头|六头|很多|两头|ten cows 是“十头奶牛”。
     “我”什么时候去帮忙？|周末|每天|星期一|晚上|on weekends 是“在周末”。
     鸡蛋是给谁的？|奶奶|农民|老师|妈妈|for my grandma 是“给奶奶”。

     Dear Amy, / I am in Beijing with my parents. It is cold, but we are happy. We can see old houses and eat noodles. I have a toy panda for you. / Love, Lucy
     这封信是谁写的？|Lucy|Amy|妈妈|老师|最后的署名是 Lucy。
     Lucy 在哪里？|北京|上海|农场|学校|in Beijing 是“在北京”。
     那里天气怎么样？|冷|热|下雨|温暖|It is cold.
     Lucy 给 Amy 带了什么？|玩具熊猫|面条|一本书|一顶帽子|a toy panda 是“玩具熊猫”。

     Lily has a small shop. On Monday she sells candy. On Tuesday she sells toys. On Wednesday nobody comes because it is raining. On Thursday ten children come. Lily is very happy.
     星期二卖什么？|玩具|糖果|书|水果|On Tuesday she sells toys.
     为什么星期三没有人来？|因为下雨|因为关门|因为太贵|因为放假|because it is raining 是“因为下雨”。
     哪天来了十个孩子？|星期四|星期一|星期二|星期三|On Thursday ten children come.
     nobody 是什么意思？|没有人|每个人|有些人|老人|nobody 是“没有人”。

     A little duck can't find his mother. He sees a hen. "Are you my mother?" "No. Your mother has big feet." He sees a goose. "Are you my mother?" "No. Your mother can say quack." Quack, quack! Here she comes!
     小鸭子在找谁？|妈妈|朋友|母鸡|鹅|He can't find his mother.
     他先遇见谁？|母鸡|鹅|狗|猫|He sees a hen. 先看见母鸡。
     鸭妈妈的脚怎么样？|很大|很小|很长|很白|big feet 是“大脚”。
     鸭妈妈怎么叫？|Quack|Meow|Moo|Woof|quack 是鸭子的叫声。`,
  ],
  p4: [
    `Look at our new classroom. There are two blackboards and forty desks. The computer is on the teacher's desk. The walls are white. It is big and clean.
     How many blackboards are there?|Two.|Four.|Forty.|One.|two blackboards 是“两块黑板”。
     Where is the computer?|On the teacher's desk.|Near the door.|On the wall.|Under the window.|on the teacher's desk 是“在讲台上”。
     What colour are the walls?|White.|Green.|Blue.|Yellow.|The walls are white.
     What is the classroom like?|Big and clean.|Small and old.|Dark.|Cold.|big and clean 是“又大又干净”。

     This is my uncle. He is a cook. He works in a big hotel. He likes noodles, but he can cook fish and beef, too. I love his soup.
     What is his job?|He's a cook.|He's a doctor.|He's a driver.|He's a teacher.|cook 作名词是“厨师”。
     Where does he work?|In a hotel.|In a school.|In a hospital.|On a farm.|hotel 是“酒店”。
     What does he like?|Noodles.|Fish.|Beef.|Salad.|He likes noodles.
     What does "I" love?|His soup.|His car.|His hat.|His fish.|I love his soup.

     Zhang Peng has a new schoolbag. It is blue and white. It is heavy. There is an English book, a maths book, three storybooks and a toy car in it.
     What colour is the schoolbag?|Blue and white.|Black and white.|Red.|Green.|It is blue and white.
     How many storybooks are there?|Three.|One.|Two.|Five.|three storybooks 是“三本故事书”。
     What toy is in the bag?|A car.|A doll.|A ball.|A kite.|a toy car 是“玩具小汽车”。
     What does "heavy" mean?|重的|轻的|新的|旧的|heavy 是“重的”。

     There are five people in my family: my parents, my uncle, my baby brother and me. My uncle is a football player. My little puppy is family, too. So that makes six!
     How many people are there?|Five.|Six.|Four.|Three.|five people 是“五口人”。
     What is the uncle's job?|A football player.|A driver.|A cook.|A doctor.|football player 是“足球运动员”。
     Who is number six?|The puppy.|The baby.|The uncle.|The mother.|小狗也算一个，就是六个。
     What does "parents" mean?|父母|祖父母|叔叔|朋友|parents 是“父母”。`,
    `Good evening. Here is the weather for tomorrow. It will be sunny in Beijing and rainy in Shanghai. Harbin will be snowy and very cold. Put on your coat!
     What's the weather like in Beijing?|Sunny.|Rainy.|Snowy.|Windy.|sunny in Beijing 是“北京晴天”。
     Where will it be rainy?|In Shanghai.|In Harbin.|In Beijing.|In Xi'an.|rainy in Shanghai 是“上海下雨”。
     What is this?|A weather report.|A story.|A menu.|A letter.|说的是明天的天气，是天气预报。
     Who needs a warm coat most?|People in Harbin.|People in Shanghai.|People in Beijing.|Nobody.|哈尔滨下雪，而且很冷。

     Seller: Can I help you? / Mum: How much is this skirt? / Seller: It's eighty yuan. / Mum: And that one? / Seller: It's sixty yuan. / Mum: OK. I'll take that one.
     Where are they?|In a shop.|In a school.|In a park.|At home.|一问一答在谈价钱，是在商店。
     How much is the first skirt?|80 yuan.|60 yuan.|18 yuan.|16 yuan.|eighty 是 80。
     How much does Mum pay?|60 yuan.|80 yuan.|140 yuan.|20 yuan.|妈妈买了第二条，sixty 是 60。
     What does Mum buy?|A skirt.|A shirt.|A hat.|Shoes.|skirt 是“短裙”。

     Mark: Hi, Dad! How's the weather in Sydney? / Dad: It's hot and sunny. It's 26 degrees. How about Beijing? / Mark: It's cold here. It's windy, too. / Dad: Put on your sweater!
     Where is Dad?|In Sydney.|In Beijing.|At home.|In London.|Mark 问的是 Sydney 的天气，爸爸在那里。
     What's the weather like in Beijing?|Cold and windy.|Hot and sunny.|Rainy.|Warm.|It's cold here. It's windy, too.
     What should Mark put on?|His sweater.|His hat.|His shorts.|His boots.|Put on your sweater!
     How hot is it in Sydney?|26 degrees.|16 degrees.|6 degrees.|36 degrees.|26 degrees 是“26 度”。

     Big sale today! Hats: 10 yuan. Scarves: 15 yuan. Gloves: 12 yuan. Sunglasses: 30 yuan. Buy two hats and get one free! The shop closes at nine o'clock.
     How much is a scarf?|15 yuan.|10 yuan.|12 yuan.|30 yuan.|Scarves: 15 yuan.
     What is the most expensive?|Sunglasses.|Hats.|Gloves.|Scarves.|太阳镜 30 元，最贵。
     What is free?|The third hat.|A scarf.|Gloves.|Sunglasses.|买两顶帽子，送一顶。
     When does the shop close?|At nine.|At ten.|At twelve.|At seven.|closes at nine o'clock 是“九点关门”。`,
    `It's 7:30. Jack is still in bed. "Get up, Jack! It's time for school," says Mum. Jack looks at the clock. Then he laughs. "Mum, today is Sunday!"
     What time is it?|7:30|7:00|8:30|6:30|It's 7:30.
     Where is Jack?|In bed.|At school.|In the kitchen.|In the park.|in bed 是“在床上”。
     Does Jack go to school today?|No, it's Sunday.|Yes, he does.|Yes, it's Monday.|No, he's ill.|今天是星期天，不用上学。
     Who makes a mistake?|Mum.|Jack.|The teacher.|Nobody.|妈妈忘了今天是星期天。

     Sarah has a new jacket. It is yellow. It has two big pockets. She puts a pencil in one pocket and some candy in the other. It is windy, but Sarah is warm.
     What is new?|Her jacket.|Her pencil.|Her hat.|Her shoes.|a new jacket 是“新夹克”。
     How many pockets does it have?|Two.|One.|Three.|Four.|two big pockets 是“两个大口袋”。
     What's in the pockets?|A pencil and candy.|A book and a pen.|Money.|Keys.|pencil 和 candy。
     How is the weather?|Windy.|Sunny.|Rainy.|Hot.|windy 是“有风的”。

     Mike's day: He gets up at 6:40. He has breakfast at 7:00. School starts at 8:20. He has lunch at 12:00. He goes to bed at 9:00.
     When does Mike get up?|At 6:40.|At 7:00.|At 8:20.|At 9:00.|He gets up at 6:40.
     What does he do at 7:00?|Has breakfast.|Goes to school.|Has lunch.|Gets up.|breakfast at 7:00.
     When does school start?|At 8:20.|At 12:00.|At 7:00.|At 9:00.|School starts at 8:20.
     What does he do at 9:00?|Goes to bed.|Gets up.|Has dinner.|Reads books.|goes to bed 是“去睡觉”。

     There are many animals on the farm. The cows are black and white. The horses are very big. The hens are fat. "What are those?" asks Sarah. "They are goats," says the farmer. Sarah takes a photo of a baby goat.
     What colour are the cows?|Black and white.|Brown.|White.|Black.|The cows are black and white.
     Which animals are fat?|The hens.|The horses.|The cows.|The goats.|The hens are fat.
     Who answers Sarah?|The farmer.|The teacher.|Her mother.|A horse.|"They are goats," says the farmer.
     What does "goats" mean?|山羊|绵羊|奶牛|母鸡|goats 是“山羊”。`,
    `Our school has a small garden. Class One grows tomatoes. Class Two grows carrots. We water them every day after lunch. In June we pick the vegetables and make a big salad. Everyone is happy.
     What does Class Two grow?|Carrots.|Tomatoes.|Potatoes.|Flowers.|Class Two grows carrots.
     When do they water the plants?|After lunch.|Before school.|At night.|On Sundays.|after lunch 是“午饭后”。
     What do they make in June?|A salad.|A cake.|Soup.|Juice.|make a big salad 是“做一大份沙拉”。
     Which word means “蔬菜”?|vegetables|garden|lunch|everyone|vegetables 是“蔬菜”。

     A mouse lives in the city. His cousin lives in the country. "Come to my house," says the city mouse. "I have cheese and cake." But there is a big cat in the city house. "No, thank you," says the country mouse. "I like my quiet home."
     Where does the cousin live?|In the country.|In the city.|In a shop.|In a school.|country 在这里是“乡下”。
     What does the city mouse have?|Cheese and cake.|Rice and soup.|Apples.|Carrots.|I have cheese and cake.
     What is in the city house?|A big cat.|A dog.|A bird.|A baby.|there is a big cat.
     Why does the country mouse go home?|His home is quiet.|He is hungry.|He likes cats.|It is raining.|他喜欢自己安静的家。

     Amy is at the lost and found. "Hello. I can't find my jacket." "What colour is it?" asks the man. "It's green. It has a cat on the pocket." "Is this yours?" "Yes! Thank you very much." "You're welcome. Please be careful next time."
     What does Amy want to find?|Her jacket.|Her cat.|Her scarf.|Her bag.|I can't find my jacket.
     What is on the pocket?|A cat.|A dog.|A flower.|A star.|It has a cat on the pocket.
     Does Amy get it back?|Yes, she does.|No, she doesn't.|We don't know.|It's too late.|"Is this yours?" "Yes!" 找到了。
     What does "be careful" mean?|小心|快点|安静|高兴|careful 是“小心的”。

     It's a cloudy morning. The Sun and the Wind see a man in a coat. "I can take off his coat," says the Wind. He blows and blows. The man is cold and holds his coat tight. Then the Sun comes out. It is warm. The man smiles and takes off his coat.
     Who tries first?|The Wind.|The Sun.|The man.|The cloud.|风先试，他使劲地吹。
     How does the man feel in the wind?|Cold.|Warm.|Happy.|Hungry.|The man is cold.
     Who wins?|The Sun.|The Wind.|The man.|Nobody.|太阳让人暖和，那个人自己脱下了外套。
     What does "take off" mean?|脱下|穿上|买|洗|take off 是“脱下”。`,
  ],
  p5: [
    `Miss Green is our new English teacher. She is young and funny. She is strict sometimes, but she is very kind. She often plays games with us. We all like her class.
     What does Miss Green teach?|English.|Maths.|Music.|Art.|English teacher 是“英语老师”。
     What is she like?|Young and funny.|Old and shy.|Lazy.|Quiet.|young and funny 是“年轻又风趣”。
     Is she strict?|Sometimes.|Never.|Always.|No one knows.|sometimes 是“有时候”。
     What does she do with the students?|Plays games.|Cooks food.|Cleans rooms.|Plants trees.|plays games with us 是“和我们玩游戏”。

     My favourite food is fish. It is healthy and delicious. My sister likes salad because it is fresh. Dad loves hot food. Mum doesn't like it. She says, "It's too spicy!"
     What is "my" favourite food?|Fish.|Salad.|Beef.|Noodles.|My favourite food is fish.
     Why does my sister like salad?|It's fresh.|It's hot.|It's sweet.|It's cheap.|because it is fresh 是“因为它新鲜”。
     Who loves hot food?|Dad.|Mum.|My sister.|I do.|Dad loves hot food. 这里的 hot 是“辣的”。
     What does "spicy" mean?|辣的|甜的|酸的|咸的|spicy 是“辣的”。

     Oliver is my classmate. He is tall and thin. He is a little shy, but he is very helpful. He often cleans the blackboard for us. On Fridays he helps the old people near his home.
     What does Oliver look like?|Tall and thin.|Short and strong.|Tall and strong.|Short and thin.|He is tall and thin.
     What is he like?|Shy but helpful.|Funny and lazy.|Strict.|Angry.|a little shy, but very helpful.
     What does he often clean?|The blackboard.|The window.|The floor.|His room.|cleans the blackboard 是“擦黑板”。
     Who does he help on Fridays?|Old people.|Babies.|Teachers.|Farmers.|the old people 是“老人”。

     School menu: / Monday: tomatoes, tofu and fish / Tuesday: potatoes and chicken / Wednesday: cabbage and mutton / Thursday: noodles and beef / Friday: onions, rice and eggs
     What can you eat on Tuesday?|Chicken.|Fish.|Beef.|Eggs.|Tuesday: potatoes and chicken.
     When can you have noodles?|On Thursday.|On Monday.|On Friday.|On Wednesday.|Thursday: noodles and beef.
     Which day has fish?|Monday.|Tuesday.|Thursday.|Friday.|Monday 有 fish。
     What is this?|A menu.|A story.|A letter.|A map.|menu 是“菜单”。`,
    `There are four seasons in a year. In spring, I plant flowers with Grandpa. In summer, I swim in the lake. In autumn, we pick apples. In winter, I make snowmen. My birthday is in January, so I like winter best.
     When does "I" plant flowers?|In spring.|In summer.|In autumn.|In winter.|In spring, I plant flowers.
     What do they do in autumn?|Pick apples.|Swim.|Make snowmen.|Plant trees.|pick apples 是“摘苹果”。
     When is the birthday?|In January.|In July.|In March.|In October.|My birthday is in January.
     Why does "I" like winter best?|Because of the birthday.|Because of the lake.|Because of the apples.|Because of the flowers.|so 前面说的是原因：生日在一月。

     John: What do you do on weekends? / Zhang Peng: I often wash my clothes and do my homework. Sometimes I play basketball. / John: I usually sleep late. Then I watch TV. / Zhang Peng: Let's play basketball this Saturday! / John: Great!
     What does Zhang Peng often do?|Wash his clothes.|Sleep late.|Watch TV.|Go shopping.|I often wash my clothes.
     What does John usually do?|Sleep late.|Do homework.|Wash clothes.|Read books.|I usually sleep late. 是“睡懒觉”。
     When will they play basketball?|This Saturday.|This Sunday.|Every day.|Tomorrow.|this Saturday 是“这个星期六”。
     What does "sometimes" mean?|有时|总是|从不|经常|sometimes 是“有时”。

     My family's birthdays are fun. Dad's birthday is on February 1st. Mum's birthday is on June 2nd. Mine is in June, too. It is one day after Mum's. So we have only one big cake!
     When is Dad's birthday?|February 1st.|June 2nd.|June 3rd.|January 2nd.|Dad's birthday is on February 1st.
     When is "my" birthday?|June 3rd.|June 1st.|June 2nd.|July 3rd.|妈妈是六月二日，后一天就是六月三日。
     Why do they have only one big cake?|The two birthdays are close.|The cake is expensive.|Dad doesn't like cake.|They are not hungry.|“我”和妈妈的生日只差一天。
     What does "mine" mean here?|我的生日|我的蛋糕|我的妈妈|我的爸爸|mine 代替 my birthday。

     Every morning I get up at six and run with my father. Then I have breakfast at seven. I have classes from eight to half past eleven. In the evening I often read, but I never watch TV on school nights.
     What does "I" do with Father?|Run.|Read.|Cook.|Watch TV.|run with my father 是“和爸爸一起跑步”。
     When do morning classes end?|At 11:30.|At 11:00.|At 12:30.|At 8:00.|half past eleven 是“十一点半”。
     Does "I" watch TV on Monday night?|No, never.|Yes, often.|Sometimes.|Yes, always.|never watch TV on school nights.
     What does "never" mean?|从不|总是|经常|有时|never 是“从不”。`,
    `It is Sunday afternoon. The Browns are in the park. Mr Brown is taking photos. Mrs Brown is reading under a tree. Their son is flying a kite. Look! The dog is running after the kite.
     Where are the Browns?|In the park.|At home.|At school.|In the forest.|in the park 是“在公园”。
     What is Mr Brown doing?|Taking photos.|Reading.|Flying a kite.|Running.|taking photos 是“拍照”。
     Who is under the tree?|Mrs Brown.|Mr Brown.|The son.|The dog.|Mrs Brown is reading under a tree.
     What is the dog doing?|Running after the kite.|Sleeping.|Eating.|Swimming.|running after 是“追着跑”。

     Library rules: / Keep quiet. / Don't eat or drink. / Keep the books clean. / You can borrow three books for two weeks. / The library is closed on Mondays.
     What can't you do here?|Eat.|Read.|Borrow books.|Sit down.|Don't eat or drink.
     How many books can you borrow?|Three.|Two.|Five.|One.|borrow three books 是“借三本书”。
     How long can you keep them?|Two weeks.|Three days.|One month.|One week.|for two weeks 是“两个星期”。
     When is the library closed?|On Mondays.|On Sundays.|On Fridays.|Every evening.|closed on Mondays 是“星期一闭馆”。

     Shh! The baby is sleeping. Grandpa is reading a newspaper. Mum is making soup. I am doing my homework. What is the cat doing? Oh, no! It is eating Dad's fish!
     Why does "I" say "Shh"?|The baby is sleeping.|The cat is eating.|Mum is angry.|It is late.|宝宝在睡觉，要安静。
     What is Grandpa doing?|Reading.|Sleeping.|Cooking.|Writing.|reading a newspaper 是“看报纸”。
     Who is making soup?|Mum.|Dad.|Grandpa.|The baby.|Mum is making soup.
     What is the cat doing?|Eating fish.|Sleeping.|Drinking milk.|Playing.|It is eating Dad's fish!

     Dear Robin, / Thank you for your photos. I like the picture of the bridge. We are having a class trip in May. We are going to plant trees on a hill. Do you want to come? It starts at 9 a.m. / Yours, / Zoe
     Which photo does Zoe like?|The bridge.|The river.|The hill.|The trees.|the picture of the bridge 是“桥的照片”。
     When is the class trip?|In May.|In March.|In June.|In April.|a class trip in May.
     What are they going to do?|Plant trees.|Take photos.|Go swimming.|Pick apples.|plant trees on a hill 是“在山上种树”。
     Who writes the letter?|Zoe.|Robin.|The teacher.|Mum.|最后的署名是 Zoe。`,
    `Robin lives in a small village near the mountains. There is a clean river and a wooden bridge. There aren't any tall buildings. In the morning, he can hear birds and smell flowers. His cousin lives in the city. She visits Robin every summer because she loves nature.
     Where does Robin live?|In a village.|In a city.|On an island.|In a forest.|a small village 是“一个小村庄”。
     What isn't there in the village?|Tall buildings.|A river.|A bridge.|Flowers.|There aren't any tall buildings.
     When does his cousin visit?|Every summer.|Every winter.|Every week.|In spring.|every summer 是“每年夏天”。
     Why does she visit?|She loves nature.|She likes shopping.|She wants to work.|She is ill.|because she loves nature 是“因为她喜爱大自然”。

     An old crow is thirsty. He finds a bottle with some water in it, but he can't reach the water. He thinks and thinks. Then he puts small stones into the bottle, one by one. The water comes up, and the clever crow drinks it.
     What does the crow want?|Water.|Food.|Stones.|A friend.|thirsty 是“口渴的”，他想喝水。
     What does he put into the bottle?|Stones.|Leaves.|Apples.|Flowers.|small stones 是“小石子”。
     What does "one by one" mean?|一个接一个|第一名|一次全部|一半|one by one 是“一个接一个”。
     What is the crow like?|Clever.|Lazy.|Shy.|Angry.|他想出了办法，是 clever “聪明的”。

     Mid-Autumn Day is usually in September or October. Chinese families get together and eat mooncakes. They look at the bright moon and tell stories about Chang'e. People far from home often call their parents on this day.
     When is Mid-Autumn Day?|In September or October.|In January.|In May.|In July.|usually in September or October.
     What do people eat?|Mooncakes.|Dumplings.|Noodles.|Eggs.|mooncakes 是“月饼”。
     Who is in the stories?|Chang'e.|The Monkey King.|Mulan.|A rabbit hunter.|stories about Chang'e 是“嫦娥的故事”。
     What does "get together" mean?|团聚|出发|起床|排队|get together 是“聚在一起”。

     Two goats meet on a small bridge. One wants to go east. The other wants to go west. "Go back!" says one. "No! You go back!" says the other. They push and push. Splash! Now both goats are in the river, and they are very wet.
     Where do the goats meet?|On a bridge.|On a hill.|In a forest.|On a farm.|on a small bridge 是“在一座小桥上”。
     What is the problem?|The bridge is small.|The river is dry.|It is dark.|They are hungry.|桥小，两只羊又都不肯让。
     Where are they at last?|In the river.|On the bridge.|At home.|On the road.|both goats are in the river.
     What should they learn?|要互相谦让|要多吃草|要学会游泳|要早点出门|谁也不让，结果都掉进了河里。`,
  ],
  p6: [
    `Excuse me, where is the science museum? Go straight and turn left at the bookstore. Then walk for five minutes. It's next to the cinema. You can also take the No. 5 bus. It stops in front of the museum.
     Where should you turn left?|At the bookstore.|At the cinema.|At the hospital.|At the bus stop.|turn left at the bookstore 是“在书店左转”。
     What is next to the museum?|The cinema.|The bookstore.|The school.|The bank.|It's next to the cinema.
     Which bus can you take?|No. 5.|No. 15.|No. 2.|No. 50.|take the No. 5 bus.
     What does "Go straight" mean?|直走|左转|右转|停下|go straight 是“直走”。

     Tomorrow is Saturday. Mike is going to have a busy day. In the morning, he is going to buy a dictionary. In the afternoon, he is going to see a film with Amy. In the evening, he is going to draw some pictures.
     When is Mike going to buy a dictionary?|In the morning.|In the afternoon.|In the evening.|On Sunday.|In the morning, he is going to buy a dictionary.
     Who will see the film with Mike?|Amy.|Sarah.|His father.|His teacher.|with Amy 是“和 Amy 一起”。
     What is Mike going to do in the evening?|Draw pictures.|See a film.|Read a novel.|Go shopping.|draw some pictures 是“画画”。
     What day is it today?|Friday.|Saturday.|Sunday.|Thursday.|明天是星期六，所以今天是星期五。

     At a red light, you must stop. At a green light, you can go. In the UK, people drive on the left side of the road. In China, people drive on the right side. Always look both ways before you cross the road.
     What must you do at a red light?|Stop.|Go.|Run.|Turn left.|At a red light, you must stop.
     Where do people drive on the left?|In the UK.|In China.|In both countries.|In no country.|In the UK, people drive on the left side.
     What should you do before you cross?|Look both ways.|Close your eyes.|Run fast.|Call your mum.|look both ways 是“看两边”。
     What does "cross the road" mean?|过马路|修路|迷路|上路|cross the road 是“过马路”。

     Sarah is going to see her aunt next Friday. She is going to take a train. It takes three hours. They are going to make mooncakes together. Sarah is also going to buy a comic book for the trip.
     Who is Sarah going to see?|Her aunt.|Her uncle.|Her cousin.|Her teacher.|see her aunt 是“看望阿姨”。
     How is she going there?|By train.|By plane.|By bus.|By ship.|take a train 是“坐火车”。
     How long is the trip?|Three hours.|Three days.|Two hours.|One hour.|It takes three hours.
     What is she going to buy?|A comic book.|A mooncake.|A ticket for her aunt.|A dictionary.|buy a comic book 是“买一本漫画书”。`,
    `Hi, I'm Peter, your new pen pal from Australia. I'm twelve. I live on a farm with my family. I like reading stories and doing word puzzles. My father goes to work by car, but I go to school by bike. What are your hobbies? Write soon!
     Where is Peter from?|Australia.|China.|Canada.|The UK.|from Australia 是“来自澳大利亚”。
     What does Peter like?|Word puzzles.|Cooking.|Swimming.|Dancing.|doing word puzzles 是“猜字谜”。
     How does his father go to work?|By car.|By bike.|By bus.|On foot.|My father goes to work by car.
     What does Peter want to know?|Your hobbies.|Your age.|Your address.|Your school.|What are your hobbies? 问的是爱好。

     Sam is worried. His cat is ill and doesn't eat. Dad says, "Don't worry. Let's take it to the animal hospital." The doctor gives the cat some medicine. In the evening, the cat eats some fish. Now Sam is happy.
     Why is Sam worried?|His cat is ill.|He is late.|He is hungry.|He lost his book.|His cat is ill. 猫生病了。
     Who helps the cat?|The doctor.|The teacher.|The policeman.|The cook.|医生给猫开了药。
     What does the cat eat in the evening?|Some fish.|Some rice.|Some meat.|Nothing.|the cat eats some fish.
     How does Sam feel at last?|Happy.|Worried.|Angry.|Sad.|Now Sam is happy.

     Mr Wang is a reporter. He works very hard. He goes to work by subway at 7:30. He meets many people and writes about them. Sometimes he works at night. He is often tired, but he loves his job.
     What does Mr Wang do?|He's a reporter.|He's a pilot.|He's a coach.|He's a driver.|reporter 是“记者”。
     How does he go to work?|By subway.|By taxi.|On foot.|By bike.|by subway 是“坐地铁”。
     How does he often feel?|Tired.|Bored.|Angry.|Afraid.|He is often tired.
     Does he like his job?|Yes, he loves it.|No, he doesn't.|We don't know.|Only at night.|he loves his job.

     Are you angry? Take a deep breath and count to ten. Are you sad? Talk to a friend. Are you worried about a test? Make a plan and start early. Are you ill? See a doctor and drink more water.
     What should you do when you are angry?|Count to ten.|Shout.|Go to a party.|Eat candy.|count to ten 是“数到十”。
     Who can you talk to when you are sad?|A friend.|A doctor.|A driver.|Nobody.|Talk to a friend.
     What helps with a test?|A plan.|A film.|More sleep in class.|A new pen.|Make a plan and start early.
     What is the best title?|Look after your feelings|My best friend|How to cook|A sports day|全文讲情绪不好或不舒服时怎么办。`,
    `Last weekend, Lily went to the countryside with her parents. On Saturday they rode bikes and took photos. On Sunday it rained, so they stayed at the hotel and played chess. Lily was tired, but she had a good time.
     When did Lily go to the countryside?|Last weekend.|Last month.|Yesterday.|Last year.|Last weekend 是“上周末”。
     What did they do on Saturday?|Rode bikes.|Played chess.|Watched TV.|Went swimming.|rode 是 ride 的过去式。
     Why did they stay at the hotel?|It rained.|They were ill.|It was late.|It was too cold.|it rained, so… 因为下雨了。
     How was the weekend?|Good.|Bad.|Boring.|Sad.|had a good time 是“玩得很开心”。

     Blue whales are bigger than any other animals. A blue whale can be 30 metres long. That is longer than two buses. Giraffes are the tallest animals on land. Cheetahs run faster than cars in the city.
     Which animal is the biggest?|The blue whale.|The giraffe.|The cheetah.|The elephant.|蓝鲸比其他动物都大。
     How long can a blue whale be?|30 metres.|13 metres.|3 metres.|300 metres.|30 metres long 是“30 米长”。
     Which animal is the tallest on land?|The giraffe.|The blue whale.|The horse.|The cheetah.|Giraffes are the tallest 是“长颈鹿最高”。
     What is the cheetah good at?|Running.|Swimming.|Flying.|Singing.|Cheetahs run faster，猎豹跑得快。

     Jim is 1.65 metres tall. He is 48 kilograms. Tom is 1.60 metres tall, and he is 50 kilograms. Jim's shoes are size 38. Tom's shoes are size 37. Both boys love basketball.
     Who is taller?|Jim.|Tom.|They are the same.|We don't know.|1.65 米比 1.60 米高。
     Who is heavier?|Tom.|Jim.|They are the same.|We don't know.|50 公斤比 48 公斤重。
     Whose feet are bigger?|Jim's.|Tom's.|They are the same.|We don't know.|38 码比 37 码大。
     What do they both like?|Basketball.|Football.|Swimming.|Reading.|Both boys love basketball.

     Yesterday was a bad day for John. He got up late and missed the bus. He ran to school, but he fell and hurt his foot. Then it rained. His friend Mike took him to the school nurse. "You are a good friend," said John.
     Why did John miss the bus?|He got up late.|It rained.|He hurt his foot.|He was ill.|He got up late and missed the bus.
     What did he hurt?|His foot.|His hand.|His head.|His arm.|hurt his foot 是“伤了脚”。
     Who helped John?|Mike.|The driver.|His father.|Nobody.|Mike took him to the school nurse.
     What is the past form of "fall"?|fell|fall|falled|felt|fall 的过去式是 fell。`,
    `Ten years ago, my town was very small. There was only one road, and there weren't any tall buildings. People went to work by bike. Now there is a subway and a big library. I couldn't swim before, but now I swim in the new pool every week.
     How was the town ten years ago?|Small.|Big.|Busy.|Modern.|my town was very small.
     How did people go to work then?|By bike.|By subway.|By car.|On foot.|People went to work by bike.
     What is new in the town?|A subway.|A mountain.|A river.|A farm.|Now there is a subway.
     What can "I" do now?|Swim.|Drive.|Fly a plane.|Cook.|couldn't swim before, but now I swim.

     A farmer saw a rabbit run into a tree and die. He took it home and ate it. "That was easy!" he thought. The next day, he didn't work. He sat under the tree and waited. No rabbit came. Day after day he waited, and soon there was nothing in his field.
     What did the farmer do the next day?|He waited under the tree.|He worked in the field.|He bought a rabbit.|He cut the tree.|He sat under the tree and waited.
     How many rabbits came later?|None.|One.|Two.|Many.|No rabbit came. 一只也没来。
     What happened to his field?|Nothing grew there.|It was full of rice.|It was sold.|It was full of rabbits.|there was nothing in his field.
     Which Chinese story is this?|守株待兔|亡羊补牢|画蛇添足|井底之蛙|农夫在树下等兔子，是“守株待兔”。

     In 1969, the US sent Apollo 11 to the moon. Neil Armstrong was the first person to walk on the moon. In 2003, Yang Liwei went to space in Shenzhou 5. He was the first Chinese astronaut in space. Today, many children want to be astronauts.
     When did Yang Liwei go to space?|In 2003.|In 1969.|In 1999.|In 2013.|In 2003, Yang Liwei went to space.
     Who first walked on the moon?|Neil Armstrong.|Yang Liwei.|Apollo.|A child.|Neil Armstrong 是第一个在月球上行走的人。
     What was Yang Liwei's spaceship?|Shenzhou 5.|Apollo 11.|Shenzhou 11.|Apollo 5.|in Shenzhou 5 是“乘坐神舟五号”。
     What does "astronaut" mean?|宇航员|科学家|飞机|月球|astronaut 是“宇航员”。

     Long ago, a boy looked after sheep. He was bored, so he shouted, "Wolf! Wolf!" People ran to help, but there was no wolf. The boy laughed. He did it again the next day. On the third day, a real wolf came. He shouted, but nobody came.
     Why did the boy shout the first time?|He was bored.|He saw a wolf.|He was ill.|He was hungry.|He was bored，他觉得无聊。
     When did the real wolf come?|On the third day.|On the first day.|On the second day.|At night.|On the third day, a real wolf came.
     Why did nobody come at last?|They didn't believe him.|They were asleep.|They were afraid.|They were far away.|他撒过两次谎，没有人再相信他。
     What should we learn?|要诚实|要勇敢|要早起|要养羊|说谎会失去别人的信任。`,
  ],
}
