import { Link } from 'react-router-dom'
import { useAuth } from '../auth'
import { useProgress } from '../progress'
import { GRAMMAR, GRAMMAR_BY_LEVEL, LEVELS, isReady } from '../data/grammar'
import { LEVEL_COLORS, useAllWords, useLevelWords, wordKey } from '../data/words'
import { Ring, SpeakButton } from '../components/ui'
import { LEVEL_ORDER } from '../types'

function greeting() {
  const h = new Date().getHours()
  if (h < 6) return 'İyi geceler'
  if (h < 12) return 'Günaydın'
  if (h < 18) return 'İyi günler'
  return 'İyi akşamlar'
}

const SECTIONS = [
  { to: '/gramer', icon: '📘', title: 'Gramer', desc: 'A1–C1 tüm konular, anlatım + test', cls: 't-blue' },
  { to: '/kelimeler', icon: '🃏', title: 'Kelimeler', desc: 'Seviyelere göre binlerce kelime', cls: 't-green' },
  { to: '/fiiller', icon: '🔤', title: 'Fiil Halleri', desc: 'V1 · V2 · V3 tablosu ve testleri', cls: 't-amber' },
  { to: '/etkinlikler', icon: '🎯', title: 'Etkinlikler', desc: 'Oyunlar, testler, seviye sınavı', cls: 't-pink' },
  { to: '/seyahat', icon: '🌍', title: 'Yurt Dışında', desc: 'Diyaloglar ve hazır cümleler', cls: 't-teal' },
  { to: '/sohbet', icon: '💬', title: 'AI Sohbet', desc: 'Yaz, AI cevaplasın ve hatalarını düzeltsin', cls: 't-violet' },
]

export default function Home() {
  const { user } = useAuth()
  const { today, streak, totalXp, state, last7 } = useProgress()
  const allWords = useAllWords()
  const levelWords = useLevelWords(user!.level)
  const goal = user!.dailyGoal
  const goalPct = Math.min(100, Math.round((today.xp / goal) * 100))

  const ordered = [...GRAMMAR_BY_LEVEL[user!.level], ...GRAMMAR].filter(isReady)
  const nextTopic = ordered.find((t) => !state.grammar[t.id]?.done)

  const flat = levelWords?.flatMap((c) => c.words.map((w) => ({ ...w, cat: c }))) ?? []
  const wod = flat.length ? flat[Math.floor(Date.now() / 86_400_000) % flat.length] : null

  const quests = [
    { done: today.xp >= goal, text: `Günlük hedef: ${goal} XP`, sub: `${today.xp}/${goal}` },
    { done: today.lessons >= 1, text: 'Bir gramer konusunu tamamla', sub: `${today.lessons}/1` },
    { done: today.words >= 10, text: '10 yeni kelime öğren', sub: `${Math.min(today.words, 10)}/10` },
    { done: today.activities >= 2, text: '2 etkinlik bitir', sub: `${Math.min(today.activities, 2)}/2` },
  ]
  const maxXp = Math.max(goal, ...last7.map((d) => d.xp))
  const knownSet = new Set(state.known)

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">{greeting()}, {user!.name} {user!.avatar}</p>
          <h1>Bugün hangi sırrı<br />çözüyoruz?</h1>
          <p className="hero-sub">
            {today.xp >= goal ? 'Günlük hedefini tamamladın. Muhteşem! 🎉' : `Günlük hedefine ${goal - today.xp} XP kaldı.`}
          </p>
          <div className="row">
            {nextTopic && (
              <Link to={`/gramer/${nextTopic.id}`} className="btn light big">▶ Devam et: {nextTopic.titleEn}</Link>
            )}
            <Link to="/etkinlikler" className="btn glass big">🎯 Etkinlik çöz</Link>
          </div>
        </div>
        <div className="hero-ring">
          <Ring pct={goalPct} size={156} stroke={14} color="#fde68a">
            <strong>{today.xp}</strong>
            <span>/ {goal} XP</span>
          </Ring>
        </div>
        <div className="hero-blob b1" />
        <div className="hero-blob b2" />
        <div className="hero-blob b3" />
      </section>

      <section className="stats">
        <div className="stat-card"><span className="stat-icon s-fire">🔥</span><div><strong>{streak}</strong><span>günlük seri</span></div></div>
        <div className="stat-card"><span className="stat-icon s-bolt">⚡</span><div><strong>{totalXp}</strong><span>toplam XP</span></div></div>
        <div className="stat-card"><span className="stat-icon s-book">📘</span><div><strong>{Object.values(state.grammar).filter((g) => g.done).length}</strong><span>tamamlanan konu</span></div></div>
        <div className="stat-card"><span className="stat-icon s-card">🃏</span><div><strong>{state.known.length}</strong><span>öğrenilen kelime</span></div></div>
      </section>

      <section className="home-grid">
        <div className="card quests">
          <div className="card-head"><h3>🗓️ Bugünün görevleri</h3><span className="muted">{quests.filter((q) => q.done).length}/{quests.length}</span></div>
          <ul>
            {quests.map((q) => (
              <li key={q.text} className={q.done ? 'done' : ''}>
                <span className="q-check">{q.done ? '✓' : ''}</span>
                <span className="q-text">{q.text}</span>
                <span className="q-sub">{q.sub}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card week">
          <div className="card-head"><h3>📈 Son 7 gün</h3><span className="muted">{last7.reduce((a, d) => a + d.xp, 0)} XP</span></div>
          <div className="week-bars">
            {last7.map((d, i) => (
              <div key={i} className="week-col">
                <div className="week-bar-wrap">
                  <div className={`week-bar ${d.xp >= goal ? 'hit' : ''}`} style={{ height: `${Math.max(4, (d.xp / maxXp) * 100)}%` }} title={`${d.xp} XP`} />
                </div>
                <span>{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {wod && (
          <Link to={`/kelimeler/${user!.level}/${wod.cat.id}`} className="card wod">
            <div className="card-head"><p className="eyebrow">Günün kelimesi · {user!.level}</p><SpeakButton text={wod.en} /></div>
            <h2>{wod.en}</h2>
            <p className="wod-tr">{wod.tr} <span className="tag">{wod.type}</span></p>
            <p className="wod-ex">“{wod.example}”</p>
            <p className="muted">{wod.exampleTr}</p>
          </Link>
        )}
      </section>

      <h2 className="section-title">Keşfet</h2>
      <section className="tiles">
        {SECTIONS.map((s) => (
          <Link key={s.to} to={s.to} className={`tile ${s.cls}`}>
            <span className="tile-icon">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <span className="tile-arrow">→</span>
          </Link>
        ))}
      </section>

      <h2 className="section-title">Seviyelere göre ilerlemen</h2>
      <section className="level-progress">
        {LEVELS.map(({ level, name, emoji }) => {
          const topics = GRAMMAR_BY_LEVEL[level]
          const gDone = topics.filter((t) => state.grammar[t.id]?.done).length
          const words = allWords?.[level].flatMap((c) => c.words) ?? []
          const wKnown = words.filter((w) => knownSet.has(wordKey(level, w.en))).length
          const gPct = topics.length ? (gDone / topics.length) * 100 : 0
          const wPct = words.length ? (wKnown / words.length) * 100 : 0
          return (
            <div key={level} className={`lp-card lv-${level} ${level === user!.level ? 'current' : ''}`}>
              <div className="lp-head">
                <span className="level-badge sm">{level}</span>
                <div><strong>{name} {emoji}</strong>{level === user!.level && <small className="you">senin seviyen</small>}</div>
              </div>
              <div className="lp-row"><span>Gramer</span><div className="bar thin"><div className="bar-fill" style={{ width: `${gPct}%`, background: LEVEL_COLORS[level] }} /></div><small>{gDone}/{topics.length}</small></div>
              <div className="lp-row"><span>Kelime</span><div className="bar thin"><div className="bar-fill" style={{ width: `${wPct}%`, background: LEVEL_COLORS[level] }} /></div><small>{allWords ? `${wKnown}/${words.length}` : '…'}</small></div>
            </div>
          )
        })}
      </section>
      <p className="muted center small-note">{LEVEL_ORDER.length} seviye · {GRAMMAR.length} gramer konusu</p>
    </div>
  )
}
