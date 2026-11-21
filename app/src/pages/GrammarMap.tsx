import { useState } from 'react'
import { Link } from 'react-router-dom'
import { GRAMMAR_BY_LEVEL, LEVELS, isReady } from '../data/grammar'
import { useProgress } from '../progress'
import { useAuth } from '../auth'
import { LevelTabs, Ring, Stars } from '../components/ui'
import { LEVEL_COLORS } from '../data/words'
import type { Level } from '../types'

export default function GrammarMap() {
  const { state } = useProgress()
  const { user } = useAuth()
  const [level, setLevel] = useState<Level>(() => (sessionStorage.getItem('mk-grammar-level') as Level) || user!.level)
  const choose = (l: Level) => { setLevel(l); sessionStorage.setItem('mk-grammar-level', l) }

  const info = LEVELS.find((l) => l.level === level)!
  const topics = GRAMMAR_BY_LEVEL[level]
  const done = topics.filter((t) => state.grammar[t.id]?.done).length
  const firstOpen = topics.findIndex((t) => isReady(t) && !state.grammar[t.id]?.done)

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Gramer Yolculuğu</p>
        <h1>Adım adım, baştan sona</h1>
        <p className="muted">Konuyu oku, örnekleri dinle, sık yapılan hataları gör, sonra testi çöz. %60 ve üstü konuyu tamamlar.</p>
      </header>

      <LevelTabs
        value={level}
        onChange={choose}
        extra={(l) => {
          const t = GRAMMAR_BY_LEVEL[l]
          return <small>{t.filter((x) => state.grammar[x.id]?.done).length}/{t.length}</small>
        }}
      />

      <section className={`level-banner lv-${level}`}>
        <div>
          <span className="level-badge">{level}</span>
        </div>
        <div className="lb-text">
          <h2>{info.emoji} {info.name}</h2>
          <p>{info.desc}</p>
        </div>
        <Ring pct={topics.length ? (done / topics.length) * 100 : 0} size={78} stroke={8} color="#fff">
          <strong>{done}</strong><span>/{topics.length}</span>
        </Ring>
      </section>

      <div className="topic-grid">
        {topics.map((t, i) => {
          const ready = isReady(t)
          const prog = state.grammar[t.id]
          const status = prog?.done ? 'done' : i === firstOpen ? 'next' : ready ? 'open' : 'soon'
          const inner = (
            <>
              <div className="tc-top">
                <span className="tc-num" style={{ background: status === 'done' ? undefined : LEVEL_COLORS[level] }}>
                  {prog?.done ? '✓' : i + 1}
                </span>
                {prog ? <Stars pct={prog.best} /> : status === 'next' ? <span className="tc-next">Sıradaki</span> : null}
              </div>
              <h3>{t.titleEn}</h3>
              <p className="tc-tr">{t.title}</p>
              <p className="tc-sum">{t.summary}</p>
              <div className="tc-foot">
                {ready ? <span>{t.questions!.length} soru</span> : <span className="node-soon">Yakında</span>}
                {prog && <span className="tc-best">En iyi %{prog.best}</span>}
              </div>
            </>
          )
          return ready ? (
            <Link key={t.id} to={`/gramer/${t.id}`} className={`topic-card ${status}`} style={{ ['--i' as string]: i }}>{inner}</Link>
          ) : (
            <div key={t.id} className={`topic-card ${status}`} style={{ ['--i' as string]: i }}>{inner}</div>
          )
        })}
      </div>
    </div>
  )
}
