import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getActivity } from '../data/activities'
import { GRAMMAR_BY_LEVEL, isReady } from '../data/grammar'
import { useWordsUpTo } from '../data/words'
import { IRREGULAR, REGULAR } from '../data/verbs'
import { useProgress } from '../progress'
import Quiz, { QuizResult, type Miss } from '../components/Quiz'
import MatchGame from '../components/MatchGame'
import SpeedRound from '../components/SpeedRound'
import { Loading } from '../components/ui'
import { grammarQuiz, verbQuiz, vocabQuiz } from '../lib/quizgen'
import { distinctMeanings } from '../lib/meaning'
import { pctOf, sample, shuffle } from '../lib/utils'
import { LEVEL_ORDER, type Level, type Question } from '../types'

const verbsUpTo = (level: Level) => {
  const max = LEVEL_ORDER.indexOf(level)
  return [...IRREGULAR, ...REGULAR].filter((v) => LEVEL_ORDER.indexOf(v.level) <= max)
}

export default function ActivityRun() {
  const { kind = '', level: lv = 'A1' } = useParams()
  const level = (LEVEL_ORDER.includes(lv as Level) ? lv : 'A1') as Level
  const info = getActivity(kind)
  const navigate = useNavigate()
  const { saveScore } = useProgress()
  const cats = useWordsUpTo(level)
  const [run, setRun] = useState(0)
  const [result, setResult] = useState<{ correct: number; total: number; misses: Miss[] } | null>(null)

  const words = useMemo(() => cats?.filter((c) => c.level === level).flatMap((c) => c.words) ?? [], [cats, level])
  const known = useMemo(() => cats?.flatMap((c) => c.words) ?? [], [cats])
  const topics = GRAMMAR_BY_LEVEL[level].filter(isReady)

  const content = useMemo(() => {
    if (!info || !words.length) return null
    switch (info.kind) {
      case 'kelime-testi': return { questions: vocabQuiz(words, words, 15, 'mixed', known) }
      case 'yazim': return { questions: vocabQuiz(words, words, 12, 'spell', known) }
      case 'baglam': return { questions: vocabQuiz(words, words, 12, 'context', known) }
      case 'gramer-testi': return { questions: grammarQuiz(topics, 15) }
      case 'bosluk': return { questions: grammarQuiz(topics, 12, 'fill') }
      case 'cumle-kurma': return { questions: grammarQuiz(topics, 10, 'order') }
      case 'fiil-testi': return { questions: verbQuiz(verbsUpTo(level), 15) }
      case 'seviye-sinavi': {
        const qs: Question[] = [...grammarQuiz(topics, 12), ...vocabQuiz(words, words, 8, 'mixed', known), ...verbQuiz(verbsUpTo(level), 5)]
        return { questions: shuffle(qs) }
      }
      case 'eslestirme': return { words: distinctMeanings(shuffle(words)).slice(0, 18) }
      case 'hizli-tur': return { words: sample(words, 80) }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [info, words, run])

  if (!info) {
    return (
      <div className="page empty">
        <h2>Etkinlik bulunamadı</h2>
        <Link to="/etkinlikler" className="btn primary">Etkinliklere dön</Link>
      </div>
    )
  }
  if (!content) return <Loading text="Etkinlik hazırlanıyor…" />

  const exit = () => navigate('/etkinlikler')
  const finish = (correct: number, total: number, misses: Miss[] = []) => {
    saveScore('activities', `${info.kind}:${level}`, pctOf(correct, total))
    setResult({ correct, total, misses })
  }
  const retry = () => { setResult(null); setRun(run + 1) }
  const accent = { ['--accent' as string]: info.color }

  if (result) {
    const passed = info.kind === 'seviye-sinavi' && pctOf(result.correct, result.total) >= 70
    // Oyunların XP'si: eşleştirmede her eşleşme 5 (tüm çiftler eşleşince biter), hızlı turda her doğru 3
    const xp = info.kind === 'eslestirme' ? result.total * 5 : info.kind === 'hizli-tur' ? result.correct * 3 : undefined
    return (
      <div className="page narrow" style={accent}>
        {passed && (
          <div className={`badge-won lv-${level}`}>
            <span>🏅</span>
            <div><strong>{level} rozetini kazandın!</strong><p>Bu seviyenin sınavını başarıyla geçtin.</p></div>
          </div>
        )}
        {info.kind === 'hizli-tur' && <p className="center muted">60 saniyede {result.total} cevap, {result.correct} doğru.</p>}
        <QuizResult {...result} xp={xp} passMark={info.passMark ?? 60} onRetry={retry} doneLabel="Etkinliklere dön" onDone={exit} />
      </div>
    )
  }

  return (
    <div className="page narrow" style={accent}>
      {'questions' in content && content.questions ? (
        content.questions.length === 0 ? (
          <div className="empty"><h2>Bu seviye için henüz soru yok</h2><Link to="/etkinlikler" className="btn primary">Geri dön</Link></div>
        ) : (
          <Quiz key={run} title={`${info.icon} ${info.title} · ${level}`} questions={content.questions} onExit={exit} onFinish={finish} />
        )
      ) : info.kind === 'eslestirme' ? (
        <MatchGame key={run} words={content.words!} onExit={exit} onFinish={(c, t) => finish(c, t)} />
      ) : (
        <SpeedRound key={run} words={content.words!} onExit={exit} onFinish={(c, t) => finish(c, t)} />
      )}
    </div>
  )
}
