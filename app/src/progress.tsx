import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useAuth } from './auth'

// Each user's progress is stored under its own key in this browser.
const keyFor = (userId: string) => `mk-progress-${userId}`

interface DayStats {
  xp: number
  lessons: number
  words: number
  activities: number
}

interface ProgressState {
  days: Record<string, DayStats> // 'YYYY-MM-DD'
  grammar: Record<string, { best: number; done: boolean }>
  known: string[] // `${level}:${en}`
  activities: Record<string, number> // `${kind}:${level}` -> best %
  travel: Record<string, number> // scenario id -> best %
  verbs: Record<string, number> // `${mode}:${level}` -> best %
}

const empty: ProgressState = { days: {}, grammar: {}, known: [], activities: {}, travel: {}, verbs: {} }
const emptyDay: DayStats = { xp: 0, lessons: 0, words: 0, activities: 0 }

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

function load(userId: string): ProgressState {
  try {
    const raw = localStorage.getItem(keyFor(userId))
    return raw ? { ...empty, ...JSON.parse(raw) } : empty
  } catch {
    return empty
  }
}

function calcStreak(days: Record<string, DayStats>) {
  const d = new Date()
  // today not started yet still keeps yesterday's streak alive
  if (!days[dayKey(d)]?.xp) d.setDate(d.getDate() - 1)
  let streak = 0
  while (days[dayKey(d)]?.xp) {
    streak++
    d.setDate(d.getDate() - 1)
  }
  return streak
}

type Bucket = 'activities' | 'travel' | 'verbs'

interface ProgressApi {
  state: ProgressState
  totalXp: number
  today: DayStats
  streak: number
  last7: { day: string; xp: number }[]
  addXp: (n: number) => void
  saveGrammar: (id: string, score: number) => void
  saveScore: (bucket: Bucket, key: string, score: number) => void
  setKnown: (key: string, known: boolean) => void
  isKnown: (key: string) => boolean
  reset: () => void
}

const Ctx = createContext<ProgressApi | null>(null)

function bumpDay(s: ProgressState, patch: Partial<DayStats>): ProgressState {
  const k = dayKey()
  const cur = s.days[k] ?? emptyDay
  const next = { ...cur }
  for (const [f, v] of Object.entries(patch) as [keyof DayStats, number][]) next[f] += v
  return { ...s, days: { ...s.days, [k]: next } }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const userId = user?.id ?? 'guest'
  const [state, setState] = useState<ProgressState>(() => load(userId))
  const [loadedFor, setLoadedFor] = useState(userId)

  // switch data when another user logs in
  if (loadedFor !== userId) {
    setLoadedFor(userId)
    setState(load(userId))
  }

  useEffect(() => {
    if (userId === 'guest') return
    try {
      localStorage.setItem(keyFor(userId), JSON.stringify(state))
    } catch {
      /* storage full or blocked: progress just won't persist */
    }
  }, [state, userId])

  const addXp = useCallback((n: number) => setState((s) => bumpDay(s, { xp: n })), [])

  const saveGrammar = useCallback((id: string, score: number) => {
    setState((s) => {
      const prev = s.grammar[id]
      const best = Math.max(prev?.best ?? 0, score)
      const next = { ...s, grammar: { ...s.grammar, [id]: { best, done: best >= 60 } } }
      return !prev?.done && best >= 60 ? bumpDay(next, { lessons: 1 }) : next
    })
  }, [])

  const saveScore = useCallback((bucket: Bucket, key: string, score: number) => {
    setState((s) => {
      const next = { ...s, [bucket]: { ...s[bucket], [key]: Math.max(s[bucket][key] ?? 0, score) } }
      return bucket === 'activities' ? bumpDay(next, { activities: 1 }) : next
    })
  }, [])

  const setKnown = useCallback((key: string, known: boolean) => {
    setState((s) => {
      const has = s.known.includes(key)
      if (known === has) return s
      const next = { ...s, known: known ? [...s.known, key] : s.known.filter((k) => k !== key) }
      return known ? bumpDay(next, { words: 1, xp: 2 }) : next
    })
  }, [])

  const api = useMemo<ProgressApi>(() => {
    const knownSet = new Set(state.known)
    const last7 = Array.from({ length: 7 }, (_, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (6 - i))
      return { day: d.toLocaleDateString('tr-TR', { weekday: 'short' }), xp: state.days[dayKey(d)]?.xp ?? 0 }
    })
    return {
      state,
      totalXp: Object.values(state.days).reduce((a, d) => a + d.xp, 0),
      today: state.days[dayKey()] ?? emptyDay,
      streak: calcStreak(state.days),
      last7,
      addXp,
      saveGrammar,
      saveScore,
      setKnown,
      isKnown: (k) => knownSet.has(k),
      reset: () => setState(empty),
    }
  }, [state, addXp, saveGrammar, saveScore, setKnown])

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useProgress() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}
