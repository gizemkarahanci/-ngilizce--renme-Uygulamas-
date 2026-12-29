import { useEffect, useState } from 'react'
import type { Level, Word, WordCategory } from '../../types'
import { LEVEL_ORDER } from '../../types'

// Word lists are big, so each level is loaded on demand.
const loaders: Record<Level, () => Promise<WordCategory[]>> = {
  A1: () => import('./a1').then((m) => m.default),
  A2: () => import('./a2').then((m) => m.default),
  B1: () => import('./b1').then((m) => m.default),
  B2: () => Promise.all([import('./b2-part-a'), import('./b2-part-b')]).then(([a, b]) => [...a.default, ...b.default]),
  C1: () => Promise.all([import('./c1-part-a'), import('./c1-part-b')]).then(([a, b]) => [...a.default, ...b.default]),
}

export interface Category {
  id: string
  title: string
  emoji: string
  level: Level
  words: Word[]
}

const rawCache = new Map<Level, Promise<WordCategory[]>>()
const raw = (l: Level) => {
  if (!rawCache.has(l)) rawCache.set(l, loaders[l]())
  return rawCache.get(l)!
}

const cache = new Map<Level, Promise<Category[]>>()

// Lists were written per level and overlap in places, so a word is kept only
// at the lowest level (and first category) where it appears.
export function loadLevel(level: Level): Promise<Category[]> {
  if (!cache.has(level)) {
    const upTo = LEVEL_ORDER.slice(0, LEVEL_ORDER.indexOf(level) + 1)
    cache.set(
      level,
      Promise.all(upTo.map(raw)).then((lists) => {
        const seen = new Set<string>()
        let result: Category[] = []
        lists.forEach((cats, i) => {
          const out = cats.map((c) => ({
            id: c.id,
            title: c.title,
            emoji: c.emoji,
            level: upTo[i],
            words: c.words
              .filter(([en]) => {
                const k = en.toLowerCase()
                if (seen.has(k)) return false
                seen.add(k)
                return true
              })
              .map(([en, tr, type, example, exampleTr]) => ({ en, tr, type, example, exampleTr })),
          }))
          if (upTo[i] === level) result = out.filter((c) => c.words.length >= 5)
        })
        return result
      }),
    )
  }
  return cache.get(level)!
}

export const wordKey = (level: Level, en: string) => `${level}:${en}`

export function useLevelWords(level: Level) {
  const [data, setData] = useState<{ level: Level; cats: Category[] } | null>(null)
  useEffect(() => {
    let alive = true
    loadLevel(level).then((cats) => alive && setData({ level, cats }))
    return () => { alive = false }
  }, [level])
  return data?.level === level ? data.cats : null
}

// Categories of this level and all levels below it.
export function useWordsUpTo(level: Level) {
  const [data, setData] = useState<{ level: Level; cats: Category[] } | null>(null)
  useEffect(() => {
    let alive = true
    Promise.all(LEVEL_ORDER.slice(0, LEVEL_ORDER.indexOf(level) + 1).map(loadLevel))
      .then((lists) => alive && setData({ level, cats: lists.flat() }))
    return () => { alive = false }
  }, [level])
  return data?.level === level ? data.cats : null
}

export function useAllWords() {
  const [all, setAll] = useState<Record<Level, Category[]> | null>(null)
  useEffect(() => {
    let alive = true
    Promise.all(LEVEL_ORDER.map(loadLevel)).then((lists) => {
      if (alive) setAll(Object.fromEntries(LEVEL_ORDER.map((l, i) => [l, lists[i]])) as Record<Level, Category[]>)
    })
    return () => { alive = false }
  }, [])
  return all
}

export const LEVEL_COLORS: Record<Level, string> = {
  A1: '#12b981',
  A2: '#3b82f6',
  B1: '#8b5cf6',
  B2: '#f59e0b',
  C1: '#f43f5e',
}
