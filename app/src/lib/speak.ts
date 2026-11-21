// Pronunciation via the browser's built-in speech engine (free, no API key).
// Only English voices are ever used: a Turkish system voice reads English words wrongly.
const PREF_KEY = 'mk-voice'
const RATE_KEY = 'mk-voice-rate'

// Higher score = better. Neural/online voices sound far more natural than the old desktop ones.
const RANKED: [RegExp, number][] = [
  [/(Aria|Jenny|Ava|Emma|Michelle|Sonia|Libby).*(Natural|Online)/i, 100],
  [/Natural|Online/i, 80],
  [/Google US English/i, 70],
  [/Google UK English Female/i, 65],
  [/Samantha|Karen|Moira|Tessa|Serena/i, 60],
  [/Zira|Hazel|Susan|Catherine|Heera/i, 50],
  [/female|woman/i, 40],
  [/Google UK English Male|David|Mark|George|Daniel/i, 10],
]

const isEnglish = (v: SpeechSynthesisVoice) => /^en([-_]|$)/i.test(v.lang)

function score(v: SpeechSynthesisVoice) {
  let s = 0
  for (const [re, pts] of RANKED) if (re.test(v.name)) { s = Math.max(s, pts); }
  if (/en[-_]US/i.test(v.lang)) s += 3
  else if (/en[-_]GB/i.test(v.lang)) s += 2
  return s
}

let voicesReady: Promise<SpeechSynthesisVoice[]> | null = null

// Chrome loads voices asynchronously; getVoices() is empty on the first call.
export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!canSpeak()) return Promise.resolve([])
  if (!voicesReady) {
    voicesReady = new Promise((resolve) => {
      const done = () => resolve(window.speechSynthesis.getVoices())
      if (window.speechSynthesis.getVoices().length) return done()
      window.speechSynthesis.addEventListener('voiceschanged', done, { once: true })
      setTimeout(done, 2500)
    })
    // voices can arrive later (e.g. online voices), so allow a refresh next time
    voicesReady.then((v) => { if (!v.some(isEnglish)) voicesReady = null })
  }
  return voicesReady
}

export async function englishVoices() {
  const all = await loadVoices()
  return all.filter(isEnglish).sort((a, b) => score(b) - score(a))
}

export function getVoicePref() {
  try { return localStorage.getItem(PREF_KEY) ?? '' } catch { return '' }
}
export function setVoicePref(name: string) {
  try { localStorage.setItem(PREF_KEY, name) } catch { /* ignore */ }
}
export function getRate() {
  try { return Number(localStorage.getItem(RATE_KEY)) || 0.9 } catch { return 0.9 }
}
export function setRate(r: number) {
  try { localStorage.setItem(RATE_KEY, String(r)) } catch { /* ignore */ }
}

async function pickVoice() {
  const list = await englishVoices()
  const pref = getVoicePref()
  return list.find((v) => v.name === pref) ?? list[0] ?? null
}

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window

let warned = false
function noVoice() {
  if (warned) return
  warned = true
  alert('Bu tarayıcıda İngilizce ses bulunamadı, bu yüzden seslendirme yapılamıyor.\n\nÇözüm: Uygulamayı Microsoft Edge ile aç (en doğal sesler Edge’de) ya da Chrome’da internete bağlıyken sayfayı yenile. Ayrıntılar Profil > Seslendirme bölümünde.')
}

function utter(text: string, voice: SpeechSynthesisVoice, rate: number) {
  const u = new SpeechSynthesisUtterance(text)
  u.voice = voice
  u.lang = voice.lang
  u.rate = rate
  return u
}

export async function speak(text: string, rate = getRate(), voiceName?: string) {
  if (!canSpeak()) return
  const list = voiceName ? await englishVoices() : null
  const v = (voiceName ? list!.find((x) => x.name === voiceName) : null) ?? (await pickVoice())
  if (!v) return noVoice()
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utter(text, v, rate))
}

// Reads lines one after another; onLine reports the current index (-1 when finished).
export function speakSequence(lines: string[], onLine: (i: number) => void, rate = getRate()) {
  if (!canSpeak()) return () => {}
  let stopped = false
  window.speechSynthesis.cancel()
  pickVoice().then((v) => {
    if (!v) { noVoice(); onLine(-1); return }
    const say = (i: number) => {
      if (stopped) return
      if (i >= lines.length) { onLine(-1); return }
      onLine(i)
      const u = utter(lines[i], v, rate)
      u.onend = () => setTimeout(() => say(i + 1), 350)
      window.speechSynthesis.speak(u)
    }
    say(0)
  })
  return () => { stopped = true; window.speechSynthesis.cancel(); onLine(-1) }
}
