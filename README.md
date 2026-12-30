# JOJO乐园

5–6 岁学前互动小游戏，网页应用（PWA），可以放到 iPad 主屏幕离线使用。没有账号、广告和后端，进度只存在设备本机。

## 内容

首页分 5 岁和 6 岁两个模块，内容各不相同，共 24 个游戏。每个游戏有 4 级难度，一关 5 题。

| 科目 | 5 岁 | 6 岁 |
|---|---|---|
| 数学 | 数一数（3–10）、比一比（多少、长短、高矮、大小、左右第几）、形状颜色 | 加减法（10 以内）、凑一凑（5、8、10 的组成）、数字火车（20 以内的顺序，两个、五个、十个地数） |
| 逻辑 | 找规律、找不同、谁不见了（记忆） | 图案数独（3×3、4×4）、图形推理、箭头指路（排好步骤再走，编程启蒙） |
| 语文诗词 | 听音找图（53 个词）、听故事（8 个）、学古诗（10 首） | 认汉字（48 个）、汉字魔法（反义词、量词、合成字）、读古诗（10 首） |
| 英语 | 英语单词（50 个）、颜色数字、大小形状 | 英语字母、拼单词、英语句子 |

- 古诗：一关学一首，先一句一句听读，再做看图、接下一句、排诗句的小题；按顺序换诗。
- 故事：一关听一个，先听完 5 段，再答 4 道题；答错会重听有答案的那一段。故事都是自己编的。
- 难度：都从 1 级开始，连对 3 题升一级，连错 2 题降一级，可在家长区关闭或手动选。
- 家长区：在首页右上角长按 2 秒，再答一道乘法题。

家长区的“每个游戏练什么”写了每个游戏的目标，和平时不用屏幕也能玩的办法。

科目划分参考了学习机常见的语文、英语、思维启蒙结构；内容按学前阶段控制，不提前教小学课程。

### 内容参考

- 教育部《3–6 岁儿童学习与发展指南》（[转载全文](https://www.chinanews.com.cn/edu/2012/10-15/4248631_5.shtml)）：比多少和长短、一一对应、规律、方位、听故事说大意。指南不主张用机械记忆让孩子过早识字，所以汉字都放在词语和图画里认，也没有加拼音课。
- [GCompris](https://gcompris.net/screenshots-en.html)（开源儿童教育软件）：只参考了比较数量、按指令走路、记忆、数的顺序这些玩法思路，没有使用它的代码和素材。
- 美国幼儿园数学标准（[华盛顿州版本](https://ospi.k12.wa.us/sites/default/files/2022-12/mathstandards_kindergarten.pdf)）：比较 10 以内的数、认识 11–19、十个十个地数。
- 古诗原文核对过 [chinese-poetry](https://github.com/chinese-poetry/chinese-poetry)、[维基文库](https://zh.wikisource.org)等公开来源；个别字有不同版本，以孩子的课本为准。

## 在电脑上运行

```
npm install
npm run dev        # 开发
npm test           # 单元测试
npm run build      # 构建到 dist
npm run preview    # 预览构建结果
```

## 单文件版（下载后双击就能玩）

```
npm run build:single   # 生成 release/JOJO乐园.html
```

整个应用都在这一个 HTML 里，不需要服务器和网络。适合电脑：用 Edge 或 Chrome 双击打开。

- 进度保存在当前浏览器里。移动文件、改名或换浏览器后可能看不到原来的进度，请先在家长区导出备份。
- iPad 的“文件”只会预览 HTML，据用户反馈不运行脚本，所以 iPad 请用下面的部署方式。

## 部署

`dist` 是纯静态文件，放到任何提供 **https** 的静态托管都可以，例如把 `dist` 文件夹上传到 Cloudflare Pages。放在子目录里也能用。

必须用 https：用局域网 http 地址在 iPad 上可以试玩，但不能离线。

## 装到 iPad

1. 用 Safari 打开部署后的网址。
2. 点分享按钮，选“添加到主屏幕”。
3. 从主屏幕图标打开一次，在家长区确认显示“离线可用”。

发布新版本后，联网打开应用，家长区会出现“更新到新版本”。

## 加题目

改 `src/data` 里的 JSON，然后重新构建：

- `count-items.json`：数数用的物品和量词
- `words.json`：听音找图、找不同的词语；同一 `group` 至少要有 6 个
- `pattern-sets.json`：找规律的图案，每组正好 3 个
- `shapes.json`：颜色；新增形状还要在 `src/ui/Shape.tsx` 里加图形
- `poems.json`：古诗，每首 4 句，`asks` 是看图题（5 岁 2 道，6 岁 1 道）
- `stories.json`：故事，每个 5 段、4 道题；`page` 是答案在第几段（从 0 数）
- `magic.json`：反义词、量词、合成字；`also` 是也说得通的量词，不会拿来当错误选项
- `goals.json`：家长区里每个游戏的说明
- `hanzi.json`：汉字；`set` 相同的字长得像，用来互相干扰
- `english.json`：英语单词、颜色、数字、形状、拼单词和句子用的词
- `stickers.json`：贴纸

## 画面

整体是游乐园：开始页和首页是乐园大门，5 岁是旋转木马，6 岁是摩天轮；四科是四个小摊。画法统一为平涂、少量颜色、厚底边，不用渐变和高光。

- 颜色：`src/ui/palette.ts` 和 `src/styles.css` 开头的变量，两处要一起改。每科一套颜色（`.tone-math` 等）。
- 大门、木马、摩天轮、彩旗：`src/ui/Park.tsx`；小摊上的玩具：`src/ui/Toys.tsx`；背景和火车头：`src/ui/Scene.tsx`；小鸡 JOJO：`src/ui/Bird.tsx`。
- 图标：改 `public/icon.svg` 后运行 `npm run icons`。

### 物品图片

放在 `src/pictures`，都是平面 SVG，离线可用。大部分来自微软的 [fluentui-emoji](https://github.com/microsoft/fluentui-emoji)，MIT 授权（见 `src/pictures/LICENSE.txt`）。

加了新 emoji 后，从该仓库的 `assets/名称/Flat` 里取对应 SVG，用 emoji 编码命名（🍎 是 `1f34e.svg`，不带 `fe0f`）。大白鹅、风筝、瀑布等没有合适 emoji 的，是自己画的，用英文名字引用。没有图片时会退回系统 emoji，`npm test` 会提示缺哪些。

### 字体

放在 `src/fonts`，只留了应用用到的字，都是 OFL 授权（许可文件在同一文件夹）：站酷快乐体用于中文标题和按钮，Baloo 2 用于数字和英文，霞鹜文楷国标版用于古诗、认字和词语。

加了新的文字后，`npm test` 会提示字体里缺哪些字。补字方法：

1. 在 `tools/fonts` 里运行 `npm install`。
2. 下载三个原始字体，放进同一个文件夹并改成这些名字：`ZCOOLKuaiLe.ttf`、`Baloo2.ttf`（[Google Fonts](https://github.com/google/fonts/tree/main/ofl)）和 `WenKaiGB.ttf`（[LXGW WenKai GB](https://github.com/lxgw/LxgwWenkaiGB/releases) 的 Medium）。
3. 运行 `node tools/fonts/make.mjs 字体文件夹`。

## 配音

语音是提前生成的 AI 人声，存在 `src/voice`，不联网也能播放。播放不了时才用系统语音。

改了词语或台词后要补配音，否则那一句会退回系统语音（`npm test` 会提示缺哪些）。核对录音需要先准备一次：

1. 在 `tools/voice` 里运行 `npm install`。
2. 从 [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/releases) 下载两个模型并解压：`kokoro-multi-lang-v1_1` 放到 `tools/voice/models/tts`，`sherpa-onnx-paraformer-zh-small-2024-03-09` 放到 `tools/voice/models/asr`。

现在用的是千问 Qwen3-TTS 1.7B（Apache 2.0 授权）设计的“幼儿园老师”，参考录音是 `tools/voice/qwen/ref.wav`。它需要显卡，所以在 Google Colab 的免费显卡上生成：

1. 运行 `node tools/voice/qwen/notebook.mjs`，得到 `release/千问配音.ipynb`。
2. 在 [Colab](https://colab.research.google.com) 上传这个笔记本，运行时类型选 T4 GPU，从上到下运行。先试听数字、英文和多音字，满意再生成全套。
3. 把下载的 `qwen-voice.zip` 放到 `tools/voice/wav`，运行 `node tools/voice/qwen/import.mjs` 逐句核对。没通过的句子，重复第 1 步就只重念它们；人工听过没问题的，用 `--ok` 记为通过。
4. 运行 `node tools/voice/pack.mjs qwen` 打包进应用。

识别查不出声调，古诗、认字和多音字要人工听一遍。

### 以前的声音（Kokoro）

不需要显卡，在本机就能生成。运行 `node tools/voice/make.mjs 声音编号`，它只补缺的句子，并用语音识别逐句核对；再运行 `node tools/voice/pack.mjs 声音编号 音调` 打包进应用。当前编号和音调见 `src/voice/clips.json`。

语音模型 Kokoro-82M-v1.1-zh 使用 Apache 2.0 授权。
