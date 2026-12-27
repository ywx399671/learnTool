# 啾啾乐园

4–6 岁学前互动小游戏，网页应用（PWA），可以放到 iPad 主屏幕离线使用。没有账号、广告和后端，进度只存在设备本机。

## 内容

| 游戏 | 1 级 | 2 级 | 3 级 | 4 级 |
|---|---|---|---|---|
| 数一数 | 1–5，排成一行 | 2–5，散开摆放 | 5–10 | 10 以内加减，用实物表示 |
| 形状颜色 | 按颜色分 | 按形状分 | 颜色和形状都要对，3 个盒子 | 同左，4 个盒子 |
| 听音找图 | 2 选 1 | 3 选 1 | 4 选 1，配汉字 | 4 选 1，选项同类 |
| 找规律 | ABAB | ABAB，空格在中间 | AABB | ABC |

4–5 岁从 1 级开始，5–6 岁从 3 级开始。连对 3 题升一级，连错 2 题降一级，可在家长区关闭。

家长区：在首页右上角长按 2 秒，再答一道乘法题。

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
npm run build:single   # 生成 release/啾啾乐园.html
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
- `words.json`：听音找图的词语；同一 `group` 至少要有 4 个
- `pattern-sets.json`：找规律的图案，每组正好 3 个
- `shapes.json`：颜色；新增形状还要在 `src/games/ShapesGame.tsx` 里加图形
- `stickers.json`：贴纸

## 物品图片

物品用的是立体渲染图，放在 `src/pictures`，256×256 的 WebP，离线可用。来自微软的 [fluentui-emoji](https://github.com/microsoft/fluentui-emoji)，MIT 授权（见 `src/pictures/LICENSE.txt`）。

加了新 emoji 后，从该仓库的 `assets/名称/3D` 里取对应 PNG，转成 WebP，用 emoji 编码命名（🍎 是 `1f34e.webp`，不带 `fe0f`）。没有图片时会退回系统 emoji，`npm test` 会提示缺哪些。

背景、首页图案和火车头在 `src/ui/Scene.tsx`，都是代码画的矢量图。

## 配音

语音是提前生成的 AI 人声，存在 `src/voice`，不联网也能播放。播放不了时才用系统语音。

改了词语或台词后要补配音，否则那一句会退回系统语音（`npm test` 会提示缺哪些）。需要先准备一次：

1. 在 `tools/voice` 里运行 `npm install`。
2. 从 [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/releases) 下载两个模型并解压：`kokoro-multi-lang-v1_1` 放到 `tools/voice/models/tts`，`sherpa-onnx-paraformer-zh-small-2024-03-09` 放到 `tools/voice/models/asr`。

然后运行 `node tools/voice/make.mjs 声音编号`，它只补缺的句子，并用语音识别逐句核对；再运行 `node tools/voice/pack.mjs 声音编号 音调` 打包进应用。当前编号和音调见 `src/voice/clips.json`。

语音模型 Kokoro-82M-v1.1-zh 使用 Apache 2.0 授权。

换图标：改 `public/icon.svg` 后运行 `npm run icons`。
