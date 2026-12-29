// Talks to the Google Gemini API directly from the browser with the user's own key.
// Only the chat text is sent; the key and history stay in this browser.
const API = 'https://generativelanguage.googleapis.com/v1beta'

export interface Correction {
  wrong: string
  right: string
  explanation: string // Turkish
}

export interface TutorReply {
  reply: string // English answer, continues the conversation
  translation: string // Turkish translation of reply
  corrections: Correction[] // mistakes in the learner's last message
  suggestions: string[] // 2-3 possible next replies for the learner
}

export interface ChatTurn {
  role: 'user' | 'model'
  text: string
}

export class GeminiError extends Error {
  status?: number
  constructor(message: string, status?: number) {
    super(message)
    this.status = status
  }
}

async function call(path: string, key: string, init?: RequestInit) {
  let res: Response
  try {
    res = await fetch(`${API}/${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key, ...(init?.headers ?? {}) },
    })
  } catch {
    throw new GeminiError('Gemini sunucusuna ulaşılamadı. İnternet bağlantını kontrol et (şirket ağı engelliyor olabilir).')
  }
  if (!res.ok) {
    const body = await res.json().catch(() => null)
    const msg: string = body?.error?.message ?? ''
    if (res.status === 429) throw new GeminiError('Ücretsiz kullanım limiti doldu. Bir dakika bekleyip tekrar dene (günlük limit dolduysa yarın sıfırlanır).', 429)
    if (res.status === 400 && /api key/i.test(msg)) throw new GeminiError('API anahtarı geçersiz. Anahtarı kontrol edip yeniden gir.', 400)
    if (res.status === 503) throw new GeminiError('Google’ın yapay zekâ sunucuları şu an çok yoğun. Mesajın duruyor, bir iki dakika sonra tekrar gönder.', 503)
    if (res.status === 403) throw new GeminiError('Bu anahtarın Gemini API erişimi yok. AI Studio’da yeni bir anahtar oluştur.', 403)
    throw new GeminiError(`Gemini hatası (${res.status}): ${msg || res.statusText}`, res.status)
  }
  return res.json()
}

const version = (model: string) => parseFloat(model.match(/^gemini-(\d+(?:\.\d+)?)/)?.[1] ?? '0')

// Raise this when pickModel's preference changes: saved keys then get a new model automatically.
export const MODEL_PICK = 2

// Pick the best available fast model for this key, so the app keeps working as model names change.
// Flash-Lite (version 3 and up) comes first because chat needs quick replies; otherwise the newest Flash.
export async function pickModel(key: string): Promise<string> {
  return (await rankModels(key))[0]
}

// All suitable models for this key, best first.
async function rankModels(key: string): Promise<string[]> {
  const data = await call('models?pageSize=200', key)
  const models: { name: string; supportedGenerationMethods?: string[] }[] = data.models ?? []
  const usable = models
    .filter((m) => m.supportedGenerationMethods?.includes('generateContent'))
    .map((m) => m.name.replace(/^models\//, ''))
    .filter((n) => /^gemini-/.test(n) && /flash/.test(n) && !/(image|tts|audio|live|thinking|exp|preview)/.test(n))
    .filter((n) => !/lite/.test(n) || version(n) >= 3)
  if (!usable.length) {
    const any = models.find((m) => m.supportedGenerationMethods?.includes('generateContent') && /^models\/gemini-/.test(m.name))
    if (!any) throw new GeminiError('Bu anahtarla kullanılabilir bir Gemini modeli bulunamadı.')
    return [any.name.replace(/^models\//, '')]
  }
  // Flash-Lite first, then highest version number, prefer non-dated aliases
  const lite = (n: string) => Number(/lite/.test(n))
  usable.sort((a, b) => lite(b) - lite(a) || version(b) - version(a) || a.length - b.length)
  return usable
}

const schema = {
  type: 'OBJECT',
  properties: {
    reply: { type: 'STRING' },
    translation: { type: 'STRING' },
    corrections: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: { wrong: { type: 'STRING' }, right: { type: 'STRING' }, explanation: { type: 'STRING' } },
        required: ['wrong', 'right', 'explanation'],
      },
    },
    suggestions: { type: 'ARRAY', items: { type: 'STRING' } },
  },
  required: ['reply', 'translation', 'corrections', 'suggestions'],
}

export function systemPrompt(level: string, scenario: string) {
  return `You are a friendly, encouraging English conversation tutor for a Turkish native speaker whose English level is CEFR ${level}.
Conversation setting: ${scenario}

Rules:
- Stay in the setting and keep the conversation going. Reply in natural English suited to level ${level}: short (1-3 sentences), and usually end with a question.
- "translation": Turkish translation of your reply.
- "corrections": check ONLY the learner's latest message for grammar, vocabulary, spelling and word-order mistakes. For each mistake give the wrong part, the corrected part, and a short, clear explanation in Turkish (mention the grammar rule). Ignore missing final punctuation and capitalisation of the first word. If the message is correct, return an empty array. If the learner writes in Turkish, give the English version as a correction and explain briefly in Turkish.
- "suggestions": 2-3 short, natural things the learner could say next, at level ${level}.
- Never ask for or repeat personal data such as full names, addresses, phone numbers or company information.`
}

// Gemini 3+ Flash models "think" at medium/high level by default, which makes chat replies slow.
// Older models don't know thinkingLevel, so it is only sent to version 3 and up.
const thinkingLevel = (model: string) => (version(model) < 3 ? null : /lite/.test(model) ? 'MINIMAL' : 'LOW')

// When the chosen model is overloaded (503), try up to two other models before giving up.
export async function tutorReply(key: string, model: string, system: string, history: ChatTurn[]): Promise<TutorReply> {
  try {
    return await replyFrom(key, model, system, history)
  } catch (err) {
    if (!(err instanceof GeminiError) || err.status !== 503) throw err
    const others = (await rankModels(key).catch(() => [])).filter((m) => m !== model).slice(0, 2)
    for (const other of others) {
      try { return await replyFrom(key, other, system, history) } catch { /* try the next one */ }
    }
    throw err
  }
}

async function replyFrom(key: string, model: string, system: string, history: ChatTurn[]): Promise<TutorReply> {
  const generate = (extra: object) => call(`models/${encodeURIComponent(model)}:generateContent`, key, {
    method: 'POST',
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: history.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
      generationConfig: { temperature: 0.8, responseMimeType: 'application/json', responseSchema: schema, ...extra },
    }),
  })
  const level = thinkingLevel(model)
  const fast = level ? { thinkingConfig: { thinkingLevel: level } } : {}
  const data = await generate(fast).catch((err) => {
    // a model that rejects the setting still answers without it, just slower
    if (err instanceof GeminiError && err.status === 400 && /thinking/i.test(err.message)) return generate({})
    throw err
  })
  const text: string = data.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('') ?? ''
  if (!text) {
    const reason = data.promptFeedback?.blockReason ?? data.candidates?.[0]?.finishReason
    throw new GeminiError(`Cevap alınamadı${reason ? ` (${reason})` : ''}. Mesajını farklı yazıp tekrar dene.`)
  }
  try {
    const parsed = JSON.parse(text) as TutorReply
    return {
      reply: parsed.reply ?? '',
      translation: parsed.translation ?? '',
      corrections: Array.isArray(parsed.corrections) ? parsed.corrections : [],
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions.slice(0, 3) : [],
    }
  } catch {
    return { reply: text, translation: '', corrections: [], suggestions: [] }
  }
}
