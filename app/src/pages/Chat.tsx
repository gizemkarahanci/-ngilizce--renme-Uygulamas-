import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useAuth } from '../auth'
import { useProgress } from '../progress'
import { GeminiError, MODEL_PICK, pickModel, systemPrompt, tutorReply, type ChatTurn, type Correction } from '../lib/gemini'
import { SpeakButton } from '../components/ui'
import { LEVEL_ORDER, type Level } from '../types'

const TOPICS = [
  { id: 'free', icon: '💬', title: 'Serbest sohbet', prompt: 'A relaxed, friendly chat about everyday life, hobbies and interests.' },
  { id: 'intro', icon: '👋', title: 'Kendini tanıt', prompt: 'You just met the learner at a language café. Get to know each other (no personal data like full names or addresses).' },
  { id: 'cafe', icon: '☕', title: 'Kafede sipariş', prompt: 'You are a barista in a café in London. The learner is a customer ordering drinks and snacks.' },
  { id: 'restaurant', icon: '🍽️', title: 'Restoranda', prompt: 'You are a waiter in a restaurant. The learner is a customer: table, ordering, allergies, paying the bill.' },
  { id: 'hotel', icon: '🏨', title: 'Otelde', prompt: 'You are a hotel receptionist. The learner is a guest checking in, asking questions or making a complaint.' },
  { id: 'airport', icon: '✈️', title: 'Havalimanında', prompt: 'You are an airline check-in agent. The learner is a passenger checking in for an international flight.' },
  { id: 'directions', icon: '🗺️', title: 'Yol sorma', prompt: 'You are a local person in a city. The learner is a tourist asking for directions and recommendations.' },
  { id: 'shopping', icon: '🛍️', title: 'Alışveriş', prompt: 'You are a shop assistant in a clothes store. The learner wants to find, try on, buy or return clothes.' },
  { id: 'doctor', icon: '🩺', title: 'Doktorda', prompt: 'You are a doctor at a clinic. The learner is a patient explaining symptoms (keep it simple, not real medical advice).' },
  { id: 'interview', icon: '💼', title: 'İş görüşmesi', prompt: 'You are an interviewer at a job interview. Ask typical interview questions one by one.' },
  { id: 'weekend', icon: '🎉', title: 'Hafta sonu planları', prompt: 'You are a friend. Talk about last weekend and plans for next weekend (good for past and future tenses).' },
  { id: 'debate', icon: '🧠', title: 'Fikir tartışması', prompt: 'Discuss an interesting opinion topic (technology, cities, travel, education). Ask for the learner’s opinion and reasons.' },
]

interface Msg {
  id: number
  role: 'user' | 'model'
  text: string
  translation?: string
  corrections?: Correction[]
  hidden?: boolean
}

const START = 'Start the conversation now with a short greeting and one question.'

const keyStore = (uid: string) => `mk-gemini-${uid}`
const histStore = (uid: string, topic: string) => `mk-chat-${uid}-${topic}`

function readJSON<T>(k: string, fallback: T): T {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback } catch { return fallback }
}

function Setup({ onSaved }: { onSaved: (key: string, model: string) => void }) {
  const [key, setKey] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function save(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (key.trim().length < 20) return setError('Anahtar çok kısa görünüyor. AI Studio’dan kopyaladığın anahtarın tamamını yapıştır.')
    setBusy(true)
    try {
      const model = await pickModel(key.trim())
      onSaved(key.trim(), model)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Anahtar doğrulanamadı.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="chat-setup">
      <div className="setup-steps">
        <h2>🔑 Ücretsiz Gemini anahtarını bağla</h2>
        <ol>
          <li><a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">aistudio.google.com/apikey</a> adresini aç ve <b>kişisel</b> Google hesabınla giriş yap.</li>
          <li><b>Create API key</b> (API anahtarı oluştur) butonuna bas. Kredi kartı istenmez.</li>
          <li>Oluşan anahtarı kopyala ve aşağıya yapıştır.</li>
        </ol>
      </div>
      <form onSubmit={save} className="setup-form">
        <label className="field">
          <span>API anahtarı</span>
          <input type="password" value={key} onChange={(e) => setKey(e.target.value)} placeholder="AIza…" autoComplete="off" spellCheck={false} />
        </label>
        {error && <p className="form-error">⚠️ {error}</p>}
        <button className="btn primary big full" disabled={busy}>{busy ? 'Kontrol ediliyor…' : 'Doğrula ve kaydet'}</button>
      </form>
      <div className="privacy-box">
        <strong>🔒 Gizlilik</strong>
        <ul>
          <li>Anahtarın yalnızca bu tarayıcıda, senin hesabına bağlı olarak saklanır.</li>
          <li>Sohbete yazdıkların cevap üretilmesi için Google’a gönderilir. Ücretsiz katmanda Google bu metinleri modellerini geliştirmek için kullanabilir.</li>
          <li><b>Şirket bilgisi, müşteri adı, şifre veya kişisel bilgi yazma.</b> Alıştırma cümleleri yaz.</li>
        </ul>
      </div>
    </div>
  )
}

function CorrectionCard({ c }: { c: Correction[] }) {
  if (!c.length) return <div className="chk ok">✓ Hatasız!</div>
  return (
    <div className="chk bad">
      <strong>✏️ {c.length} düzeltme</strong>
      {c.map((x, i) => (
        <div key={i} className="chk-item">
          <p><s>{x.wrong}</s> → <b>{x.right}</b></p>
          <p className="muted">{x.explanation}</p>
        </div>
      ))}
    </div>
  )
}

export default function Chat() {
  const { user } = useAuth()
  const { addXp } = useProgress()
  const uid = user!.id
  const [cfg, setCfg] = useState<{ key: string; model: string; pick?: number } | null>(() => readJSON(keyStore(uid), null))
  const [topic, setTopic] = useState(TOPICS[0])
  const [level, setLevel] = useState<Level>(user!.level)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [showTr, setShowTr] = useState<number[]>([])
  const [settings, setSettings] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  const [loadedTopic, setLoadedTopic] = useState<string | null>(null)

  // key saved by an older version of the app: switch it to the currently preferred model
  useEffect(() => {
    if (!cfg || cfg.pick === MODEL_PICK) return
    let alive = true
    pickModel(cfg.key).then((model) => {
      if (!alive) return
      const c = { key: cfg.key, model, pick: MODEL_PICK }
      localStorage.setItem(keyStore(uid), JSON.stringify(c))
      setCfg(c)
    }).catch(() => { /* keep the old model, try again next time */ })
    return () => { alive = false }
  }, [cfg, uid])

  // load saved conversation for this topic
  useEffect(() => {
    setMsgs(readJSON(histStore(uid, topic.id), []))
    setLoadedTopic(topic.id)
    setSuggestions([])
    setError('')
  }, [uid, topic.id])

  useEffect(() => {
    // don't save until this topic's history has been loaded, or it would be overwritten
    if (loadedTopic !== topic.id) return
    try { localStorage.setItem(histStore(uid, topic.id), JSON.stringify(msgs.slice(-60))) } catch { /* ignore */ }
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [msgs, uid, topic.id, loadedTopic])

  async function send(text: string, base: Msg[] = msgs) {
    if (!cfg || busy) return
    const userMsg: Msg = { id: Date.now(), role: 'user', text, hidden: text === START }
    const next = [...base, userMsg]
    setMsgs(next)
    setInput('')
    setSuggestions([])
    setBusy(true)
    setError('')
    try {
      // keep the request small: last 20 turns are enough context
      const history: ChatTurn[] = next.slice(-20).map((m) => ({ role: m.role, text: m.text }))
      if (history[0]?.role === 'model') history.unshift({ role: 'user', text: START })
      const r = await tutorReply(cfg.key, cfg.model, systemPrompt(level, topic.prompt), history)
      setMsgs((cur) => [
        ...cur.map((m) => (m.id === userMsg.id && !userMsg.hidden ? { ...m, corrections: r.corrections } : m)),
        { id: Date.now() + 1, role: 'model', text: r.reply, translation: r.translation },
      ])
      setSuggestions(r.suggestions)
      if (!userMsg.hidden) addXp(r.corrections.length ? 3 : 5)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bir hata oluştu.')
      if (err instanceof GeminiError && (err.status === 400 || err.status === 403)) setSettings(true)
      setMsgs(base)
      if (!userMsg.hidden) setInput(text)
    } finally {
      setBusy(false)
    }
  }

  function saveCfg(key: string, model: string) {
    const c = { key, model, pick: MODEL_PICK }
    localStorage.setItem(keyStore(uid), JSON.stringify(c))
    setCfg(c)
    setSettings(false)
  }

  function removeKey() {
    if (!confirm('API anahtarı bu tarayıcıdan silinsin mi?')) return
    localStorage.removeItem(keyStore(uid))
    setCfg(null)
    setSettings(false)
  }

  function restart() {
    setMsgs([])
    setSuggestions([])
    send(START, [])
  }

  const visible = msgs.filter((m) => !m.hidden)
  const mistakes = visible.reduce((n, m) => n + (m.corrections?.length ?? 0), 0)
  const userCount = visible.filter((m) => m.role === 'user').length

  return (
    <div className="page chat-page">
      <header className="page-head chat-head">
        <div>
          <p className="eyebrow">AI Sohbet</p>
          <h1>Yazarak pratik yap</h1>
          <p className="muted">Yapay zekâ seninle İngilizce konuşur, her mesajındaki hataları Türkçe açıklar.</p>
        </div>
        {cfg && <button className="btn ghost small" onClick={() => setSettings(!settings)}>⚙️ Ayarlar</button>}
      </header>

      {(!cfg || settings) && (
        <>
          {cfg && (
            <div className="settings-bar">
              <span>Bağlı model: <b>{cfg.model}</b></span>
              <button className="btn ghost small danger-text" onClick={removeKey}>Anahtarı sil</button>
            </div>
          )}
          <Setup onSaved={saveCfg} />
        </>
      )}

      {cfg && !settings && (
        <div className="chat-layout">
          <aside className="chat-side">
            <p className="eyebrow">Konu</p>
            <div className="topic-list">
              {TOPICS.map((t) => (
                <button key={t.id} className={`topic-btn ${topic.id === t.id ? 'active' : ''}`} onClick={() => setTopic(t)} disabled={busy}>
                  <span>{t.icon}</span>{t.title}
                </button>
              ))}
            </div>
            <p className="eyebrow">Seviye</p>
            <div className="chip-filter">
              {LEVEL_ORDER.map((l) => <button key={l} className={level === l ? 'active' : ''} onClick={() => setLevel(l)}>{l}</button>)}
            </div>
            <div className="chat-stats">
              <span>📨 {userCount} mesaj</span>
              <span>✏️ {mistakes} düzeltme</span>
            </div>
          </aside>

          <section className="chat-box">
            <div className="chat-top">
              <div className="row nowrap">
                <span className="chat-topic-icon">{topic.icon}</span>
                <div><strong>{topic.title}</strong><small className="muted"> · {level}</small></div>
              </div>
              {visible.length > 0 && <button className="btn ghost small" onClick={restart} disabled={busy}>↻ Yeniden başla</button>}
            </div>

            <div className="chat-scroll">
              {visible.length === 0 && !busy && (
                <div className="chat-empty">
                  <span>{topic.icon}</span>
                  <h3>{topic.title}</h3>
                  <p className="muted">Sohbeti yapay zekâ başlatsın ya da ilk mesajı sen yaz.</p>
                  <button className="btn primary" onClick={() => send(START, [])}>▶ Sohbeti başlat</button>
                </div>
              )}
              {visible.map((m) => (
                <div key={m.id} className={`cmsg ${m.role === 'user' ? 'me' : 'ai'}`}>
                  <div className="cbubble">
                    <p>{m.text}</p>
                    {m.role === 'model' && (
                      <div className="cactions">
                        <SpeakButton text={m.text} size="sm" />
                        {m.translation && (
                          <button className="tr-toggle" onClick={() => setShowTr(showTr.includes(m.id) ? showTr.filter((x) => x !== m.id) : [...showTr, m.id])}>
                            {showTr.includes(m.id) ? 'Türkçeyi gizle' : '🇹🇷 Türkçesi'}
                          </button>
                        )}
                      </div>
                    )}
                    {m.role === 'model' && showTr.includes(m.id) && <p className="ctr">{m.translation}</p>}
                  </div>
                  {m.role === 'user' && m.corrections && <CorrectionCard c={m.corrections} />}
                </div>
              ))}
              {busy && <div className="cmsg ai"><div className="cbubble typing"><span /><span /><span /></div></div>}
              <div ref={endRef} />
            </div>

            {error && <p className="form-error chat-error">⚠️ {error}</p>}

            {suggestions.length > 0 && (
              <div className="suggest">
                <span className="muted">💡 Ne yazabilirim?</span>
                {suggestions.map((s) => <button key={s} className="sugg" onClick={() => setInput(s)}>{s}</button>)}
              </div>
            )}

            <form className="chat-input" onSubmit={(e) => { e.preventDefault(); if (input.trim()) send(input.trim()) }}>
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="İngilizce yaz… (Enter ile gönder)" disabled={busy} maxLength={500} />
              <button className="btn primary" disabled={busy || !input.trim()}>Gönder ➤</button>
            </form>
            <p className="chat-note">🔒 Şirket bilgisi veya kişisel bilgi yazma; mesajlar Google’a gönderilir.</p>
          </section>
        </div>
      )}
    </div>
  )
}
