import { useState, type FormEvent } from 'react'
import { AVATARS, useAuth } from '../auth'
import { Logo } from '../components/ui'
import type { Level } from '../types'

const LEVEL_INFO: { level: Level; name: string }[] = [
  { level: 'A1', name: 'Yeni başlıyorum' },
  { level: 'A2', name: 'Temelim var' },
  { level: 'B1', name: 'Orta' },
  { level: 'B2', name: 'Orta üstü' },
  { level: 'C1', name: 'İleri' },
]
const GOALS = [
  { xp: 20, label: 'Rahat', desc: '5 dk/gün' },
  { xp: 50, label: 'Normal', desc: '10 dk/gün' },
  { xp: 100, label: 'Ciddi', desc: '20 dk/gün' },
  { xp: 150, label: 'Yoğun', desc: '30 dk/gün' },
]
const FLOATING = ['Hello!', 'Merak', 'journey', 'I have been', 'Keşfet', 'brave', 'Could you…?', 'mystery', 'went · gone', 'Nice to meet you']

export default function AuthPage({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
  const { login, register, accounts } = useAuth()
  const [mode, setMode] = useState<'login' | 'register'>(accounts.length ? 'login' : 'register')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')
  const [name, setName] = useState('')
  const [level, setLevel] = useState<Level>('A1')
  const [goal, setGoal] = useState(50)
  const [avatar, setAvatar] = useState(AVATARS[0])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [show, setShow] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (mode === 'register') {
      if (name.trim().length < 2) return setError('Lütfen adını yaz.')
      if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Geçerli bir e-posta adresi yaz.')
      if (password.length < 6) return setError('Şifre en az 6 karakter olmalı.')
      if (password !== password2) return setError('Şifreler eşleşmiyor.')
    }
    setBusy(true)
    try {
      if (mode === 'login') await login(email, password)
      else await register({ name, email, password, level, dailyGoal: goal, avatar })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bir hata oluştu.')
    } finally {
      setBusy(false)
    }
  }

  function switchMode(m: 'login' | 'register') {
    setMode(m)
    setError('')
  }

  return (
    <div className="auth">
      <section className="auth-art">
        <div className="auth-brand">
          <Logo size={52} />
          <span className="brand-ad"><span lang="en">Mystery<b>K</b></span> <small>İngilizce</small></span>
        </div>
        <div className="auth-copy">
          <h1>İngilizcenin<br />sırlarını <em>keşfet.</em></h1>
          <p>A1'den C1'e tüm gramer, binlerce kelime, gerçek hayattan diyaloglar ve eğlenceli etkinlikler. Hepsi tek yerde.</p>
          <ul className="auth-feats">
            <li><span>📘</span>A1–C1 tüm gramer konuları, her biri testli</li>
            <li><span>🃏</span>4.000+ kelime, örnek cümlelerle</li>
            <li><span>🌍</span>Yurt dışında karşılaşacağın 20 durum</li>
            <li><span>🎯</span>Seviyene göre oyunlar ve sınavlar</li>
          </ul>
        </div>
        <div className="floaters" aria-hidden="true">
          {FLOATING.map((w, i) => (
            <span key={w} className="floater" style={{ ['--i' as string]: i }}>{w}</span>
          ))}
        </div>
      </section>

      <section className="auth-panel">
        <button className="icon-btn auth-theme" onClick={toggleTheme} aria-label="Temayı değiştir">{theme === 'dark' ? '☀️' : '🌙'}</button>
        <div className="auth-card">
          <div className="auth-tabs">
            <button className={mode === 'login' ? 'active' : ''} onClick={() => switchMode('login')}>Giriş yap</button>
            <button className={mode === 'register' ? 'active' : ''} onClick={() => switchMode('register')}>Kayıt ol</button>
          </div>

          <h2>{mode === 'login' ? 'Tekrar hoş geldin 👋' : 'Hesabını oluştur ✨'}</h2>
          <p className="muted">{mode === 'login' ? 'Kaldığın yerden devam et.' : 'Birkaç saniye sürer. İlerlemen hesabına kaydedilir.'}</p>

          {mode === 'login' && accounts.length > 0 && (
            <div className="quick-accounts">
              {accounts.map((a) => (
                <button key={a.id} type="button" className={`quick-acc ${email === a.email ? 'sel' : ''}`} onClick={() => setEmail(a.email)}>
                  <span className="avatar sm">{a.avatar}</span>
                  <span>{a.name}</span>
                </button>
              ))}
            </div>
          )}

          <form onSubmit={submit} className="auth-form" noValidate>
            {mode === 'register' && (
              <>
                <label className="field-label">Avatarını seç</label>
                <div className="avatar-pick">
                  {AVATARS.map((a) => (
                    <button type="button" key={a} className={`avatar-opt ${avatar === a ? 'sel' : ''}`} onClick={() => setAvatar(a)}>{a}</button>
                  ))}
                </div>
                <label className="field">
                  <span>Adın</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Örn. Gizem" autoComplete="given-name" />
                </label>
              </>
            )}
            <label className="field">
              <span>E-posta</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ornek@mail.com" autoComplete="email" />
            </label>
            <label className="field">
              <span>Şifre</span>
              <div className="pw">
                <input type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="En az 6 karakter" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
                <button type="button" className="pw-toggle" onClick={() => setShow(!show)}>{show ? 'Gizle' : 'Göster'}</button>
              </div>
            </label>
            {mode === 'register' && (
              <>
                <label className="field">
                  <span>Şifre (tekrar)</span>
                  <input type={show ? 'text' : 'password'} value={password2} onChange={(e) => setPassword2(e.target.value)} autoComplete="new-password" />
                </label>

                <label className="field-label">İngilizce seviyen</label>
                <div className="pick-row levels">
                  {LEVEL_INFO.map((l) => (
                    <button type="button" key={l.level} className={`pick lv-${l.level} ${level === l.level ? 'sel' : ''}`} onClick={() => setLevel(l.level)}>
                      <strong>{l.level}</strong>
                      <small>{l.name}</small>
                    </button>
                  ))}
                </div>

                <label className="field-label">Günlük hedefin</label>
                <div className="pick-row">
                  {GOALS.map((g) => (
                    <button type="button" key={g.xp} className={`pick ${goal === g.xp ? 'sel' : ''}`} onClick={() => setGoal(g.xp)}>
                      <strong>{g.label}</strong>
                      <small>{g.xp} XP · {g.desc}</small>
                    </button>
                  ))}
                </div>
              </>
            )}

            {error && <p className="form-error">⚠️ {error}</p>}

            <button className="btn primary big full" disabled={busy}>
              {busy ? 'Bekle…' : mode === 'login' ? 'Giriş yap' : 'Hesabı oluştur ve başla'}
            </button>
          </form>

          <p className="auth-note">🔒 Hesabın ve ilerlemen yalnızca bu cihazda, bu tarayıcıda saklanır. Şifren şifrelenerek tutulur, hiçbir sunucuya gönderilmez.</p>
        </div>
      </section>
    </div>
  )
}
