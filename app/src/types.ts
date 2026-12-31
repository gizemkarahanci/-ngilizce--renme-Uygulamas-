export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1'
export const LEVEL_ORDER: Level[] = ['A1', 'A2', 'B1', 'B2', 'C1']

export type Question =
  | {
      type: 'choice'
      prompt: string // may contain ___ for a blank
      options: string[]
      answer: string // must equal one of options exactly
      explanation?: string // Turkish
    }
  | {
      type: 'fill'
      prompt: string // must contain ___ exactly once
      answers: string[] // accepted answers, compared case-insensitively
      hint?: string
      tr?: string // Turkish meaning of the whole sentence
      form?: boolean // the word in parentheses must be changed to fit
      ask?: string // Turkish instruction, when the default one is not specific enough
      explanation?: string
    }
  | {
      type: 'order'
      prompt: string // Turkish sentence the learner must build in English
      words: string[] // English words in the correct order
      explanation?: string
    }

export interface Example {
  en: string
  tr: string
}

export interface LessonSection {
  heading: string // Turkish
  text?: string // Turkish explanation
  table?: { head: string[]; rows: string[][] }
  examples?: Example[]
  tip?: string // Turkish
}

export interface Mistake {
  wrong: string
  right: string
  note: string // Turkish: why
}

export interface GrammarTopic {
  id: string
  level: Level
  title: string // Turkish title
  titleEn: string
  summary: string // Turkish, one sentence
  keyPoints?: string[] // Turkish, 3-5 short bullet summaries
  sections?: LessonSection[]
  mistakes?: Mistake[] // common mistakes for Turkish speakers
  questions?: Question[]
}

// ── Vocabulary ──
// [english, turkish, part of speech, example sentence, example translation]
export type WordTuple = [en: string, tr: string, type: string, example: string, exampleTr: string]

export interface WordCategory {
  id: string // unique within its level
  title: string // Turkish
  emoji: string
  words: WordTuple[]
}

export interface Word {
  en: string
  tr: string
  type: string
  example: string
  exampleTr: string
}

// ── Travel ──
export interface Person {
  name: string
  emoji: string // e.g. "👩‍💼"
  role: string // Turkish, e.g. "Resepsiyonist"
}

export interface Dialog {
  title: string // Turkish
  roles: { A: Person; B: Person } // B is always the traveller (the learner)
  lines: { who: 'A' | 'B'; en: string; tr: string }[]
}

export interface TravelScenario {
  id: string
  title: string // Turkish
  titleEn: string
  emoji: string // main icon
  scene: string[] // 4-6 emoji used to draw an illustrated header
  color: string // hex accent colour
  intro: string // Turkish, 1-2 sentences
  phrases: { en: string; tr: string; note?: string }[] // what YOU say
  hear: { en: string; tr: string; reply: string }[] // what you will HEAR + a sample English reply
  words: { en: string; tr: string; emoji: string }[]
  dialogs: Dialog[]
  tips: string[] // Turkish cultural / practical tips
  quiz: Question[]
}

// ── Verbs ──
export interface Verb {
  v1: string
  v2: string // use "was/were" style slashes for alternatives
  v3: string
  tr: string
  level: Level
  ex2: string // example sentence using V2 (past simple)
  ex2tr: string
  ex3: string // example sentence using V3 (perfect or passive)
  ex3tr: string
}
