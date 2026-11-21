import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ACTIVITIES, type ActivityInfo } from '../data/activities'
import { useProgress } from '../progress'
import { useAuth } from '../auth'
import { LevelTabs, Stars } from '../components/ui'
import type { Level } from '../types'
import { LEVEL_ORDER } from '../types'

const GROUPS: { id: ActivityInfo['group']; title: string; desc: string }[] = [
  { id: 'vocab', title: '🃏 Kelime Etkinlikleri', desc: 'Seçtiğin seviyenin kelimelerinden rastgele hazırlanır, her seferinde farklı.' },
  { id: 'grammar', title: '📘 Gramer Etkinlikleri', desc: 'Seviyedeki tüm gramer konularından karışık sorular.' },
  { id: 'verbs', title: '🔤 Fiil Halleri', desc: 'Düzensiz ve düzenli fiillerin V1 · V2 · V3 halleri.' },
]

export default function Activities() {
  const { user } = useAuth()
  const { state } = useProgress()
  const [level, setLevel] = useState<Level>(() => (sessionStorage.getItem('mk-act-level') as Level) || user!.level)
  const choose = (l: Level) => { setLevel(l); sessionStorage.setItem('mk-act-level', l) }
  const exam = ACTIVITIES.find((a) => a.group === 'exam')!
  const examBest = state.activities[`${exam.kind}:${level}`]
  const badges = LEVEL_ORDER.filter((l) => (state.activities[`seviye-sinavi:${l}`] ?? 0) >= 70)

  return (
    <div className="page">
      <header className="page-head act-head">
        <div>
          <p className="eyebrow">Etkinlikler</p>
          <h1>Oyna, test et, ustalaş</h1>
          <p className="muted">Seviyeni seç ve bir etkinlik başlat. En iyi skorların yıldız olarak kaydedilir.</p>
        </div>
        <div className="badges">
          {LEVEL_ORDER.map((l) => (
            <span key={l} className={`badge lv-${l} ${badges.includes(l) ? 'earned' : ''}`} title={badges.includes(l) ? `${l} rozeti kazanıldı` : `${l} seviye sınavını %70 ile geç`}>
              🏅<small>{l}</small>
            </span>
          ))}
        </div>
      </header>

      <LevelTabs value={level} onChange={choose} />

      <Link to={`/etkinlikler/${exam.kind}/${level}`} className={`exam-card lv-${level}`}>
        <div className="exam-icon">{exam.icon}</div>
        <div className="exam-text">
          <p className="eyebrow light">{level} Seviye Sınavı</p>
          <h2>{exam.title}</h2>
          <p>{exam.desc}</p>
        </div>
        <div className="exam-side">
          <Stars pct={examBest} />
          <span>{examBest !== undefined ? `En iyi: %${examBest}` : 'Henüz denemedin'}</span>
          <span className="btn light">Başla →</span>
        </div>
      </Link>

      {GROUPS.map((g) => (
        <section key={g.id} className="act-group">
          <h2 className="section-title">{g.title}</h2>
          <p className="muted">{g.desc}</p>
          <div className="act-grid">
            {ACTIVITIES.filter((a) => a.group === g.id).map((a, i) => {
              const best = state.activities[`${a.kind}:${level}`]
              return (
                <Link key={a.kind} to={`/etkinlikler/${a.kind}/${level}`} className="act-card" style={{ ['--accent' as string]: a.color, ['--i' as string]: i }}>
                  <span className="act-icon">{a.icon}</span>
                  <h3>{a.title}</h3>
                  <p>{a.desc}</p>
                  <div className="act-foot">
                    <span className="tag">{a.meta}</span>
                    <Stars pct={best} />
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
