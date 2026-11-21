import type { GrammarTopic, Level } from '../../types'
import A1 from './a1'
import A2 from './a2'
import B1 from './b1'
import B2 from './b2'
import C1 from './c1'

export const LEVELS: { level: Level; name: string; desc: string; emoji: string }[] = [
  { level: 'A1', name: 'Başlangıç', desc: 'Temel cümleler, kendini tanıtma, günlük rutinler', emoji: '🌱' },
  { level: 'A2', name: 'Temel', desc: 'Geçmiş ve gelecek, karşılaştırma, tavsiye', emoji: '🌿' },
  { level: 'B1', name: 'Orta', desc: 'Perfect zamanlar, koşul cümleleri, edilgen giriş', emoji: '🌳' },
  { level: 'B2', name: 'Orta Üstü', desc: 'Edilgen, dolaylı anlatım, tahmin, ileri bağlaçlar', emoji: '🏔️' },
  { level: 'C1', name: 'İleri', desc: 'Devrik yapılar, vurgu, resmi ve akademik dil', emoji: '🚀' },
]

export const GRAMMAR_BY_LEVEL: Record<Level, GrammarTopic[]> = { A1, A2, B1, B2, C1 }
export const GRAMMAR: GrammarTopic[] = [...A1, ...A2, ...B1, ...B2, ...C1]

export const getTopic = (id: string) => GRAMMAR.find((t) => t.id === id)
export const isReady = (t: GrammarTopic) => !!t.sections?.length && !!t.questions?.length
