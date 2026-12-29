import type { Word } from '../types'

// "açık (renk), ışık" -> ["açık", "ışık"]
// Cached: each question compares its word with the whole word list.
const cache = new Map<string, string[]>()
export function senses(tr: string) {
  let s = cache.get(tr)
  if (!s) {
    s = tr.replace(/\([^)]*\)/g, '').split(/[,/]/).map((x) => x.trim().toLocaleLowerCase('tr')).filter(Boolean)
    cache.set(tr, s)
  }
  return s
}

const note = (tr: string) => (tr.match(/\([^)]*\)/g) ?? []).join()

export function sharesMeaning(a: string, b: string) {
  const other = senses(b)
  return senses(a).some((s) => other.includes(s))
}

// Can `other` be typed as the English for the Turkish shown for `w`? Stricter than sharesMeaning:
// "koca, eş" (husband) and "karı, eş" (wife) share a meaning but are not interchangeable.
export function isSynonym(w: Word, other: Word) {
  if (other.en.toLowerCase() === w.en.toLowerCase()) return false
  if ([w, other].some((x) => x.type === 'pron' || x.type === 'det')) return false // this / these, him / her
  if (note(w.tr) && note(w.tr) !== note(other.tr)) return false // "yemek (fiil)" is not "yemek"
  const a = senses(w.tr)
  const b = senses(other.tr)
  const kind = (x: Word) => (x.type === 'phrasal' ? 'verb' : x.type)
  return a.every((s) => b.includes(s)) || (a[0] === b[0] && kind(w) === kind(other))
}

// Keeps only words whose meanings don't overlap with an earlier word in the list.
export function distinctMeanings(words: Word[]) {
  const seen = new Set<string>()
  return words.filter((w) => {
    const s = senses(w.tr)
    if (s.some((x) => seen.has(x))) return false
    s.forEach((x) => seen.add(x))
    return true
  })
}
