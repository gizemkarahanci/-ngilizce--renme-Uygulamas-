import { Link } from 'react-router-dom'
import { SCENARIOS } from '../data/travel'
import { useProgress } from '../progress'
import { Stars } from '../components/ui'

export default function Travel() {
  const { state } = useProgress()
  const totalPhrases = SCENARIOS.reduce((n, s) => n + s.phrases.length + s.hear.length, 0)
  const totalDialogs = SCENARIOS.reduce((n, s) => n + s.dialogs.length, 0)

  return (
    <div className="page">
      <section className="travel-hero">
        <div className="th-text">
          <p className="eyebrow light">Yurt Dışında Hayatta Kal</p>
          <h1>Bavulunu hazırla,<br />İngilizcen hazır. ✈️</h1>
          <p>Havalimanından otele, restorandan eczaneye kadar yurt dışında karşılaşacağın her durum için hazır cümleler, duyacağın sorular ve gerçekçi diyaloglar.</p>
          <div className="th-stats">
            <span><strong>{SCENARIOS.length}</strong> durum</span>
            <span><strong>{totalDialogs}</strong> diyalog</span>
            <span><strong>{totalPhrases}</strong> cümle</span>
          </div>
        </div>
        <div className="th-art" aria-hidden="true">
          <span className="globe">🌍</span>
          {['✈️', '🏨', '🍽️', '🚕', '🛍️', '💊', '🗺️', '🎫'].map((e, i) => (
            <span key={e} className="orbit" style={{ ['--i' as string]: i }}>{e}</span>
          ))}
        </div>
      </section>

      <div className="scenario-grid">
        {SCENARIOS.map((s, i) => (
          <Link key={s.id} to={`/seyahat/${s.id}`} className="scenario-card" style={{ ['--accent' as string]: s.color, ['--i' as string]: i }}>
            <div className="sc-scene">
              {s.scene.slice(0, 5).map((e, j) => <span key={j} className={`sc-e e${j}`}>{e}</span>)}
            </div>
            <div className="sc-body">
              <h3>{s.emoji} {s.title}</h3>
              <p className="muted" lang="en">{s.titleEn}</p>
              <div className="sc-foot">
                <span className="tag">{s.dialogs.length} diyalog · {s.phrases.length} cümle</span>
                <Stars pct={state.travel[s.id]} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
