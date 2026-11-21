import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { GRAMMAR, getTopic, isReady } from '../data/grammar'
import { useProgress } from '../progress'
import Quiz, { QuizResult, type Miss } from '../components/Quiz'
import { SpeakButton } from '../components/ui'
import { pctOf } from '../lib/utils'

type Mode = 'learn' | 'quiz' | 'result'

export default function GrammarLesson() {
  const { id = '' } = useParams()
  const topic = getTopic(id)
  const navigate = useNavigate()
  const { saveGrammar, state } = useProgress()
  const [mode, setMode] = useState<Mode>('learn')
  const [score, setScore] = useState<{ correct: number; total: number; misses: Miss[] }>({ correct: 0, total: 0, misses: [] })
  const [attempt, setAttempt] = useState(0)

  if (!topic || !isReady(topic)) {
    return (
      <div className="page empty">
        <h2>Bu konu henüz hazır değil</h2>
        <Link to="/gramer" className="btn primary">Gramer yolculuğuna dön</Link>
      </div>
    )
  }

  const ready = GRAMMAR.filter(isReady)
  const idx = ready.findIndex((t) => t.id === topic.id)
  const next = ready[idx + 1]
  const prev = ready[idx - 1]
  const best = state.grammar[topic.id]?.best
  const startQuiz = () => { setAttempt(attempt + 1); setMode('quiz') }

  if (mode === 'quiz') {
    return (
      <div className="page narrow">
        <Quiz
          key={attempt}
          title={`${topic.level} · ${topic.titleEn}`}
          questions={topic.questions!}
          onExit={() => setMode('learn')}
          onFinish={(correct, total, misses) => {
            setScore({ correct, total, misses })
            saveGrammar(topic.id, pctOf(correct, total))
            setMode('result')
          }}
        />
      </div>
    )
  }

  if (mode === 'result') {
    return (
      <div className="page narrow">
        <QuizResult
          {...score}
          onRetry={startQuiz}
          doneLabel={next ? 'Sonraki konu →' : 'Gramer yolculuğu'}
          onDone={() => {
            setMode('learn')
            navigate(next ? `/gramer/${next.id}` : '/gramer')
          }}
        />
      </div>
    )
  }

  return (
    <div className="page lesson-page">
      <Link to="/gramer" className="back">← Gramer yolculuğu</Link>
      <header className={`lesson-head lv-${topic.level}`}>
        <div className="lh-top">
          <span className="level-badge">{topic.level}</span>
          {best !== undefined && <span className="lh-best">En iyi skorun: %{best}</span>}
        </div>
        <h1>{topic.titleEn}</h1>
        <p className="lesson-tr">{topic.title}</p>
        <p>{topic.summary}</p>
        <div className="lh-meta">
          <span>📖 {topic.sections!.length} bölüm</span>
          <span>✏️ {topic.questions!.length} soru</span>
          {topic.mistakes?.length ? <span>⚠️ {topic.mistakes.length} sık hata</span> : null}
        </div>
      </header>

      <div className="lesson-layout">
        <aside className="lesson-toc">
          <p className="eyebrow">Bu derste</p>
          {topic.keyPoints?.length ? <a href={`#/gramer/${topic.id}`} onClick={(e) => { e.preventDefault(); document.getElementById('kp')?.scrollIntoView({ behavior: 'smooth' }) }}>⭐ Özet</a> : null}
          {topic.sections!.map((s, i) => (
            <a key={i} href={`#/gramer/${topic.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(`s${i}`)?.scrollIntoView({ behavior: 'smooth' }) }}>
              {i + 1}. {s.heading}
            </a>
          ))}
          {topic.mistakes?.length ? <a href={`#/gramer/${topic.id}`} onClick={(e) => { e.preventDefault(); document.getElementById('mistakes')?.scrollIntoView({ behavior: 'smooth' }) }}>⚠️ Sık hatalar</a> : null}
          <button className="btn primary full" onClick={startQuiz}>Teste başla</button>
        </aside>

        <div className="lesson-content">
          {topic.keyPoints?.length ? (
            <section id="kp" className="keypoints">
              <h2>⭐ Aklında olsun</h2>
              <ul>{topic.keyPoints.map((k, i) => <li key={i}>{k}</li>)}</ul>
            </section>
          ) : null}

          {topic.sections!.map((s, i) => (
            <section key={i} id={`s${i}`} className="lesson-section">
              <h2><span className="sec-num">{i + 1}</span>{s.heading}</h2>
              {s.text && s.text.split('\n').map((p, j) => <p key={j}>{p}</p>)}
              {s.table && (
                <div className="table-wrap">
                  <table>
                    <thead><tr>{s.table.head.map((h, j) => <th key={j}>{h}</th>)}</tr></thead>
                    <tbody>
                      {s.table.rows.map((r, j) => (
                        <tr key={j}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.examples && (
                <ul className="examples">
                  {s.examples.map((e, j) => (
                    <li key={j}>
                      <div>
                        <span className="ex-en">{e.en}</span>
                        <span className="ex-tr">{e.tr}</span>
                      </div>
                      <SpeakButton text={e.en} size="sm" />
                    </li>
                  ))}
                </ul>
              )}
              {s.tip && <div className="tip"><span>💡</span><p>{s.tip}</p></div>}
            </section>
          ))}

          {topic.mistakes?.length ? (
            <section id="mistakes" className="lesson-section mistakes">
              <h2><span className="sec-num warn">!</span>Türklerin sık yaptığı hatalar</h2>
              {topic.mistakes.map((m, i) => (
                <div key={i} className="mistake">
                  <p className="m-wrong">✗ {m.wrong}</p>
                  <p className="m-right">✓ {m.right}</p>
                  <p className="muted">{m.note}</p>
                </div>
              ))}
            </section>
          ) : null}

          <div className="lesson-cta">
            <div>
              <h3>Hazır mısın? 🚀</h3>
              <p className="muted">{topic.questions!.length} soruluk test. Her doğru cevap +10 XP. %60 ve üstü konuyu tamamlar.</p>
            </div>
            <button className="btn primary big" onClick={startQuiz}>Teste başla</button>
          </div>

          <div className="lesson-nav">
            {prev ? <Link to={`/gramer/${prev.id}`} className="ln-card"><small>← Önceki</small><strong>{prev.titleEn}</strong></Link> : <span />}
            {next ? <Link to={`/gramer/${next.id}`} className="ln-card right"><small>Sonraki →</small><strong>{next.titleEn}</strong></Link> : <span />}
          </div>
        </div>
      </div>
    </div>
  )
}
