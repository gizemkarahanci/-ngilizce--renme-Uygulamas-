import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SCENARIOS, getScenario } from '../data/travel'
import { useProgress } from '../progress'
import Quiz, { QuizResult, type Miss } from '../components/Quiz'
import { SpeakButton } from '../components/ui'
import { speakSequence } from '../lib/speak'
import { pctOf } from '../lib/utils'
import type { Dialog } from '../types'

type Tab = 'dialogs' | 'say' | 'hear' | 'words' | 'tips' | 'quiz'

const TABS: { id: Tab; label: string }[] = [
  { id: 'dialogs', label: '💬 Diyaloglar' },
  { id: 'say', label: '🗣️ Söyleyeceklerin' },
  { id: 'hear', label: '👂 Duyacakların' },
  { id: 'words', label: '📚 Kelimeler' },
  { id: 'tips', label: '💡 İpuçları' },
  { id: 'quiz', label: '✏️ Test' },
]

function DialogView({ d }: { d: Dialog }) {
  const [showTr, setShowTr] = useState(true)
  const [rolePlay, setRolePlay] = useState(false)
  const [revealed, setRevealed] = useState<number[]>([])
  const [playing, setPlaying] = useState(-1)
  const stopRef = useRef<() => void>(() => {})

  useEffect(() => () => stopRef.current(), [])

  function playAll() {
    if (playing >= 0) { stopRef.current(); return }
    stopRef.current = speakSequence(d.lines.map((l) => l.en), setPlaying)
  }

  return (
    <div className="dialog">
      <div className="dialog-head">
        <h3>{d.title}</h3>
        <div className="dialog-cast">
          <span><b className="cast-av a">{d.roles.A.emoji}</b>{d.roles.A.name} <small>{d.roles.A.role}</small></span>
          <span><b className="cast-av b">{d.roles.B.emoji}</b>{d.roles.B.name} <small>{d.roles.B.role} (sen)</small></span>
        </div>
        <div className="row">
          <button className={`btn small ${playing >= 0 ? 'primary' : 'ghost'}`} onClick={playAll}>{playing >= 0 ? '⏹ Durdur' : '▶ Tümünü dinle'}</button>
          <label className="toggle"><input type="checkbox" checked={showTr} onChange={(e) => setShowTr(e.target.checked)} /><span>Türkçe</span></label>
          <label className="toggle"><input type="checkbox" checked={rolePlay} onChange={(e) => { setRolePlay(e.target.checked); setRevealed([]) }} /><span>Rol yap (senin repliklerini gizle)</span></label>
        </div>
      </div>
      <div className="bubbles">
        {d.lines.map((l, i) => {
          const p = d.roles[l.who]
          const hidden = rolePlay && l.who === 'B' && !revealed.includes(i)
          return (
            <div key={i} className={`line ${l.who === 'B' ? 'me' : 'them'} ${playing === i ? 'speaking' : ''}`} style={{ ['--d' as string]: `${i * 60}ms` }}>
              <span className="line-av">{p.emoji}</span>
              <div className="line-bubble" onClick={() => hidden && setRevealed([...revealed, i])}>
                <small className="line-name">{p.name}</small>
                {hidden ? (
                  <p className="line-hidden">🤔 Ne söylerdin? <span>{showTr ? `(${l.tr})` : ''}</span><br /><em>Görmek için dokun</em></p>
                ) : (
                  <>
                    <p className="line-en">{l.en}</p>
                    {showTr && <p className="line-tr">{l.tr}</p>}
                  </>
                )}
              </div>
              {!hidden && <SpeakButton text={l.en} size="sm" />}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function TravelScenarioPage() {
  const { id = '' } = useParams()
  const s = getScenario(id)
  const { state, saveScore } = useProgress()
  const [tab, setTab] = useState<Tab>('dialogs')
  const [quizKey, setQuizKey] = useState(0)
  const [result, setResult] = useState<{ correct: number; total: number; misses: Miss[] } | null>(null)

  useEffect(() => { setTab('dialogs'); setResult(null) }, [id])

  if (!s) {
    return (
      <div className="page empty">
        <h2>Durum bulunamadı</h2>
        <Link to="/seyahat" className="btn primary">Geri dön</Link>
      </div>
    )
  }

  const idx = SCENARIOS.findIndex((x) => x.id === s.id)
  const next = SCENARIOS[idx + 1]
  const accent = { ['--accent' as string]: s.color }

  return (
    <div className="page travel-page" style={accent}>
      <Link to="/seyahat" className="back">← Yurt dışında</Link>
      <header className="scene-hero">
        <div className="scene-art" aria-hidden="true">
          {s.scene.map((e, j) => <span key={j} className={`se se${j}`}>{e}</span>)}
        </div>
        <div className="scene-text">
          <span className="scene-badge">{s.emoji}</span>
          <h1>{s.title}</h1>
          <p className="scene-en" lang="en">{s.titleEn}</p>
          <p>{s.intro}</p>
          {state.travel[s.id] !== undefined && <span className="tag light">Test skorun: %{state.travel[s.id]}</span>}
        </div>
      </header>

      <div className="tabs scroll">
        {TABS.map((t) => (
          <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => { setTab(t.id); setResult(null) }}>{t.label}</button>
        ))}
      </div>

      {tab === 'dialogs' && s.dialogs.map((d, i) => <DialogView key={i} d={d} />)}

      {tab === 'say' && (
        <div className="phrase-grid">
          {s.phrases.map((p, i) => (
            <div key={i} className="phrase">
              <div>
                <p className="ph-en">{p.en}</p>
                <p className="ph-tr">{p.tr}</p>
                {p.note && <p className="ph-note">💡 {p.note}</p>}
              </div>
              <SpeakButton text={p.en} size="sm" />
            </div>
          ))}
        </div>
      )}

      {tab === 'hear' && (
        <div className="hear-list">
          {s.hear.map((h, i) => (
            <div key={i} className="hear">
              <div className="hear-q">
                <span className="hear-tag">Duyarsın</span>
                <div><p className="ph-en">{h.en}</p><p className="ph-tr">{h.tr}</p></div>
                <SpeakButton text={h.en} size="sm" />
              </div>
              <div className="hear-a">
                <span className="hear-tag you">Cevabın</span>
                <p className="ph-en">{h.reply}</p>
                <SpeakButton text={h.reply} size="sm" />
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'words' && (
        <div className="tword-grid">
          {s.words.map((w, i) => (
            <div key={i} className="tword">
              <span className="tw-emoji">{w.emoji}</span>
              <strong>{w.en}</strong>
              <span className="muted">{w.tr}</span>
              <SpeakButton text={w.en} size="sm" />
            </div>
          ))}
        </div>
      )}

      {tab === 'tips' && (
        <div className="tips-list">
          {s.tips.map((t, i) => <div key={i} className="tip"><span>{['💡', '🌍', '⚠️', '🙂', '💳', '🕐'][i % 6]}</span><p>{t}</p></div>)}
        </div>
      )}

      {tab === 'quiz' && (
        <div className="narrow-inner">
          {result ? (
            <QuizResult
              {...result}
              onRetry={() => { setResult(null); setQuizKey(quizKey + 1) }}
              doneLabel={next ? `Sonraki: ${next.title}` : 'Tüm durumlar'}
              onDone={() => { window.location.hash = next ? `#/seyahat/${next.id}` : '#/seyahat' }}
            />
          ) : (
            <Quiz
              key={quizKey}
              title={`${s.emoji} ${s.title}`}
              questions={s.quiz}
              onExit={() => setTab('dialogs')}
              onFinish={(correct, total, misses) => {
                saveScore('travel', s.id, pctOf(correct, total))
                setResult({ correct, total, misses })
              }}
            />
          )}
        </div>
      )}
    </div>
  )
}
