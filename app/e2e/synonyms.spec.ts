import { expect, test } from '@playwright/test'
import A1 from '../src/data/words/a1'
import A2 from '../src/data/words/a2'
import B1 from '../src/data/words/b1'
import B2A from '../src/data/words/b2-part-a'
import B2B from '../src/data/words/b2-part-b'
import C1A from '../src/data/words/c1-part-a'
import C1B from '../src/data/words/c1-part-b'
import { IRREGULAR, REGULAR } from '../src/data/verbs'
import { verbQuestion, vocabQuestion } from '../src/lib/quizgen'
import { distinctMeanings } from '../src/lib/meaning'
import type { Word, WordCategory } from '../src/types'

// Eşanlamlı kelimeler: doğru sayılabilecek bir cevap yanlış sayılmamalı.

const toWords = (cats: WordCategory[]): Word[] =>
  cats.flatMap((c) => c.words.map(([en, tr, type, example, exampleTr]) => ({ en, tr, type, example, exampleTr })))
const LEVELS: Record<string, Word[]> = { A1: toWords(A1), A2: toWords(A2), B1: toWords(B1), B2: toWords([...B2A, ...B2B]), C1: toWords([...C1A, ...C1B]) }
const a1 = (en: string) => LEVELS.A1.find((w) => w.en === en)!

// Uygulamadan bağımsız basit karşılaştırma: parantezler atılır, virgül ve / ile ayrılan anlamlar karşılaştırılır.
const meanings = (tr: string) => tr.replace(/\([^)]*\)/g, '').split(/[,/]/).map((s) => s.trim().toLocaleLowerCase('tr')).filter(Boolean)
const byEn = (words: Word[]) => {
  const map = new Map<string, Word[]>()
  for (const w of words) map.set(w.en, [...(map.get(w.en) ?? []), w])
  return map
}
const overlap = (a: string, b: string) => meanings(a).some((m) => meanings(b).includes(m))

const spellAnswers = (en: string) => {
  const q = vocabQuestion(a1(en), LEVELS.A1, 'spell')
  return q.type === 'fill' ? q.answers : []
}

for (const [level, words] of Object.entries(LEVELS)) {
  test(`şıklarda anlamı ortak kelime yok: ${level}`, () => {
    const bad: string[] = []
    const index = byEn(words)
    for (const w of words) {
      const trEn = vocabQuestion(w, words, 'tr-en')
      const enTr = vocabQuestion(w, words, 'en-tr')
      if (trEn.type !== 'choice' || enTr.type !== 'choice') throw new Error('şıklı soru bekleniyordu')
      for (const q of [trEn, enTr]) {
        if (!q.options.includes(q.answer) || new Set(q.options).size !== 4) bad.push(`4 farklı şık yok: ${w.en}`)
      }
      for (const o of trEn.options) if (o !== w.en && index.get(o)!.some((x) => overlap(x.tr, w.tr))) bad.push(`${w.en} / ${o}`)
      for (const o of enTr.options) if (o !== w.tr && overlap(o, w.tr)) bad.push(`${w.tr} / ${o}`)
    }
    expect(bad).toEqual([])
  })
}

test('fiil anlamı sorusunda anlamı ortak şık yok', () => {
  const verbs = [...IRREGULAR, ...REGULAR]
  const bad: string[] = []
  // yanlış şıklar rastgele seçildiği için her fiil 10 kez denenir
  for (const v of Array.from({ length: 10 }, () => verbs).flat()) {
    const q = verbQuestion(v, verbs, 'meaning')
    if (q.type !== 'choice') throw new Error('şıklı soru bekleniyordu')
    expect(q.options).toHaveLength(4)
    for (const o of q.options) if (o !== v.tr && overlap(o, v.tr)) bad.push(`${v.v1}: ${v.tr} / ${o}`)
  }
  expect(bad).toEqual([])
})

test('eşleştirme oyunu: aynı oyunda anlamı ortak iki kelime olmaz', () => {
  for (const words of Object.values(LEVELS)) {
    const picked = distinctMeanings(words)
    expect(picked.length).toBeGreaterThanOrEqual(18)
    const all = picked.flatMap((w) => [...new Set(meanings(w.tr))])
    expect(new Set(all).size).toBe(all.length)
  }
})

test('yazım: alt seviyedeki eşanlamlı da kabul edilir', () => {
  const w: Word = { en: 'unwell', tr: 'hasta', type: 'adj', example: '', exampleTr: '' }
  const q = vocabQuestion(w, [w], 'spell', [...LEVELS.A1, w])
  expect(q.type === 'fill' && q.answers).toEqual(['unwell', 'ill', 'sick'])
})

test('yazım: eşanlamlı kelime kabul edilir, asıl kelime ilk sırada kalır', () => {
  expect(spellAnswers('ill')).toEqual(['ill', 'sick'])
  expect(spellAnswers('sick')).toEqual(['sick', 'ill'])
  expect(spellAnswers('bye')).toContain('goodbye')
  expect(spellAnswers('goodbye')).toContain('bye')
  expect(spellAnswers('beautiful')).toContain('pretty')
})

test('yazım: yalnızca yan anlamı ortak olan kelime kabul edilmez', () => {
  expect(spellAnswers('husband')).not.toContain('wife') // koca, eş / karı, eş
  expect(spellAnswers('him')).not.toContain('her') // (erkek) / (kadın)
  expect(spellAnswers('in')).not.toContain('on')
  expect(spellAnswers('this')).not.toContain('these')
  expect(spellAnswers('eat')).not.toContain('food') // yemek (fiil)
})

test('yazım testi ekranda: "hoşça kal" için bye ve goodbye ikisi de doğru', async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }))
  // sabit "rastgele" sayı: karıştırma sırayı bozmaz, sorular listedeki ilk kelimelerden gelir
  await page.addInitScript(() => { Math.random = () => 0.999999 })
  await page.goto('/#/etkinlikler/yazim/A1')
  let tried = 0
  for (let i = 1; i <= 12; i++) {
    await expect(page.locator('.quiz-count')).toHaveText(`${i}/12`, { timeout: 20_000 })
    const prompt = await page.locator('.quiz-prompt').innerText()
    const other = prompt.includes('hoşça kal, güle güle') ? 'bye' : prompt.includes('hoşça kal') ? 'goodbye' : null
    await page.locator('.fill-input').fill(other ?? 'zzz')
    await page.getByRole('button', { name: 'Kontrol et', exact: true }).click()
    if (other) { tried++; await expect(page.locator('.quiz-footer')).toHaveClass(/ok/) }
    await page.locator('.quiz-footer .btn.primary').click()
  }
  expect(tried).toBe(2)
  await expect(page.locator('.result')).toContainText('12 sorudan 2 doğru')
})
