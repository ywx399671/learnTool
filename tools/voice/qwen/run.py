# %% [markdown]
# # JOJO 乐园配音（千问·幼儿园老师）
# 1. 菜单“代码执行程序 → 更改运行时类型”，选 **T4 GPU**。
# 2. 从上到下依次运行。第 3 步是试听，**听着满意再运行第 4 步**。
# 3. 第 4 步中断了就从头再运行一遍，已经生成的会跳过。
# %%
# 第 1 步：准备。USE_DRIVE 为 True 时录音存到你的 Google 云端硬盘，断线也不会丢（会请求访问云端硬盘的权限）
USE_DRIVE = True
import base64, json, os, shutil, subprocess, sys, time
DATA = json.loads(base64.b64decode('@@DATA@@').decode('utf-8'))
subprocess.run([sys.executable, '-m', 'pip', 'install', '-q', 'qwen-tts==0.1.1'], check=True)
if USE_DRIVE:
    from google.colab import drive
    drive.mount('/content/drive')
    OUT = '/content/drive/MyDrive/JOJO配音'
else:
    OUT = '/content/JOJO配音'
# 每次重新做的笔记本用新文件夹，要重念的句子才不会被当成已完成
OUT += '/' + DATA['batch']
os.makedirs(OUT, exist_ok=True)
with open('/content/ref.wav', 'wb') as f:
    f.write(base64.b64decode(DATA['ref']))
print(f"共 {len(DATA['lines'])} 句，已有 {sum(os.path.exists(f'{OUT}/' + l['id'] + '.wav') for l in DATA['lines'])} 句")
# %%
# 第 2 步：载入模型（第一次要下载约 4.5 GB）
import numpy as np, soundfile as sf, torch
from qwen_tts import Qwen3TTSModel
assert torch.cuda.is_available(), '还没有选 GPU：请在“更改运行时类型”里选 T4 GPU，再从头运行'

def spoken(text):
    return text if text[-1] in '，。！？.,!?' else text + '。'

def speak(texts):
    langs = ['English' if t.isascii() else 'Chinese' for t in texts]
    # 每秒约 12.5 个单位；最长的一句约 12 秒，400 足够，也能防止念个没完
    wavs, rate = model.generate_voice_clone(text=[spoken(t) for t in texts], language=langs, voice_clone_prompt=prompt, non_streaming_mode=True, max_new_tokens=400)
    return [np.asarray(w, dtype=np.float32) for w in wavs], rate

# T4 不直接支持 bfloat16；半精度算出坏数时改用单精度
for dtype in ([torch.bfloat16] if torch.cuda.get_device_capability()[0] >= 8 else [torch.float16, torch.float32]):
    try:
        model = Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base', device_map='cuda:0', dtype=dtype, attn_implementation='sdpa')
        prompt = model.create_voice_clone_prompt(ref_audio='/content/ref.wav', ref_text=DATA['refText'])
        wavs, _ = speak(['数一数，有几个苹果？'])
        if np.isfinite(wavs[0]).all() and np.abs(wavs[0]).max() > 0.05:
            break
        raise RuntimeError('没有声音')
    except RuntimeError as e:
        print(dtype, '不能用：', e)
        model = None
        torch.cuda.empty_cache()
assert model is not None, '模型没有载入成功，请把上面的提示发给 Claude'
print('准备好了：', dtype)
# %%
# 第 3 步：试听最容易念坏的句子。满意的会直接用进全套
# 不满意的写进 AGAIN 再运行这一步，例如 AGAIN = ['五', 'Where is the big cat?']
AGAIN = []
from IPython.display import Audio, display
todo = [l for l in DATA['trial'] if l['text'] in AGAIN or not os.path.exists(f"{OUT}/{l['id']}.wav")]
for start in range(0, len(todo), 8):
    part = todo[start:start + 8]
    wavs, rate = speak([l['text'] for l in part])
    for l, w in zip(part, wavs):
        sf.write(f"{OUT}/{l['id']}.wav", w, rate, subtype='PCM_16')
for l in DATA['trial']:
    print(l['text'])
    display(Audio(f"{OUT}/{l['id']}.wav"))
# %%
# 第 4 步：全套生成。长短差不多的放在一起，每批 16 句
def doubtful(text, seconds):
    size = len(text.split()) * 1.6 if text.isascii() else sum('\u4e00' <= c <= '\u9fff' for c in text)
    return seconds < 0.12 * size or seconds > 1.5 + 0.55 * size

todo = [l for l in DATA['lines'] if not os.path.exists(f"{OUT}/{l['id']}.wav")]
todo.sort(key=lambda l: len(l['text']))
tries, made, total, size, began = {}, 0, len(todo), 16, time.time()
while todo:
    part, todo = todo[:size], todo[size:]
    try:
        wavs, rate = speak([l['text'] for l in part])
    except torch.cuda.OutOfMemoryError:
        if size == 1:
            raise
        torch.cuda.empty_cache()
        size, todo = max(1, size // 2), part + todo
        print('显存不够，改成每批', size, '句')
        continue
    for l, w in zip(part, wavs):
        tries[l['id']] = tries.get(l['id'], 0) + 1
        # 太短或太长多半是漏字或念个没完，重来，最多三次
        if doubtful(l['text'], len(w) / rate) and tries[l['id']] < 3:
            todo.append(l)
            continue
        sf.write('/content/one.wav', w, rate, subtype='PCM_16')
        shutil.move('/content/one.wav', f"{OUT}/{l['id']}.wav")
        made += 1
    print(f'\r{made}/{total} 句，已用 {(time.time() - began) / 60:.0f} 分钟', end='')
print('\n全部生成好了')
# %%
# 第 5 步：打包下载。把下载的 zip 放到电脑的 tools/voice/wav 文件夹里
shutil.make_archive('/content/qwen-voice', 'zip', OUT)
from google.colab import files
files.download('/content/qwen-voice.zip')
