import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { LEVEL_COLORS, useLevelWords, wordKey } from '../data/words'
import { useProgress } from '../progress'
import { useAuth } from '../auth'
import { LevelTabs, Loading, Ring, SpeakButton } from '../components/ui'
import type { Level } from '../types'

const PALETTE = ['#6c4bff', '#f2547d', '#14b8a6', '#f59e0b', '#3b82f6', '#a855f7', '#10b981', '#ef4444', '#0ea5e9', '#ec4899']

export default function Vocabulary() {
  const { user } = useAuth()
  const { isKnown } = useProgress()
  const [level, setLevel] = useState<Level>(() => (sessionStorage.getItem('mk-vocab-level') as Level) || user!.level)
  const [query, setQuery] = useState('')
  const cats = useLevelWords(level)
  const choose = (l: Level) => { setLevel(l); setQuery(''); sessionStorage.setItem('mk-vocab-level', l) }

  const total = cats?.reduce((n, c) => n + c.words.length, 0) ?? 0
  const known = cats?.reduce((n, c) => n + c.words.filter((w) => isKnown(wordKey(level, w.en))).length, 0) ?? 0

  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr')
    if (q.length < 2 || !cats) return null
    return cats.flatMap((c) => c.words.filter((w) => w.en.toLowerCase().includes(q) || w.tr.toLocaleLowerCase('tr').includes(q)).map((w) => ({ w, c }))).slice(0, 60)
  }, [query, cats])

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Kelimeler</p>
        <h1>Kelimeleri örneklerle öğren</h1>
        <p className="muted">Kategorini seç, kartları çevir, telaffuzu dinle ve kendini test et.</p>
      </header>

      <LevelTabs value={level} onChange={choose} />

      {!cats ? <Loading text="Kelimeler yükleniyor…" /> : (
        <>
          <section className={`level-banner lv-${level}`}>
            <span className="level-badge">{level}</span>
            <div className="lb-text">
              <h2>{total} kelime · {cats.length} kategori</h2>
              <p>{known} kelimeyi öğrendin. {total - known > 0 ? `${total - known} kelime seni bekliyor.` : 'Bu seviyeyi bitirdin! 🏆'}</p>
            </div>
            <Ring pct={total ? (known / total) * 100 : 0} size={78} stroke={8} color="#fff">
              <strong>{total ? Math.round((known / total) * 100) : 0}%</strong>
            </Ring>
          </section>

          <div className="search">
            <span>🔎</span>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`${level} kelimelerinde ara (İngilizce veya Türkçe)…`} />
            {query && <button className="icon-btn" onClick={() => setQuery('')} aria-label="Temizle">✕</button>}
          </div>

          {results ? (
            <ul className="word-list">
              {results.length === 0 && <p className="muted">Sonuç bulunamadı.</p>}
              {results.map(({ w, c }) => (
                <li key={c.id + w.en} style={{ ['--accent' as string]: LEVEL_COLORS[level] }}>
                  <div>
                    <p><strong>{w.en}</strong> <span className="tag">{w.type}</span> — {w.tr}</p>
                    <p className="muted">{w.example} <em>({w.exampleTr})</em></p>
                  </div>
                  <div className="row">
                    <SpeakButton text={w.en} size="sm" />
                    <Link to={`/kelimeler/${level}/${c.id}`} className="tag link">{c.emoji} {c.title}</Link>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="deck-grid">
              {cats.map((c, i) => {
                const k = c.words.filter((w) => isKnown(wordKey(level, w.en))).length
                const pct = Math.round((k / c.words.length) * 100)
                return (
                  <Link key={c.id} to={`/kelimeler/${level}/${c.id}`} className="deck-card" style={{ ['--accent' as string]: PALETTE[i % PALETTE.length], ['--i' as string]: i }}>
                    <div className="deck-top">
                      <span className="deck-emoji">{c.emoji}</span>
                      {pct === 100 ? <span className="level-chip done">✓ Tamam</span> : <span className="level-chip">{c.words.length} kelime</span>}
                    </div>
                    <h3>{c.title}</h3>
                    <p className="muted">{c.words.slice(0, 4).map((w) => w.en).join(', ')}…</p>
                    <div className="bar"><div className="bar-fill" style={{ width: `${pct}%` }} /></div>
                    <span className="deck-pct">{k}/{c.words.length} öğrenildi</span>
                  </Link>
                )
              })}
            </div>
          )}
        </>
      )}
    </div>
  )
}
