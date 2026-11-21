export type ActivityKind =
  | 'kelime-testi'
  | 'yazim'
  | 'baglam'
  | 'eslestirme'
  | 'hizli-tur'
  | 'gramer-testi'
  | 'bosluk'
  | 'cumle-kurma'
  | 'fiil-testi'
  | 'seviye-sinavi'

export interface ActivityInfo {
  kind: ActivityKind
  group: 'vocab' | 'grammar' | 'verbs' | 'exam'
  icon: string
  title: string
  desc: string
  meta: string
  color: string
  passMark?: number
}

export const ACTIVITIES: ActivityInfo[] = [
  { kind: 'kelime-testi', group: 'vocab', icon: '🧠', title: 'Kelime Testi', desc: 'Anlamını seç, İngilizcesini bul, cümlede tamamla. Karışık 15 soru.', meta: '15 soru', color: '#6c4bff' },
  { kind: 'eslestirme', group: 'vocab', icon: '🧩', title: 'Eşleştirme Oyunu', desc: 'İngilizce kelimeleri Türkçe anlamlarıyla eşleştir. 3 tur, süre tutuluyor.', meta: '18 kelime', color: '#ec4899' },
  { kind: 'hizli-tur', group: 'vocab', icon: '⚡', title: 'Hızlı Tur', desc: '60 saniye! Çeviri doğru mu yanlış mı? Olabildiğince çok bil.', meta: '60 saniye', color: '#f59e0b' },
  { kind: 'yazim', group: 'vocab', icon: '✍️', title: 'Yazım Testi', desc: 'Türkçesi verilen kelimenin İngilizcesini doğru yaz.', meta: '12 soru', color: '#14b8a6' },
  { kind: 'baglam', group: 'vocab', icon: '📝', title: 'Cümlede Kelime', desc: 'Örnek cümledeki boşluğa doğru kelimeyi yaz.', meta: '12 soru', color: '#3b82f6' },
  { kind: 'gramer-testi', group: 'grammar', icon: '📘', title: 'Gramer Karma Test', desc: 'Seviyedeki tüm konulardan karışık sorular.', meta: '15 soru', color: '#8b5cf6' },
  { kind: 'bosluk', group: 'grammar', icon: '🔡', title: 'Boşluk Doldurma', desc: 'Doğru yapıyı kendin yaz: zaman, edat, fiil hali…', meta: '12 soru', color: '#0ea5e9' },
  { kind: 'cumle-kurma', group: 'grammar', icon: '🧱', title: 'Cümle Kurma', desc: 'Türkçe cümleyi kelimeleri sıralayarak İngilizce kur.', meta: '10 soru', color: '#10b981' },
  { kind: 'fiil-testi', group: 'verbs', icon: '🔤', title: 'Fiil Halleri Testi', desc: 'V2 ve V3 hallerini seç, cümlede doğru hali yaz.', meta: '15 soru', color: '#f97316' },
  { kind: 'seviye-sinavi', group: 'exam', icon: '🏆', title: 'Seviye Sınavı', desc: 'Gramer, kelime ve fiil hallerinden 25 soru. %70 ile seviye rozetini kazan!', meta: '25 soru · %70 geçme', color: '#e11d48', passMark: 70 },
]

export const getActivity = (k: string) => ACTIVITIES.find((a) => a.kind === k)
