import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
const sherpa = createRequire(import.meta.url)('sherpa-onnx-node')
const dir = (p) => fileURLToPath(new URL(`./models/${p}`, import.meta.url))

export function createTts(threads = 4) {
  const m = dir('tts/kokoro-multi-lang-v1_1')
  return new sherpa.OfflineTts({
    model: {
      kokoro: {
        model: `${m}/model.onnx`, voices: `${m}/voices.bin`, tokens: `${m}/tokens.txt`,
        // 模型遇到词典里没有的词会直接跳过，缺的词补在 lexicon-extra.txt
        lexicon: `${fileURLToPath(new URL('./lexicon-extra.txt', import.meta.url))},${m}/lexicon-us-en.txt,${m}/lexicon-zh.txt`,
      },
      numThreads: threads, provider: 'cpu', debug: false,
    },
    maxNumSentences: 1,
  })
}

export function createAsr(threads = 2) {
  const m = dir('asr/sherpa-onnx-paraformer-zh-small-2024-03-09')
  const rec = new sherpa.OfflineRecognizer({
    featConfig: { sampleRate: 16000, featureDim: 80 },
    modelConfig: { paraformer: { model: `${m}/model.int8.onnx` }, tokens: `${m}/tokens.txt`, numThreads: threads, provider: 'cpu', debug: 0 },
  })
  return ({ samples, sampleRate }) => {
    const s = rec.createStream()
    s.acceptWaveform({ samples, sampleRate })
    rec.decode(s)
    return rec.getResult(s).text.replace(/\s/g, '')
  }
}
export const writeWave = sherpa.writeWave
