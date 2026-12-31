import { useMemo, useState } from 'react'
import { IRREGULAR, REGULAR } from '../data/verbs'
import { useProgress } from '../progress'
import Quiz, { QuizResult, type Miss } from '../components/Quiz'
import { SpeakButton, Stars } from '../components/ui'
import { verbQuiz, type VerbMode } from '../lib/quizgen'
import { pctOf } from '../lib/utils'
import { LEVEL_ORDER, type Level, type Verb } from '../types'

type Tab = 'guide' | 'irregular' | 'regular' | 'tests'

const USAGE = [
  { form: 'V1', color: '#047857', name: 'Yalın hal (base form)', uses: [
    ['Geniş zaman (Present Simple)', 'I work every day. / She works.'],
    ['Emir cümleleri', 'Open the door.'],
    ['Modal fiillerden sonra (can, must, will, should…)', 'You should go.'],
    ['do / does / did ile olumsuz ve soru', "Did you see it? / I didn't go."],
    ['to + V1 (mastar)', 'I want to learn English.'],
  ] },
  { form: 'V2', color: '#2563eb', name: 'Geçmiş zaman hali (past simple)', uses: [
    ['Sadece Past Simple olumlu cümlede', 'I went to London last year.'],
    ['Second conditional (hayali durum)', 'If I had money, I would travel.'],
    ['wish / it’s time / would rather + geçmiş', 'I wish I knew the answer.'],
  ] },
  { form: 'V3', color: '#9333ea', name: 'Geçmiş ortaç (past participle)', uses: [
    ['Present Perfect: have / has + V3', 'I have seen this film.'],
    ['Past Perfect: had + V3', 'She had left when I arrived.'],
    ['Edilgen yapı (Passive): be + V3', 'The bridge was built in 1990.'],
    ['Future Perfect: will have + V3', 'I will have finished by 5.'],
    ['Third conditional / modal + have + V3', 'You should have told me.'],
    ['Sıfat olarak', 'a broken window, a written test'],
  ] },
  { form: 'V-ing', color: '#b45309', name: '-ing hali', uses: [
    ['Sürekli zamanlar: be + V-ing', 'I am reading. / They were sleeping.'],
    ['Bazı fiillerden sonra (enjoy, finish, avoid…)', 'I enjoy swimming.'],
    ['Edattan sonra', 'Thanks for helping me.'],
  ] },
]

const PATTERNS = [
  { name: 'A – A – A', desc: 'Üç hali de aynı', ex: 'cut – cut – cut, put – put – put, let – let – let, cost – cost – cost' },
  { name: 'A – B – B', desc: 'V2 ve V3 aynı', ex: 'buy – bought – bought, make – made – made, find – found – found' },
  { name: 'A – B – A', desc: 'V3, V1 ile aynı', ex: 'come – came – come, run – ran – run, become – became – become' },
  { name: 'A – B – C', desc: 'Üçü de farklı', ex: 'go – went – gone, see – saw – seen, write – wrote – written' },
  { name: 'i – a – u', desc: 'Ses değişimi kalıbı', ex: 'begin – began – begun, drink – drank – drunk, swim – swam – swum' },
]

const TESTS: { mode: VerbMode; icon: string; title: string; desc: string }[] = [
  { mode: 'mixed', icon: '🎲', title: 'Karışık Test', desc: 'Her türden soru, 15 soru' },
  { mode: 'v2', icon: '⏪', title: 'V2 Testi', desc: 'Geçmiş zaman halini seç' },
  { mode: 'v3', icon: '✅', title: 'V3 Testi', desc: 'Past participle halini seç' },
  { mode: 'context', icon: '📝', title: 'Cümlede Kullan', desc: 'Cümledeki boşluğa doğru hali yaz' },
  { mode: 'meaning', icon: '🇹🇷', title: 'Anlam Testi', desc: 'V1–V2–V3 verilen fiilin anlamı' },
]

function VerbTable({ verbs, regular }: { verbs: Verb[]; regular?: boolean }) {
  const [q, setQ] = useState('')
  const [lv, setLv] = useState<Level | 'all'>('all')
  const [open, setOpen] = useState<string | null>(null)
  const list = useMemo(() => {
    const s = q.trim().toLocaleLowerCase('tr')
    return verbs.filter((v) =>
      (lv === 'all' || v.level === lv) &&
      (!s || [v.v1, v.v2, v.v3].some((f) => f.toLowerCase().includes(s)) || v.tr.toLocaleLowerCase('tr').includes(s)),
    )
  }, [verbs, q, lv])

  return (
    <>
      <div className="table-tools">
        <div className="search">
          <span>🔎</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Fiil ara (go, went, gitmek…)" />
        </div>
        <div className="chip-filter">
          {(['all', ...LEVEL_ORDER] as const).map((l) => (
            <button key={l} className={lv === l ? 'active' : ''} onClick={() => setLv(l)}>{l === 'all' ? 'Tümü' : l}</button>
          ))}
        </div>
      </div>
      <p className="muted small-note">{list.length} fiil · {regular ? 'Düzenli fiillerde V2 ve V3 = fiil + -ed' : 'Satıra dokun: örnek cümleleri gör'}</p>
      <div className="verb-table">
        <div className="vt-row vt-head"><span>V1</span><span>V2</span><span>V3</span><span>Anlamı</span><span /></div>
        {list.map((v) => (
          <div key={v.v1} className={`vt-item ${open === v.v1 ? 'open' : ''}`}>
            <button className="vt-row" onClick={() => setOpen(open === v.v1 ? null : v.v1)}>
              <span className="v1">{v.v1}</span>
              <span className="v2">{v.v2}</span>
              <span className="v3">{v.v3}</span>
              <span className="vtr">{v.tr}</span>
              <span className="vlv">{v.level}</span>
            </button>
            {open === v.v1 && (
              <div className="vt-detail">
                <div className="row nowrap">
                  <SpeakButton text={`${v.v1}, ${v.v2.replace('/', ', ')}, ${v.v3.replace('/', ', ')}`} label="Üç hali dinle" />
                </div>
                <div className="vt-ex"><span className="vtag v2">V2</span><div><p>{v.ex2}</p><small>{v.ex2tr}</small></div><SpeakButton text={v.ex2} size="sm" /></div>
                <div className="vt-ex"><span className="vtag v3">V3</span><div><p>{v.ex3}</p><small>{v.ex3tr}</small></div><SpeakButton text={v.ex3} size="sm" /></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  )
}

export default function Verbs() {
  const { state, saveScore } = useProgress()
  const [tab, setTab] = useState<Tab>('guide')
  const [testLevel, setTestLevel] = useState<Level>('A2')
  const [kind, setKind] = useState<'irregular' | 'all'>('irregular')
  const [running, setRunning] = useState<VerbMode | null>(null)
  const [runKey, setRunKey] = useState(0)
  const [result, setResult] = useState<{ correct: number; total: number; misses: Miss[] } | null>(null)

  const pool = useMemo(() => {
    const max = LEVEL_ORDER.indexOf(testLevel)
    const base = kind === 'irregular' ? IRREGULAR : [...IRREGULAR, ...REGULAR]
    return base.filter((v) => LEVEL_ORDER.indexOf(v.level) <= max)
  }, [testLevel, kind])
  const questions = useMemo(() => (running ? verbQuiz(pool, Math.min(15, pool.length), running) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [running, runKey])

  const scoreKey = (m: VerbMode) => `${m}:${kind}:${testLevel}`

  if (running) {
    return (
      <div className="page narrow">
        {result ? (
          <QuizResult {...result} onRetry={() => { setResult(null); setRunKey(runKey + 1) }} doneLabel="Fiil testlerine dön" onDone={() => { setResult(null); setRunning(null) }} />
        ) : (
          <Quiz
            key={runKey}
            title={`🔤 ${TESTS.find((t) => t.mode === running)!.title} · ${testLevel}'e kadar`}
            questions={questions}
            onExit={() => setRunning(null)}
            onFinish={(correct, total, misses) => {
              saveScore('verbs', scoreKey(running), pctOf(correct, total))
              setResult({ correct, total, misses })
            }}
          />
        )}
      </div>
    )
  }

  return (
    <div className="page">
      <section className="verbs-hero">
        <div>
          <p className="eyebrow light">Fiil Halleri</p>
          <h1>V1 · V2 · V3</h1>
          <p>İngilizcedeki tüm önemli fiillerin üç hali, ne zaman hangisinin kullanıldığı ve bol bol pratik.</p>
          <div className="th-stats">
            <span><strong>{IRREGULAR.length}</strong> düzensiz fiil</span>
            <span><strong>{REGULAR.length}</strong> düzenli fiil</span>
          </div>
        </div>
        <div className="verb-demo" aria-hidden="true">
          <span className="vd v1">go</span><span className="vd-arrow">→</span>
          <span className="vd v2">went</span><span className="vd-arrow">→</span>
          <span className="vd v3">gone</span>
        </div>
      </section>

      <div className="tabs scroll">
        <button className={tab === 'guide' ? 'active' : ''} onClick={() => setTab('guide')}>📖 Rehber</button>
        <button className={tab === 'irregular' ? 'active' : ''} onClick={() => setTab('irregular')}>⚡ Düzensiz fiiller</button>
        <button className={tab === 'regular' ? 'active' : ''} onClick={() => setTab('regular')}>📋 Düzenli fiiller</button>
        <button className={tab === 'tests' ? 'active' : ''} onClick={() => setTab('tests')}>✏️ Testler</button>
      </div>

      {tab === 'guide' && (
        <div className="guide">
          <section className="lesson-section">
            <h2><span className="sec-num">1</span>Fiilin halleri nedir?</h2>
            <p>İngilizcede her fiilin üç temel hali vardır: <b>V1</b> (yalın hal), <b>V2</b> (geçmiş zaman hali) ve <b>V3</b> (geçmiş ortaç / past participle). Türkçede fiile ek getiririz (gel-di, gel-miş); İngilizcede ise fiilin kendisi değişir.</p>
            <p>Fiillerin çoğu <b>düzenlidir</b>: V2 ve V3 için sonuna <b>-ed</b> eklenir (work → worked → worked). Ancak en sık kullanılan fiillerin çoğu <b>düzensizdir</b> ve ezberlenmesi gerekir (go → went → gone).</p>
          </section>

          <h2 className="section-title">Hangi hal, nerede kullanılır?</h2>
          <div className="usage-grid">
            {USAGE.map((u) => (
              <div key={u.form} className="usage-card" style={{ ['--accent' as string]: u.color }}>
                <div className="usage-head"><span className="usage-form">{u.form}</span><strong>{u.name}</strong></div>
                <ul>
                  {u.uses.map(([what, ex]) => (
                    <li key={what}><span>{what}</span><em>{ex}</em></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <section className="lesson-section">
            <h2><span className="sec-num">2</span>Düzenli fiillerde -ed yazım kuralları</h2>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Kural</th><th>Örnek</th></tr></thead>
                <tbody>
                  <tr><td>Çoğu fiil: +ed</td><td>work → worked, play → played</td></tr>
                  <tr><td>-e ile bitiyorsa: +d</td><td>live → lived, dance → danced</td></tr>
                  <tr><td>Ünsüz + y: -ied</td><td>study → studied, cry → cried</td></tr>
                  <tr><td>Ünlü + y: +ed</td><td>stay → stayed, enjoy → enjoyed</td></tr>
                  <tr><td>Tek heceli, ünsüz-ünlü-ünsüz: son harf ikilenir</td><td>stop → stopped, plan → planned</td></tr>
                  <tr><td>Vurgu son hecedeyse ikilenir</td><td>prefer → preferred, admit → admitted</td></tr>
                  <tr><td>İngiliz İngilizcesinde -l ikilenir</td><td>travel → travelled (ABD: traveled)</td></tr>
                </tbody>
              </table>
            </div>
            <h3>-ed nasıl okunur?</h3>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Okunuş</th><th>Ne zaman?</th><th>Örnek</th></tr></thead>
                <tbody>
                  <tr><td>/t/</td><td>Sessiz ünsüzlerden sonra (p, k, s, ʃ, tʃ, f)</td><td>worked, stopped, washed</td></tr>
                  <tr><td>/d/</td><td>Sesli ünsüz ve ünlülerden sonra</td><td>played, lived, cleaned</td></tr>
                  <tr><td>/ɪd/</td><td>-t veya -d ile biten fiillerde</td><td>wanted, needed, started</td></tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="lesson-section">
            <h2><span className="sec-num">3</span>Düzensiz fiilleri kalıplarla ezberle</h2>
            <p>Düzensiz fiilleri rastgele ezberlemek yerine benzer kalıptakileri birlikte çalışmak çok daha kolaydır:</p>
            <div className="patterns">
              {PATTERNS.map((p) => (
                <div key={p.name} className="pattern"><strong>{p.name}</strong><span className="muted">{p.desc}</span><em>{p.ex}</em></div>
              ))}
            </div>
            <div className="tip"><span>💡</span><p>Her gün 10 düzensiz fiil çalış, yüksek sesle üç halini birlikte söyle: “go – went – gone”. Ritim, akılda kalmasını kolaylaştırır. Tablodaki 🔊 butonunu kullanabilirsin.</p></div>
          </section>

          <section className="lesson-section mistakes">
            <h2><span className="sec-num warn">!</span>Sık yapılan hatalar</h2>
            {[
              ['I didn’t went to school.', 'I didn’t go to school.', 'did / didn’t kullanınca fiil V1 olur, çünkü geçmiş bilgisi did’de.'],
              ['I have went there.', 'I have gone there.', 'have / has’ten sonra V3 gelir, V2 değil.'],
              ['She has wrote a letter.', 'She has written a letter.', 'write fiilinin V3 hali written’dır.'],
              ['The house was build in 1990.', 'The house was built in 1990.', 'Edilgen yapıda be + V3 kullanılır.'],
              ['Did you saw him?', 'Did you see him?', 'Soru cümlesinde did varsa fiil yalın kalır.'],
            ].map(([w, r, n]) => (
              <div key={w} className="mistake"><p className="m-wrong">✗ {w}</p><p className="m-right">✓ {r}</p><p className="muted">{n}</p></div>
            ))}
          </section>

          <div className="lesson-cta">
            <div><h3>Şimdi pratik zamanı 🚀</h3><p className="muted">Tabloya göz at, sonra testlerle kendini dene.</p></div>
            <button className="btn primary big" onClick={() => setTab('tests')}>Testlere git</button>
          </div>
        </div>
      )}

      {tab === 'irregular' && <VerbTable verbs={IRREGULAR} />}
      {tab === 'regular' && <VerbTable verbs={REGULAR} regular />}

      {tab === 'tests' && (
        <div>
          <div className="test-config">
            <div>
              <label className="field-label">Hangi seviyeye kadar?</label>
              <div className="chip-filter">
                {LEVEL_ORDER.map((l) => <button key={l} className={testLevel === l ? 'active' : ''} onClick={() => setTestLevel(l)}>{l}</button>)}
              </div>
            </div>
            <div>
              <label className="field-label">Fiil türü</label>
              <div className="chip-filter">
                <button className={kind === 'irregular' ? 'active' : ''} onClick={() => setKind('irregular')}>Düzensiz</button>
                <button className={kind === 'all' ? 'active' : ''} onClick={() => setKind('all')}>Düzensiz + düzenli</button>
              </div>
            </div>
            <p className="muted small-note">Havuzda {pool.length} fiil var.</p>
          </div>
          <div className="act-grid">
            {TESTS.map((t, i) => (
              <button key={t.mode} className="act-card" style={{ ['--accent' as string]: ['#f97316', '#3b82f6', '#a855f7', '#10b981', '#ec4899'][i], ['--i' as string]: i }}
                onClick={() => { setResult(null); setRunKey(runKey + 1); setRunning(t.mode) }} disabled={pool.length < 4}>
                <span className="act-icon">{t.icon}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                <div className="act-foot"><span className="tag">15 soru</span><Stars pct={state.verbs[scoreKey(t.mode)]} /></div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
