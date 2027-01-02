import { useEffect, useRef, useState } from 'react'
import { GAMES, GOALS, GRADES, STAGES, type GradeId } from '../games'
import { installUpdate, IS_SINGLE_FILE, usePwaStatus } from '../lib/pwa'
import { unlockAudio } from '../lib/audio'
import { sfx } from '../lib/sfx'
import { onVoicesChanged, say, stopSpeaking, voiceSource } from '../lib/speech'
import { dayKey, looksLikeBackup, restRemaining, SESSION_OPTIONS, type Level } from '../lib/state'
import {
  changeSettings, endRest, getState, isStorageOk, replaceState, resetProgress, setLevel, useAppState,
} from '../lib/store'
import { LINES } from '../voice/lines'

function Segmented<T extends string | number>({ label, value, options, onChange }: {
  label: string; value: T; options: readonly { value: T; text: string }[]; onChange: (v: T) => void
}) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>{o.text}</button>
      ))}
    </div>
  )
}

function Switch({ label, note, checked, onChange }: { label: string; note?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="row">
      <span>{label}{note && <small>{note}</small>}</span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  )
}

const VOICE_TEXT = {
  clips: ['内置 AI 人声', '提前配好的录音，不需要联网'],
  system: ['正在使用系统语音', '内置人声没有加载成功，重新打开应用再试一次'],
  none: ['没有可用的语音', '题目会显示成文字；请重新打开应用再试一次'],
}

async function exportBackup(): Promise<string> {
  const name = `JOJO乐园备份-${dayKey(new Date())}.json`
  const file = new File([JSON.stringify(getState(), null, 2)], name, { type: 'application/json' })
  // 主屏幕应用里下载不可靠，优先用系统分享面板存到“文件”
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return '备份已导出。'
    } catch (e) {
      if ((e as Error).name === 'AbortError') return ''
    }
  }
  const url = URL.createObjectURL(file)
  const a = Object.assign(document.createElement('a'), { href: url, download: name })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return '备份已开始下载。'
}

export function ParentScreen({ onBack, onInstall }: { onBack: () => void; onInstall: () => void }) {
  const state = useAppState()
  const pwa = usePwaStatus()
  const [voice, setVoice] = useState(voiceSource)
  const [message, setMessage] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)
  const picker = useRef<HTMLInputElement>(null)
  useEffect(() => {
    stopSpeaking()
    return onVoicesChanged(() => setVoice(voiceSource()))
  }, [])

  const { settings, games, usage } = state
  // 先看做题最多的年级
  const [gradeId, setGradeId] = useState<GradeId>(() => {
    const done = (g: (typeof GRADES)[number]) => g.subjects.flatMap((s) => s.games).reduce((n, id) => n + games[id].questions, 0)
    return GRADES.reduce((best, g) => (done(g) > done(best) ? g : best)).id
  })
  const grade = GRADES.find((g) => g.id === gradeId)!
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - i)
    return usage.days[dayKey(d)] ?? 0
  })
  const minutes = (seconds: number) => Math.round(seconds / 60)
  const resting = restRemaining(state, Date.now()) > 0

  const importBackup = async (file?: File) => {
    if (!file) return
    try {
      const raw: unknown = JSON.parse(await file.text())
      if (!looksLikeBackup(raw)) throw new Error('not a backup')
      replaceState(raw)
      setMessage('备份已导入。')
    } catch {
      setMessage('这个文件不是JOJO乐园的备份，进度没有改动。')
    }
  }

  return (
    <main className="screen parent">
      <header className="parent-bar"><h1>家长区</h1><button type="button" className="button is-main" onClick={onBack}>完成</button></header>

      {resting && (
        <div className="panel row"><span>正在休息中</span><button type="button" className="button" onClick={endRest}>提前结束休息</button></div>
      )}

      <section className="panel">
        <h2>练习情况</h2>
        <label className="row">
          <span>看哪个年级</span>
          <select value={gradeId} onChange={(e) => setGradeId(e.target.value as GradeId)}>
            {STAGES.map((s) => <optgroup key={s.id} label={s.name}>{s.grades.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</optgroup>)}
          </select>
        </label>
        <p>今天玩了 {minutes(week[0])} 分钟，近 7 天共 {minutes(week.reduce((a, b) => a + b, 0))} 分钟。</p>
        <table>
          <thead><tr><th>游戏</th><th>完成关数</th><th>做过的题</th><th>一次答对</th><th>当前难度</th></tr></thead>
          <tbody>
            {grade.subjects.flatMap((subject) => subject.games.map((id) => {
              const g = games[id]
              return (
                <tr key={id}>
                  <th scope="row">{GAMES[id].name}<small>{grade.name} · {subject.name}</small></th>
                  <td>{g.rounds}</td>
                  <td>{g.questions}</td>
                  <td>{g.questions ? `${Math.round((g.firstTry / g.questions) * 100)}%` : '还没玩'}</td>
                  <td>
                    {GAMES[id].makeRound ? '按顺序学' : (
                      <select aria-label={`${GAMES[id].name}难度`} value={g.level} onChange={(e) => setLevel(id, Number(e.target.value) as Level)}>
                        {[1, 2, 3, 4].map((l) => <option key={l} value={l}>{l} 级</option>)}
                      </select>
                    )}
                  </td>
                </tr>
              )
            }))}
          </tbody>
        </table>
      </section>

      <section className="panel">
        <h2>每个游戏练什么</h2>
        <p>屏幕上玩过的，平时再动手玩一玩，效果更好。点班级展开。</p>
        {GRADES.map((grade) => (
          <details key={grade.id} className="goals">
            <summary>{grade.name}</summary>
            <dl>
              {grade.subjects.flatMap((subject) => subject.games.map((id) => (
                <div key={id}><dt>{GAMES[id].name}<small>{subject.name}</small></dt><dd>{GOALS[id].skill}<small>平时这样玩：{GOALS[id].home}</small></dd></div>
              )))}
            </dl>
          </details>
        ))}
      </section>

      <section className="panel">
        <h2>难度和时长</h2>
        <Switch label="自动调整难度" note="连对 3 题升一级，连错 2 题降一级" checked={settings.autoLevel} onChange={(autoLevel) => changeSettings({ autoLevel })} />
        <div className="row">
          <span>玩多久提醒休息<small>玩完当前一关后休息 10 分钟</small></span>
          <Segmented label="玩多久提醒休息" value={settings.sessionMinutes} onChange={(sessionMinutes) => changeSettings({ sessionMinutes })}
            options={SESSION_OPTIONS.map((m) => ({ value: m, text: m ? `${m} 分` : '不提醒' }))} />
        </div>
      </section>

      <section className="panel">
        <h2>声音</h2>
        <Switch label="语音朗读" note="关闭后，题目会显示成文字" checked={settings.voice} onChange={(voice) => { stopSpeaking(); changeSettings({ voice }) }} />
        <Switch label="音效" checked={settings.sfx} onChange={(on) => changeSettings({ sfx: on })} />
        <div className="row">
          <span>
            {VOICE_TEXT[voice][0]}
            <small>{VOICE_TEXT[voice][1]}</small>
          </span>
          <button type="button" className="button" onClick={() => { unlockAudio(); sfx.right(); void say(LINES.test) }}>试听</button>
        </div>
      </section>

      <section className="panel">
        <h2>{IS_SINGLE_FILE ? '备份' : '备份和安装'}</h2>
        {!isStorageOk() && <p className="warning">这个浏览器不允许保存数据，关闭后进度会丢失。请不要用无痕浏览。</p>}
        <div className="row">
          {IS_SINGLE_FILE
            ? <span>单文件版<small>不需要联网。换新版本时，先导出进度，再到新文件里导入</small></span>
            : <span>{pwa.offlineReady ? '离线可用' : '还不能离线使用'}<small>{pwa.offlineReady ? '断网也能打开' : '请联网多停留一会儿；需要用 https 网址打开'}</small></span>}
          {pwa.updateReady
            ? <button type="button" className="button is-main" onClick={() => void installUpdate()}>更新到新版本</button>
            : !IS_SINGLE_FILE && <button type="button" className="button" onClick={onInstall}>安装方法</button>}
        </div>
        <div className="row">
          <span>进度备份<small>导入会覆盖这台设备上的进度</small></span>
          <span className="buttons">
            <button type="button" className="button" onClick={async () => setMessage(await exportBackup())}>导出</button>
            <button type="button" className="button" onClick={() => picker.current?.click()}>导入</button>
          </span>
          <input ref={picker} type="file" accept="application/json,.json" hidden
            onChange={(e) => { void importBackup(e.target.files?.[0]); e.target.value = '' }} />
        </div>
        <div className="row">
          <span>清空进度<small>删除练习记录、贴纸和宠物，保留设置，不能恢复</small></span>
          {confirmReset ? (
            <span className="buttons">
              <button type="button" className="button is-danger" onClick={() => { resetProgress(); setConfirmReset(false); setMessage('进度已清空。') }}>确定清空</button>
              <button type="button" className="button" onClick={() => setConfirmReset(false)}>取消</button>
            </span>
          ) : <button type="button" className="button" onClick={() => setConfirmReset(true)}>清空</button>}
        </div>
        <p role="status" className="message">{message}</p>
      </section>
    </main>
  )
}
