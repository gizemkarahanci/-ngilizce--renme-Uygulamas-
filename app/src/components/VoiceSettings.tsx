import { useEffect, useState } from 'react'
import { englishVoices, getRate, getVoicePref, setRate, setVoicePref, speak } from '../lib/speak'

const SAMPLE = 'Hello! Welcome to MysteryK. Let’s learn English together: thought, through, comfortable, vegetable.'

export default function VoiceSettings() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[] | null>(null)
  const [pref, setPref] = useState(getVoicePref())
  const [rate, setRateState] = useState(getRate())

  useEffect(() => { englishVoices().then(setVoices) }, [])

  const current = voices?.find((v) => v.name === pref) ?? voices?.[0]
  const isEdge = /Edg\//.test(navigator.userAgent)
  const hasNatural = voices?.some((v) => /Natural|Online/i.test(v.name))

  return (
    <section className="lesson-section">
      <h2>🔊 Seslendirme</h2>
      {voices === null ? (
        <p className="muted">Sesler yükleniyor…</p>
      ) : voices.length === 0 ? (
        <div className="tip"><span>⚠️</span><p>Bu tarayıcıda hiç İngilizce ses yok. Uygulamayı <b>Microsoft Edge</b> ile açarsan çok doğal kadın sesleri (Aria, Jenny) otomatik gelir. Chrome kullanıyorsan internete bağlıyken sayfayı yenile; “Google US English” sesi görünmelidir.</p></div>
      ) : (
        <>
          <p className="muted">Kelime, cümle ve diyalogları okuyan İngilizce sesi seç. En iyi sesler listenin en üstünde.</p>
          <div className="voice-list">
            {voices.map((v) => (
              <label key={v.name} className={`voice-opt ${current?.name === v.name ? 'sel' : ''}`}>
                <input type="radio" name="voice" checked={current?.name === v.name} onChange={() => { setPref(v.name); setVoicePref(v.name) }} />
                <span className="voice-name">{v.name}</span>
                <small className="muted">{v.lang}{/Natural|Online/i.test(v.name) ? ' · doğal ses ⭐' : ''}</small>
                <button type="button" className="speak-btn sm" onClick={(e) => { e.preventDefault(); speak(SAMPLE, rate, v.name) }} aria-label={`${v.name} dene`}>▶</button>
              </label>
            ))}
          </div>
          <label className="field-label">Okuma hızı: {rate.toFixed(2)}×</label>
          <input className="range" type="range" min={0.6} max={1.2} step={0.05} value={rate} onChange={(e) => { const r = Number(e.target.value); setRateState(r); setRate(r) }} />
          <div className="row"><button className="btn ghost small" onClick={() => speak(SAMPLE, rate)}>▶ Seçili sesi dene</button></div>
          {!hasNatural && !isEdge && (
            <div className="tip"><span>💡</span><p>Daha doğal bir ses istersen uygulamayı <b>Microsoft Edge</b> ile aç: Edge’de “Microsoft Aria/Jenny Online (Natural)” gibi gerçek insana çok yakın kadın sesleri ücretsiz gelir.</p></div>
          )}
        </>
      )}
    </section>
  )
}
