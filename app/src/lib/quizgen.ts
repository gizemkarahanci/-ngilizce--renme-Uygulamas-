import type { GrammarTopic, Question, Verb, Word } from '../types'
import { isSynonym, sharesMeaning } from './meaning'
import { escapeRe, sample, shuffle } from './utils'

const blankWord = (w: Word) => {
  const m = w.example.match(new RegExp(`\\b${escapeRe(w.en)}\\b`, 'i')) ?? w.example.match(new RegExp(escapeRe(w.en), 'i'))
  // Eşleşmenin kendi yeri kullanılır: "I have a dog" cümlesinde ilk "a" harfi "have" içindedir.
  return m ? { prompt: w.example.slice(0, m.index) + '___' + w.example.slice(m.index! + m[0].length), answer: m[0] } : null
}

export type VocabMode = 'mixed' | 'en-tr' | 'tr-en' | 'spell' | 'context'

function distractors(w: Word, pool: Word[], known: Word[], field: 'en' | 'tr') {
  // a word that shares a meaning would be a second right answer
  const wrong = (o: Word) => o.en !== w.en && !sharesMeaning(o.tr, w.tr)
  const rest = pool.filter(wrong)
  // prefer same part of speech so options look plausible
  const same = rest.filter((o) => o.type === w.type)
  const picked = new Set<string>()
  for (const o of [...shuffle(same), ...shuffle(rest), ...shuffle(known.filter(wrong))]) {
    picked.add(o[field])
    if (picked.size === 3) break
  }
  return [...picked]
}

// pool: where wrong options come from. known: every word the learner may know, searched for synonyms.
export function vocabQuestion(w: Word, pool: Word[], mode: Exclude<VocabMode, 'mixed'>, known: Word[] = pool): Question {
  if (mode === 'context') {
    const b = blankWord(w)
    if (b) return { type: 'fill', prompt: b.prompt, answers: [b.answer], hint: w.tr, tr: w.exampleTr, explanation: `${w.en} = ${w.tr} · ${w.exampleTr}` }
    mode = 'tr-en'
  }
  if (mode === 'spell') {
    return { type: 'fill', ask: 'Bu kelimenin İngilizcesini yaz', prompt: `“${w.tr}” → ___`, answers: [w.en, ...known.filter((o) => isSynonym(w, o)).map((o) => o.en)], hint: `${w.en[0]}${'·'.repeat(Math.max(0, w.en.length - 1))}`, explanation: w.example }
  }
  if (mode === 'tr-en') {
    return { type: 'choice', prompt: `“${w.tr}” kelimesinin İngilizcesi hangisi?`, options: shuffle([w.en, ...distractors(w, pool, known, 'en')]), answer: w.en, explanation: `${w.example} — ${w.exampleTr}` }
  }
  return { type: 'choice', prompt: `“${w.en}” ne demek?`, options: shuffle([w.tr, ...distractors(w, pool, known, 'tr')]), answer: w.tr, explanation: `${w.example} — ${w.exampleTr}` }
}

export function vocabQuiz(words: Word[], pool: Word[], n: number, mode: VocabMode = 'mixed', known: Word[] = pool): Question[] {
  const modes: Exclude<VocabMode, 'mixed'>[] = ['en-tr', 'tr-en', 'context', 'en-tr', 'tr-en', 'spell']
  return sample(words, n).map((w, i) => vocabQuestion(w, pool, mode === 'mixed' ? modes[i % modes.length] : mode, known))
}

export function grammarQuiz(topics: GrammarTopic[], n: number, only?: Question['type']): Question[] {
  const all = topics.flatMap((t) => (t.questions ?? []).map((q) => ({ ...q, explanation: `${t.titleEn}: ${q.explanation ?? ''}`.trim() })))
  const pool = only ? all.filter((q) => q.type === only) : all
  return sample(pool, n) as Question[]
}

const first = (s: string) => s.split('/')[0].trim()
const forms = (s: string) => s.split('/').map((x) => x.trim())

export type VerbMode = 'mixed' | 'v2' | 'v3' | 'meaning' | 'context'

export function verbQuestion(v: Verb, pool: Verb[], mode: Exclude<VerbMode, 'mixed'>): Question {
  if (mode === 'context') {
    const useV3 = Math.random() < 0.5
    const sentence = useV3 ? v.ex3 : v.ex2
    const target = first(useV3 ? v.v3 : v.v2)
    const m = sentence.match(new RegExp(`\\b${escapeRe(target)}\\b`, 'i'))
    if (m) {
      return {
        type: 'fill',
        prompt: sentence.replace(m[0], '___') + ` (${v.v1})`,
        answers: forms(useV3 ? v.v3 : v.v2),
        tr: useV3 ? v.ex3tr : v.ex2tr,
        ask: `“${v.v1}” fiilinin ${useV3 ? 'V3 (past participle)' : 'V2 (geçmiş zaman)'} halini yaz`,
        explanation: `${useV3 ? 'V3' : 'V2'}: ${v.v1} → ${useV3 ? v.v3 : v.v2}. ${useV3 ? v.ex3tr : v.ex2tr}`,
      }
    }
    mode = useV3 ? 'v3' : 'v2'
  }
  if (mode === 'meaning') {
    const opts = new Set([v.tr])
    for (const o of shuffle(pool)) { if (opts.size >= 4) break; if (!sharesMeaning(o.tr, v.tr)) opts.add(o.tr) }
    return { type: 'choice', prompt: `“${v.v1} – ${v.v2} – ${v.v3}” ne demek?`, options: shuffle([...opts]), answer: v.tr }
  }
  const field = mode
  const right = v[field]
  // plausible wrong forms: regularised form and other forms of the same verb
  const fake = v.v1.endsWith('e') ? `${v.v1}d` : `${v.v1}ed`
  const opts = new Set([right])
  for (const o of shuffle([fake, field === 'v2' ? v.v3 : v.v2, v.v1, ...pool.map((p) => p[field])])) {
    if (opts.size >= 4) break
    if (!forms(right).includes(o)) opts.add(o)
  }
  return {
    type: 'choice',
    prompt: `“${v.v1}” (${v.tr}) fiilinin ${field === 'v2' ? 'V2 (geçmiş zaman)' : 'V3 (past participle)'} hali hangisi?`,
    options: shuffle([...opts]),
    answer: right,
    explanation: `${v.v1} – ${v.v2} – ${v.v3}`,
  }
}

export function verbQuiz(verbs: Verb[], n: number, mode: VerbMode = 'mixed'): Question[] {
  const modes: Exclude<VerbMode, 'mixed'>[] = ['v2', 'context', 'v3', 'meaning', 'context']
  return sample(verbs, n).map((v, i) => verbQuestion(v, verbs, mode === 'mixed' ? modes[i % modes.length] : mode))
}
