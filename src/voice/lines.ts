/** 不随题目变化的台词。所有要念的话都从这里或 questions/ 里来，才能提前配好音 */
export const LINES = {
  hello: '你好呀，我是JOJO！我们一起来学习吧！',
  test: '你好呀，我是JOJO。',
  myStickers: '看看我的贴纸。',
  moreStickers: '再玩一关，就能得到新贴纸。',
  leave: '要回家吗？',
  rest: '玩了好一会儿啦，JOJO要睡觉了。我们看看远处，动一动身体，等会儿再玩。',
  rested: '休息好啦！我们接着玩吧！',
  countTogether: '我们一起数。',
}

/** 还没配音的台词，先用系统语音念；录好后并进 LINES，测试才会检查它们 */
export const LATER_LINES = {
  preschool: '学前乐园到啦，今天想玩哪一个？',
  primary: '小学乐园到啦，今天想学哪一个？',
  pet: '来看看你的宠物吧！',
  chooseEgg: '选一颗蛋，把它养大吧！',
  feed: '把果子送给它吃吧！',
  noFood: '果子吃完啦，再玩一关就有了。',
  petWait: '先把现在这只养大，再来领它。',
  grown: '它已经长成大明星啦！可以再领一颗蛋。',
  allGrown: '三只宠物都养大啦，你真了不起！',
}

export const petHatch = (name: string) => `蛋壳裂开啦！是${name}！`
export const petGrow = (name: string, stage: string) => `${name}长大啦，变成${stage}了！`
export const foodLine = (n: number) => `还有${n}个果子，送给你的宠物。`
export const repeatLine = (name: string, n: number) => `${name}贴纸你已经有啦，换成果子，一共${n}个！`
export const stickerName = (name: string) => `这是${name}贴纸。`
export const stickerLine = (name: string) => `太棒了！送你一张${name}贴纸！`
