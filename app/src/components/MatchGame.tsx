import { useEffect, useMemo, useState } from 'react'
import type { Word } from '../types'
import { shuffle } from '../lib/utils'
import { useProgress } from '../progress'

const PAIRS = 6

interface Props {
  words: Word[] // all rounds, chunked by PAIRS
  onFinish: (correct: number, total: number) => void
  onExit: () => void
}

export default function MatchGame({ words, onFinish, onExit }: Props) {
  const { addXp } = useProgress()
  const rounds = useMemo(() => {
    const out: Word[][] = []
    for (let i = 0; i < words.length; i += PAIRS) out.push(words.slice(i, i + PAIRS))
    return out
  }, [words])
  const [round, setRound] = useState(0)
  const [left, setLeft] = useState<string | null>(null)
  const [right, setRight] = useState<string | null>(null)
  const [done, setDone] = useState<string[]>([])
  const [wrong, setWrong] = useState<string[]>([])
  const [mistakes, setMistakes] = useState(0)
  const [seconds, setSeconds] = useState(0)

  const cur = rounds[round]
  const lefts = useMemo(() => shuffle(cur.map((w) => w.en)), [cur])
  const rights = useMemo(() => shuffle(cur.map((w) => w.tr)), [cur])

  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (!left || !right) return
    const ok = cur.some((w) => w.en === left && w.tr === right)
    if (ok) {
      setDone((d) => [...d, left])
      addXp(5)
      setLeft(null)
      setRight(null)
    } else {
      setMistakes((m) => m + 1)
      setWrong([left, right])
      const t = setTimeout(() => { setWrong([]); setLeft(null); setRight(null) }, 600)
      return () => clearTimeout(t)
    }
  }, [left, right, cur, addXp])

  useEffect(() => {
    if (done.length !== cur.length) return
    const t = setTimeout(() => {
      if (round + 1 < rounds.length) {
        setRound(round + 1)
        setDone([])
      } else {
        const total = words.length
        onFinish(Math.max(0, total - mistakes), total)
      }
    }, 500)
    return () => clearTimeout(t)
  }, [done, cur, round, rounds.length, words.length, mistakes, onFinish])

  const doneTr = new Set(cur.filter((w) => done.includes(w.en)).map((w) => w.tr))
  const progress = ((round * PAIRS + done.length) / words.length) * 100

  return (
    <div className="match">
      <div className="quiz-top">
        <button className="icon-btn" onClick={onExit} aria-label="Çık">✕</button>
        <div className="bar"><div className="bar-fill" style={{ width: `${progress}%` }} /></div>
        <span className="quiz-count">⏱ {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</span>
      </div>
      <div className="match-head">
        <h2>Eşleştir!</h2>
        <p className="muted">Tur {round + 1}/{rounds.length} · Hata: {mistakes}</p>
      </div>
      <div className="match-grid" key={round}>
        <div className="match-col">
          {lefts.map((en) => (
            <button
              key={en}
              className={`match-tile ${left === en ? 'sel' : ''} ${done.includes(en) ? 'done' : ''} ${wrong.includes(en) ? 'wrong' : ''}`}
              disabled={done.includes(en)}
              onClick={() => setLeft(en)}
            >{en}</button>
          ))}
        </div>
        <div className="match-col">
          {rights.map((tr) => (
            <button
              key={tr}
              className={`match-tile tr ${right === tr ? 'sel' : ''} ${doneTr.has(tr) ? 'done' : ''} ${wrong.includes(tr) ? 'wrong' : ''}`}
              disabled={doneTr.has(tr)}
              onClick={() => setRight(tr)}
            >{tr}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
