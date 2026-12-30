// 千问配音要念的句子。文件名用句子内容算出来，加了新台词也不会错位
import { createHash } from 'node:crypto'
import { listClauses } from '../list-lines.mjs'

export const REF_TEXT = '这里有五个苹果，又来了两个，现在一共有几个？'
export const idOf = (key) => createHash('sha1').update(key).digest('hex').slice(0, 12)
export const allLines = async () => [...(await listClauses())].map(([key, text]) => ({ id: idOf(key), key, text }))

/** 最容易念坏的：单个数字、英文、多音字 */
export const TRIAL = [...'一二三四五六七八九十',
  'Where is the big cat', 'It is a small dog', '朝辞白帝彩云间', '一行白鹭上青天', '处处闻啼鸟', '哪一条彩带最长', '小狐狸在月亮上种了什么', '你好呀我是JOJO']
