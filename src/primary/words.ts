import type { PrimaryGradeId } from '../lib/state'

/** 每个年级四组单词，一级一组，写成“英文:中文”，词组里的空格用下划线 */
export const WORDS: Record<PrimaryGradeId, string[]> = {
  p1: [
    'cat:猫 dog:狗 bird:鸟 fish:鱼 duck:鸭子 pig:猪 rabbit:兔子 tiger:老虎 panda:熊猫 monkey:猴子 bear:熊 elephant:大象 lion:狮子 frog:青蛙 bee:蜜蜂 cow:奶牛 horse:马 sheep:绵羊 hen:母鸡 mouse:老鼠',
    'red:红色 yellow:黄色 blue:蓝色 green:绿色 black:黑色 white:白色 one:一 two:二 three:三 four:四 five:五 ten:十 six:六 seven:七 eight:八 nine:九 purple:紫色 pink:粉色 brown:棕色 grey:灰色',
    'apple:苹果 banana:香蕉 orange:橙子 pear:梨 grape:葡萄 milk:牛奶 water:水 egg:鸡蛋 rice:米饭 cake:蛋糕 bread:面包 juice:果汁 peach:桃子 watermelon:西瓜 strawberry:草莓 cookie:饼干 ice_cream:冰淇淋 hamburger:汉堡 candy:糖果 carrot:胡萝卜',
    'book:书 pen:钢笔 pencil:铅笔 ruler:尺子 bag:书包 desk:书桌 chair:椅子 eye:眼睛 ear:耳朵 nose:鼻子 mouth:嘴巴 hand:手 eraser:橡皮 crayon:蜡笔 ball:球 kite:风筝 doll:洋娃娃 toy:玩具 key:钥匙 clock:时钟',
  ],
  p2: [
    'father:爸爸 mother:妈妈 brother:兄弟 sister:姐妹 grandma:奶奶 grandpa:爷爷 friend:朋友 teacher:老师 boy:男孩 girl:女孩 baby:婴儿 student:学生 man:男人 woman:女人 family:家庭 king:国王 queen:王后 name:名字 people:人们 classmate:同学',
    'sun:太阳 moon:月亮 star:星星 rain:雨 snow:雪 wind:风 cloud:云 tree:树 flower:花 grass:草 hot:热的 cold:冷的 sky:天空 sea:大海 rainbow:彩虹 leaf:树叶 storm:暴风雨 hill:小山 bright:明亮的 dark:黑暗的',
    'run:跑 jump:跳 swim:游泳 sing:唱歌 dance:跳舞 read:阅读 write:写 draw:画画 walk:走路 sleep:睡觉 eat:吃 drink:喝 fly:飞 climb:爬 listen:听 speak:说话 play:玩 smile:微笑 cry:哭 stop:停',
    'shirt:衬衫 coat:外套 dress:连衣裙 skirt:短裙 shoes:鞋子 socks:袜子 hat:帽子 gloves:手套 window:窗户 kitchen:厨房 garden:花园 school:学校 bed:床 sofa:沙发 lamp:台灯 phone:电话 box:盒子 cup:杯子 spoon:勺子 house:房子',
  ],
  p3: [
    'head:头 face:脸 arm:胳膊 leg:腿 foot:脚 hair:头发 tall:高的 short:矮的 thin:瘦的 fat:胖的 small:小的 big:大的 finger:手指 neck:脖子 knee:膝盖 shoulder:肩膀 tooth:牙齿 strong:强壮的 long:长的 cute:可爱的',
    'vegetable:蔬菜 tomato:西红柿 potato:土豆 carrot:胡萝卜 noodles:面条 meat:肉 chicken:鸡肉 soup:汤 tea:茶 candy:糖果 breakfast:早餐 dinner:晚餐 beef:牛肉 pork:猪肉 salad:沙拉 sandwich:三明治 coffee:咖啡 lunch:午餐 salt:盐 lemon:柠檬',
    'bus:公共汽车 car:小汽车 bike:自行车 train:火车 plane:飞机 ship:轮船 zoo:动物园 park:公园 farm:农场 library:图书馆 hospital:医院 shop:商店 taxi:出租车 subway:地铁 street:街道 bank:银行 hotel:酒店 station:车站 airport:机场 boat:小船',
    'Monday:星期一 Tuesday:星期二 Wednesday:星期三 Thursday:星期四 Friday:星期五 Saturday:星期六 Sunday:星期日 morning:早晨 afternoon:下午 evening:傍晚 today:今天 tomorrow:明天 night:夜晚 noon:中午 week:星期 month:月份 year:年 hour:小时 minute:分钟 weekend:周末',
  ],
  p4: [
    'classroom:教室 blackboard:黑板 computer:电脑 picture:图画 light:灯 door:门 wall:墙 floor:地板 playground:操场 office:办公室 gym:体育馆 canteen:食堂 chalk:粉笔 fan:风扇 notebook:笔记本 storybook:故事书 bell:铃 flag:旗子 bookcase:书柜 stairs:楼梯',
    'doctor:医生 nurse:护士 farmer:农民 driver:司机 cook:厨师 worker:工人 uncle:叔叔 aunt:阿姨 cousin:表兄弟姐妹 parents:父母 quiet:安静的 friendly:友好的 dancer:舞蹈演员 singer:歌手 writer:作家 artist:画家 player:运动员 engineer:工程师 visitor:访客 neighbour:邻居',
    'sunny:晴朗的 rainy:下雨的 cloudy:多云的 windy:有风的 snowy:下雪的 warm:温暖的 cool:凉爽的 weather:天气 umbrella:雨伞 sunglasses:太阳镜 world:世界 city:城市 foggy:有雾的 dry:干燥的 wet:潮湿的 thunder:雷 lightning:闪电 temperature:温度 country:国家 north:北方',
    'expensive:昂贵的 cheap:便宜的 pretty:漂亮的 clothes:衣服 trousers:长裤 sweater:毛衣 jacket:夹克 living_room:客厅 bedroom:卧室 bathroom:浴室 homework:作业 size:尺码 scarf:围巾 belt:腰带 boots:靴子 jeans:牛仔裤 fridge:冰箱 mirror:镜子 pocket:口袋 price:价格',
  ],
  p5: [
    'funny:滑稽的 kind:和蔼的 strict:严厉的 polite:有礼貌的 clever:聪明的 shy:害羞的 helpful:乐于助人的 hard-working:勤奋的 young:年轻的 old:年老的 delicious:美味的 healthy:健康的 brave:勇敢的 lazy:懒惰的 honest:诚实的 fresh:新鲜的 sweet:甜的 salty:咸的 sour:酸的 spicy:辣的',
    'January:一月 February:二月 March:三月 April:四月 May:五月 June:六月 July:七月 August:八月 September:九月 October:十月 November:十一月 December:十二月 calendar:日历 season:季节 holiday:假期 festival:节日 birthday:生日 date:日期 first:第一 second:第二',
    'sweep_the_floor:扫地 wash_the_dishes:洗碗 clean_the_room:打扫房间 water_the_flowers:浇花 cook_the_meal:做饭 make_the_bed:铺床 set_the_table:摆餐具 do_homework:做作业 play_football:踢足球 go_shopping:去购物 get_up:起床 take_photos:拍照 fly_kites:放风筝 pick_apples:摘苹果 plant_trees:种树 climb_mountains:爬山 play_chess:下棋 listen_to_music:听音乐 go_swimming:去游泳 ride_a_bike:骑自行车',
    'forest:森林 river:河流 lake:湖 mountain:山 bridge:桥 village:村庄 building:建筑物 nature:自然 spring:春天 summer:夏天 autumn:秋天 winter:冬天 island:岛屿 desert:沙漠 ocean:海洋 field:田野 path:小路 rock:岩石 sunrise:日出 sunset:日落',
  ],
  p6: [
    'science:科学 museum:博物馆 post_office:邮局 bookstore:书店 cinema:电影院 restaurant:餐馆 crossing:十字路口 turn_left:左转 turn_right:右转 go_straight:直走 traffic_light:交通信号灯 map:地图 corner:拐角 passenger:乘客 ticket:票 helmet:头盔 theatre:剧院 square:广场 pharmacy:药店 factory:工厂',
    'angry:生气的 afraid:害怕的 sad:难过的 worried:担心的 happy:高兴的 tired:疲倦的 excited:兴奋的 ill:生病的 see_a_doctor:看医生 do_exercise:做运动 deep_breath:深呼吸 medicine:药 lonely:孤独的 proud:自豪的 nervous:紧张的 bored:无聊的 surprised:惊讶的 fever:发烧 headache:头痛 toothache:牙痛',
    'scientist:科学家 pilot:飞行员 coach:教练 fisherman:渔民 postman:邮递员 businessman:商人 police_officer:警察 reporter:记者 hobby:爱好 dictionary:词典 magazine:杂志 postcard:明信片 lawyer:律师 actor:演员 dentist:牙医 astronaut:宇航员 stamp:邮票 novel:小说 newspaper:报纸 future:未来',
    'taller:更高的 shorter:更矮的 longer:更长的 stronger:更强壮的 heavier:更重的 yesterday:昨天 last_week:上周 stayed:停留 watched:观看 visited:拜访 dream:梦想 grandparents:祖父母 younger:更年轻的 faster:更快的 smaller:更小的 smarter:更聪明的 bought:购买 cleaned:打扫 travelled:旅行 camped:露营',
  ],
}

/** 有图片的单词 */
const PICTURES = 'apple🍎 banana🍌 watermelon🍉 grape🍇 strawberry🍓 egg🥚 bread🍞 carrot🥕 cat🐱 dog🐶 rabbit🐰 fish🐟 tiger🐯 elephant🐘 monkey🐵 pig🐷 frog🐸 lion🦁 panda🐼 bee🐝 car🚗 bus🚌 plane✈️ train🚂 ship🚢 bike🚲 sun☀️ moon🌙 star⭐ tree🌳 flower🌸 rainbow🌈 umbrella☂️ book📖 pencil✏️ clock⏰ shirt👕 ball⚽ key🔑 cake🎂 cookie🍪'.split(' ')
const DRAWN = 'cow kite house table river mountain'.split(' ')
const picture = new Map([...PICTURES.map((p) => { const word = p.match(/^[a-z]+/)![0]; return [word, p.slice(word.length)] as const }), ...DRAWN.map((d) => [d, d] as const), ['ice cream', '🍦'] as const])
export const pictureOf = (en: string) => picture.get(en)

export type Word = [en: string, zh: string]
export const wordsOf = (text: string) => text.trim().split(/\s+/).map((w) => w.replaceAll('_', ' ').split(':') as Word)
