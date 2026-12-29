import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { LEVEL_COLORS, useWordsUpTo, wordKey } from '../data/words'
import { useProgress } from '../progress'
import Quiz, { QuizResult, type Miss } from '../components/Quiz'
import { Loading, SpeakButton } from '../components/ui'
import { vocabQuiz } from '../lib/quizgen'
import { pctOf } from '../lib/utils'
import { speak } from '../lib/speak'
import { LEVEL_ORDER, type Level } from '../types'

type Mode = 'cards' | 'list' | 'quiz' | 'result'

export default function CategoryPage() {
  const { level: lv = 'A1', cat = '' } = useParams()
  const level = (LEVEL_ORDER.includes(lv as Level) ? lv : 'A1') as Level
  const cats = useWordsUpTo(level)
  const category = cats?.find((c) => c.level === level && c.id === cat)
  const { isKnown, setKnown, saveScore } = useProgress()
  const [mode, setMode] = useState<Mode>('cards')
  const [onlyNew, setOnlyNew] = useState(false)
  const [pos, setPos] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [quizKey, setQuizKey] = useState(0)
  const [score, setScore] = useState<{ correct: number; total: number; misses: Miss[] }>({ correct: 0, total: 0, misses: [] })
  const [autoSpeak, setAutoSpeak] = useState(false)

  const cards = useMemo(() => {
    if (!category) return []
    // only re-filter when the toggle changes, so marking a card doesn't shift the deck under you
    return onlyNew ? category.words.filter((w) => !isKnown(wordKey(level, w.en))) : category.words
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, onlyNew])
  const questions = useMemo(
    () => (category ? vocabQuiz(category.words, category.words, Math.min(12, category.words.length), 'mixed', cats!.flatMap((c) => c.words)) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [category, quizKey],
  )

  const card = cards[pos]

  useEffect(() => {
    if (autoSpeak && card && mode === 'cards') speak(card.en)
  }, [card, autoSpeak, mode])

  function go(delta: number) {
    setFlipped(false)
    setPos((p) => Math.max(0, Math.min(cards.length, p + delta)))
  }

  function mark(known: boolean) {
    if (!card) return
    setKnown(wordKey(level, card.en), known)
    go(1)
  }

  useEffect(() => {
    if (mode !== 'cards') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ') { e.preventDefault(); setFlipped((f) => !f) }
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!cats) return <Loading />
  if (!category) {
    return (
      <div className="page empty">
        <h2>Kategori bulunamadı</h2>
        <Link to="/kelimeler" className="btn primary">Kelimelere dön</Link>
      </div>
    )
  }

  const accent = { ['--accent' as string]: LEVEL_COLORS[level] }
  const startQuiz = () => { setQuizKey(quizKey + 1); setMode('quiz') }
  const knownCount = category.words.filter((w) => isKnown(wordKey(level, w.en))).length

  if (mode === 'quiz') {
    return (
      <div className="page narrow" style={accent}>
        <Quiz
          key={quizKey}
          title={`${category.emoji} ${category.title} · ${level}`}
          questions={questions}
          onExit={() => setMode('cards')}
          onFinish={(correct, total, misses) => {
            setScore({ correct, total, misses })
            saveScore('activities', `cat:${level}:${category.id}`, pctOf(correct, total))
            setMode('result')
          }}
        />
      </div>
    )
  }

  if (mode === 'result') {
    return (
      <div className="page narrow" style={accent}>
        <QuizResult {...score} onRetry={startQuiz} doneLabel="Kartlara dön" onDone={() => setMode('cards')} />
      </div>
    )
  }

  return (
    <div className="page narrow" style={accent}>
      <Link to="/kelimeler" className="back">← Kelimeler · {level}</Link>
      <header className="deck-head">
        <span className="deck-emoji big">{category.emoji}</span>
        <div>
          <h1>{category.title}</h1>
          <p className="muted">{level} · {category.words.length} kelime · {knownCount} öğrenildi</p>
        </div>
        <button className="btn primary" onClick={startQuiz}>✏️ Test çöz</button>
      </header>

      <div className="row spread">
        <div className="tabs">
          <button className={mode === 'cards' ? 'active' : ''} onClick={() => setMode('cards')}>🃏 Kartlar</button>
          <button className={mode === 'list' ? 'active' : ''} onClick={() => setMode('list')}>📋 Liste</button>
        </div>
        {mode === 'cards' && (
          <div className="row">
            <label className="toggle">
              <input type="checkbox" checked={onlyNew} onChange={(e) => { setOnlyNew(e.target.checked); setPos(0); setFlipped(false) }} />
              <span>Sadece öğrenmediklerim</span>
            </label>
            <label className="toggle">
              <input type="checkbox" checked={autoSpeak} onChange={(e) => setAutoSpeak(e.target.checked)} />
              <span>Otomatik seslendir</span>
            </label>
          </div>
        )}
      </div>

      {mode === 'cards' && (
        card ? (
          <>
            <div className="card-counter">
              <div className="bar thin"><div className="bar-fill" style={{ width: `${((pos + 1) / cards.length) * 100}%` }} /></div>
              <span>{pos + 1} / {cards.length}</span>
            </div>
            <div className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(!flipped)} role="button" tabIndex={0}>
              <div className="fc-inner">
                <div className="fc-face fc-front">
                  {isKnown(wordKey(level, card.en)) && <span className="known-badge">✓ Biliyorum</span>}
                  <span className="tag">{card.type}</span>
                  <h2>{card.en}</h2>
                  <SpeakButton text={card.en} size="lg" />
                  <p className="fc-hint">Çevirmek için dokun · Boşluk tuşu</p>
                </div>
                <div className="fc-face fc-back">
                  <h2>{card.tr}</h2>
                  <p className="fc-ex">“{card.example}”</p>
                  <p className="fc-extr">{card.exampleTr}</p>
                  <SpeakButton text={card.example} label="Cümleyi dinle" />
                </div>
              </div>
            </div>
            <div className="fc-actions">
              <button className="icon-btn lg" onClick={() => go(-1)} disabled={pos === 0} aria-label="Önceki">←</button>
              <button className="btn ghost big" onClick={() => mark(false)}>🔁 Tekrar et</button>
              <button className="btn success big" onClick={() => mark(true)}>✓ Biliyorum</button>
              <button className="icon-btn lg" onClick={() => go(1)} aria-label="Sonraki">→</button>
            </div>
          </>
        ) : (
          <div className="deck-done">
            <div className="result-emoji">🎉</div>
            <h2>{cards.length === 0 ? 'Bu kategorideki tüm kelimeleri biliyorsun!' : 'Kategoriyi bitirdin!'}</h2>
            <p className="muted">Şimdi kendini test etmeye ne dersin?</p>
            <div className="row center">
              <button className="btn ghost" onClick={() => { setPos(0); setFlipped(false) }}>Baştan başla</button>
              <button className="btn primary" onClick={startQuiz}>Test çöz</button>
            </div>
          </div>
        )
      )}

      {mode === 'list' && (
        <ul className="word-list">
          {category.words.map((w) => {
            const key = wordKey(level, w.en)
            const known = isKnown(key)
            return (
              <li key={w.en} className={known ? 'known' : ''}>
                <div>
                  <p><strong>{w.en}</strong> <span className="tag">{w.type}</span> — {w.tr}</p>
                  <p className="muted">{w.example} <em>({w.exampleTr})</em></p>
                </div>
                <div className="row nowrap">
                  <SpeakButton text={w.en} size="sm" />
                  <button className={`check ${known ? 'on' : ''}`} onClick={() => setKnown(key, !known)} aria-label="Öğrendim olarak işaretle">
                    {known ? '✓' : ''}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
