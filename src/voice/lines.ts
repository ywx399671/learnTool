/** 不随题目变化的台词。所有要念的话都从这里或 questions/ 里来，才能提前配好音 */
export const LINES = {
  hello: '你好呀，我是JOJO！我们一起来学习吧！',
  test: '你好呀，我是JOJO。',
  myStickers: '看看我的贴纸。',
  moreStickers: '再玩一关，就能得到新贴纸。',
  leave: '要回家吗？',
  rest: '玩了好一会儿啦，JOJO要睡觉了。我们看看远处，动一动身体，等会儿再玩。',
  rested: '休息好啦！我们接着玩吧！',
  age5: '五岁乐园到啦，今天想玩哪一个？',
  age6: '六岁乐园到啦，今天想玩哪一个？',
  countTogether: '我们一起数。',
}

export const stickerName = (name: string) => `这是${name}贴纸。`
export const stickerLine = (name: string) => `太棒了！送你一张${name}贴纸！`
