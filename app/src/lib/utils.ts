export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const sample = <T,>(arr: T[], n: number) => shuffle(arr).slice(0, n)

export const norm = (s: string) =>
  s.toLowerCase().replace(/[’`]/g, "'").replace(/[.!?,;:]/g, '').replace(/\s+/g, ' ').trim()

export const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const pctOf = (correct: number, total: number) => (total ? Math.round((correct / total) * 100) : 0)

export const stars = (pct: number) => (pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0)
