import { useEffect, useMemo, useRef, useState } from 'react'
import type { Word } from '../types'
import { sharesMeaning } from '../lib/meaning'
import { shuffle } from '../lib/utils'
import { useProgress } from '../progress'

const DURATION = 60

interface Props {
  words: Word[]
  onFinish: (correct: number, total: number) => void
  onExit: () => void
}

// True/false speed round: is this translation correct?
export default function SpeedRound({ words, onFinish, onExit }: Props) {
  const { addXp } = useProgress()
  const deck = useMemo(() => shuffle(words).map((w, i, arr) => {
    const honest = Math.random() < 0.5
    const other = arr[(i + 1 + Math.floor(Math.random() * (arr.length - 1))) % arr.length]
    return { w, shown: honest || sharesMeaning(other.tr, w.tr) ? w.tr : other.tr }
  }), [words])
  const [i, setI] = useState(0)
  const [left, setLeft] = useState(DURATION)
  const [correct, setCorrect] = useState(0)
  const [answered, setAnswered] = useState(0)
  const [flash, setFlash] = useState<'ok' | 'bad' | null>(null)
  const finished = useRef(false)

  useEffect(() => {
    const t = setInterval(() => setLeft((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if ((left <= 0 || i >= deck.length) && !finished.current) {
      finished.current = true
      onFinish(correct, Math.max(answered, 1))
    }
  }, [left, i, deck.length, correct, answered, onFinish])

  function answer(sayTrue: boolean) {
    if (left <= 0 || i >= deck.length) return
    const card = deck[i]
    const ok = (card.shown === card.w.tr) === sayTrue
    if (ok) { setCorrect((c) => c + 1); addXp(3) }
    setAnswered((a) => a + 1)
    setFlash(ok ? 'ok' : 'bad')
    setTimeout(() => setFlash(null), 250)
    setI(i + 1)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') answer(false)
      if (e.key === 'ArrowRight') answer(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const card = deck[Math.min(i, deck.length - 1)]

  return (
    <div className={`speed ${flash ?? ''}`}>
      <div className="quiz-top">
        <button className="icon-btn" onClick={onExit} aria-label="Çık">✕</button>
        <div className="bar timer"><div className="bar-fill" style={{ width: `${(left / DURATION) * 100}%` }} /></div>
        <span className="quiz-count">{left}s</span>
      </div>
      <div className="speed-score">✅ {correct} <span className="muted">/ {answered}</span></div>
      <div className="speed-card" key={i}>
        <h2>{card.w.en}</h2>
        <p className="speed-eq">=</p>
        <p className="speed-tr">{card.shown}</p>
      </div>
      <div className="speed-actions">
        <button className="btn danger big" onClick={() => answer(false)}>✗ Yanlış <kbd>←</kbd></button>
        <button className="btn success big" onClick={() => answer(true)}>✓ Doğru <kbd>→</kbd></button>
      </div>
    </div>
  )
}
