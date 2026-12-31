import { useEffect, useMemo, useRef, useState } from 'react'
import type { Question } from '../types'
import { useProgress } from '../progress'
import { norm, pctOf, shuffle, stars } from '../lib/utils'
import { speak } from '../lib/speak'

export const XP_PER_CORRECT = 10

export interface Miss {
  q: Question
  given: string
}

function correctText(q: Question) {
  if (q.type === 'choice') return q.answer
  if (q.type === 'fill') return q.answers[0]
  return q.words.join(' ')
}

function fullSentence(q: Question) {
  if (q.type === 'order') return q.words.join(' ')
  if (q.prompt.includes('___') && !q.prompt.startsWith('“')) return q.prompt.replace('___', correctText(q)).replace(/\s*\([^)]*\)/g, '')
  return null
}

type Fill = Extract<Question, { type: 'fill' }>

/** Boşluğa ne yazılacağını söyleyen satır. */
export function fillTask(q: Fill) {
  if (q.ask) return q.ask
  const many = q.answers.every((a) => a.includes(' ')) ? ' (birden fazla kelime)' : ''
  if (q.form) return `Parantezdeki kelimeyi cümleye uygun hale getirip yaz${many}`
  return `Eksik kelimeyi yaz${many}`
}

/** "enough" → "e _ _ _ _ _": ilk harf açık, kalan harfler çizgi. */
export function letterHint(answer: string) {
  const first = answer.search(/[a-z]/i)
  return [...answer].map((c, i) => (i !== first && /[a-z]/i.test(c) ? '_' : c === ' ' ? '\u00a0' : c)).join(' ')
}

interface Props {
  questions: Question[]
  onFinish: (correct: number, total: number, misses: Miss[]) => void
  onExit: () => void
  title?: string
}

export default function Quiz({ questions, onFinish, onExit, title }: Props) {
  const { addXp } = useProgress()
  const [index, setIndex] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [combo, setCombo] = useState(0)
  const [misses, setMisses] = useState<Miss[]>([])
  const [result, setResult] = useState<null | boolean>(null)
  const [choice, setChoice] = useState<string | null>(null)
  const [typed, setTyped] = useState('')
  const [picked, setPicked] = useState<number[]>([])
  const [showLetter, setShowLetter] = useState(false)
  const [showMeaning, setShowMeaning] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const q = questions[index]
  const bank = useMemo(() => (q.type === 'order' ? shuffle(q.words) : []), [q])

  // Yazım sorusunun ipucu zaten ilk harftir; parantezde yazan kelime de ikinci kez gösterilmez.
  const wordHint = q.type === 'fill' && q.hint && !q.hint.includes('·') && !q.prompt.includes(`(${q.hint})`) ? q.hint : null

  const canCheck =
    result === null &&
    ((q.type === 'choice' && choice !== null) ||
      (q.type === 'fill' && typed.trim() !== '') ||
      (q.type === 'order' && picked.length > 0))

  function check() {
    if (!canCheck) return
    let ok = false
    let given = ''
    if (q.type === 'choice') { ok = choice === q.answer; given = choice ?? '' }
    if (q.type === 'fill') { ok = q.answers.some((a) => norm(a) === norm(typed)); given = typed }
    if (q.type === 'order') {
      given = picked.map((i) => bank[i]).join(' ')
      ok = norm(given) === norm(q.words.join(' '))
    }
    setResult(ok)
    if (ok) {
      setCorrectCount((c) => c + 1)
      setCombo((c) => c + 1)
      addXp(XP_PER_CORRECT)
    } else {
      setCombo(0)
      setMisses((m) => [...m, { q, given }])
    }
  }

  function next() {
    if (index + 1 >= questions.length) {
      onFinish(correctCount, questions.length, misses)
      return
    }
    setIndex(index + 1)
    setResult(null)
    setChoice(null)
    setTyped('')
    setPicked([])
    setShowLetter(false)
    setShowMeaning(false)
  }

  // Keyboard: Enter = check / continue, 1-4 = pick option
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        if ((e.target as Element).closest?.('.quiz-top button, .help-btn')) return // ✕ veya ipucu düğmesi seçiliyken Enter o düğmeye basar
        e.preventDefault()
        if (result === null) check()
        else next()
      } else if (q.type === 'choice' && result === null && /^[1-9]$/.test(e.key) && !(e.target instanceof HTMLInputElement)) {
        const opt = q.options[Number(e.key) - 1]
        if (opt) setChoice(opt)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const progress = ((index + (result !== null ? 1 : 0)) / questions.length) * 100
  const sentence = result !== null ? fullSentence(q) : null

  return (
    <div className="quiz">
      <div className="quiz-top">
        <button className="icon-btn" onClick={onExit} aria-label="Testten çık">✕</button>
        <div className="bar"><div className="bar-fill" style={{ width: `${progress}%` }} /></div>
        <span className="quiz-count">{index + 1}/{questions.length}</span>
      </div>
      {title && <p className="quiz-title">{title}</p>}

      <div className="quiz-body" key={index}>
        <div className="quiz-kind-row">
          <p className="quiz-kind">
            {q.type === 'choice' && 'Doğru seçeneği işaretle'}
            {q.type === 'fill' && fillTask(q)}
            {q.type === 'order' && 'Cümleyi İngilizce kur'}
          </p>
          {combo >= 3 && <span className="combo">🔥 {combo} doğru üst üste!</span>}
        </div>

        {q.type === 'order' ? (
          <h2 className="quiz-prompt">“{q.prompt}”</h2>
        ) : (
          <h2 className="quiz-prompt">
            {q.prompt.split('___').map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && <span className="blank">{q.type === 'fill' ? typed || ' ' : choice ?? ' '}</span>}
              </span>
            ))}
          </h2>
        )}
        {q.type === 'fill' && (showMeaning || (result !== null && !q.explanation?.includes(q.tr ?? ''))) && (
          <>
            {q.tr && <p className="fill-tr"><b>Türkçesi:</b> {q.tr}</p>}
            {wordHint && <p className="hint">💡 {wordHint}</p>}
          </>
        )}

        {q.type === 'choice' && (
          <div className={`options ${q.options.every((o) => o.length < 18) ? 'grid2' : ''}`}>
            {q.options.map((opt, i) => {
              let cls = 'option'
              if (choice === opt) cls += ' selected'
              if (result !== null && opt === q.answer) cls += ' right'
              if (result === false && choice === opt) cls += ' wrong'
              return (
                <button key={opt} className={cls} disabled={result !== null} onClick={() => setChoice(opt)}>
                  <kbd>{i + 1}</kbd>
                  <span>{opt}</span>
                </button>
              )
            })}
          </div>
        )}

        {q.type === 'fill' && (
          <input
            className={`fill-input ${result === true ? 'right' : result === false ? 'wrong' : ''}`}
            ref={inputRef}
            autoFocus
            value={typed}
            disabled={result !== null}
            onChange={(e) => setTyped(e.target.value)}
            placeholder="Cevabını yaz…"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
          />
        )}
        {q.type === 'fill' && result === null && (
          <div className="help-row">
            {(q.tr || wordHint) && !showMeaning && <button className="btn ghost help-btn" onClick={() => { setShowMeaning(true); inputRef.current?.focus() }}>💡 {q.tr ? 'Türkçesini göster' : 'İpucu göster'}</button>}
            {showLetter
              ? <p className="letter-hint" role="status">{letterHint(q.answers[0])}</p>
              : <button className="btn ghost help-btn" onClick={() => { setShowLetter(true); inputRef.current?.focus() }}>🔤 İlk harfi göster</button>}
          </div>
        )}

        {q.type === 'order' && (
          <>
            <div className={`order-line ${result === true ? 'right' : result === false ? 'wrong' : ''}`}>
              {picked.length === 0 && <span className="muted">Kelimelere dokunarak cümleyi oluştur</span>}
              {picked.map((bi) => (
                <button key={bi} className="chip" disabled={result !== null} onClick={() => setPicked(picked.filter((p) => p !== bi))}>
                  {bank[bi]}
                </button>
              ))}
            </div>
            <div className="order-bank">
              {bank.map((w, bi) => (
                <button
                  key={bi}
                  className={`chip ${picked.includes(bi) ? 'used' : ''}`}
                  disabled={result !== null || picked.includes(bi)}
                  onClick={() => setPicked([...picked, bi])}
                >
                  {w}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className={`quiz-footer ${result === true ? 'ok' : result === false ? 'bad' : ''}`}>
        <div className="feedback">
          {result === true && <strong>🎉 Harika! +{XP_PER_CORRECT} XP</strong>}
          {result === false && <strong>Doğru cevap: {correctText(q)}</strong>}
          {result !== null && sentence && (
            <button className="say-line" onClick={() => speak(sentence)}>🔊 {sentence}</button>
          )}
          {result !== null && q.explanation && <p>{q.explanation}</p>}
        </div>
        {result === null ? (
          <button className="btn primary big" disabled={!canCheck} onClick={check}>Kontrol et</button>
        ) : (
          <button className="btn primary big" onClick={next}>{index + 1 >= questions.length ? 'Sonuçları gör' : 'Devam'}</button>
        )}
      </div>
    </div>
  )
}

export function QuizResult({ correct, total, misses, onRetry, onDone, doneLabel, passMark = 60, xp = correct * XP_PER_CORRECT }: {
  correct: number
  total: number
  misses: Miss[]
  onRetry: () => void
  onDone: () => void
  doneLabel: string
  passMark?: number
  xp?: number // gerçekte kazanılan XP; oyunlar soru başına 10'dan farklı XP verir
}) {
  const pct = pctOf(correct, total)
  const s = stars(pct)
  const msg = pct === 100 ? 'Kusursuz!' : pct >= 80 ? 'Çok iyi!' : pct >= passMark ? 'Geçtin!' : 'Biraz daha pratik'
  return (
    <div className="result">
      <div className="result-stars">
        {[1, 2, 3].map((i) => <span key={i} className={i <= s ? 'on' : ''} style={{ animationDelay: `${i * 0.15}s` }}>★</span>)}
      </div>
      <h2>{msg}</h2>
      <div className="result-score" style={{ ['--p' as string]: pct }}>
        <span>{pct}%</span>
      </div>
      <p className="muted">{total} sorudan {correct} doğru · +{xp} XP</p>
      {pct < passMark && <p className="muted">Tamamlamak için en az %{passMark} gerekiyor. Konuyu tekrar gözden geçirip yeniden dene.</p>}
      <div className="row center">
        <button className="btn ghost" onClick={onRetry}>↻ Tekrar dene</button>
        <button className="btn primary" onClick={onDone}>{doneLabel}</button>
      </div>

      {misses.length > 0 && (
        <div className="review">
          <h3>Hatalarını gözden geçir</h3>
          {misses.map((m, i) => (
            <div key={i} className="review-item">
              <p className="review-q">{m.q.prompt}</p>
              <p><span className="bad-text">Senin cevabın: {m.given || '—'}</span></p>
              <p><span className="good-text">Doğrusu: {correctText(m.q)}</span></p>
              {m.q.explanation && <p className="muted">{m.q.explanation}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
