import { useState } from 'react'
import { AUTH_DISABLED, AVATARS, useAuth } from '../auth'
import { useProgress } from '../progress'
import { GRAMMAR } from '../data/grammar'
import VoiceSettings from '../components/VoiceSettings'
import { LEVEL_ORDER, type Level } from '../types'

export default function Profile() {
  const { user, logout, updateProfile, deleteAccount } = useAuth()
  const { totalXp, streak, state, reset } = useProgress()
  const [name, setName] = useState(user!.name)
  const [saved, setSaved] = useState(false)
  const badges = LEVEL_ORDER.filter((l) => (state.activities[`seviye-sinavi:${l}`] ?? 0) >= 70)
  const activeDays = Object.values(state.days).filter((d) => d.xp > 0).length

  const save = () => {
    if (name.trim().length < 2) return
    updateProfile({ name: name.trim() })
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="page narrow">
      <section className="profile-head">
        <span className="avatar xl">{user!.avatar}</span>
        <div>
          <h1>{user!.name}</h1>
          <p className="muted">{user!.email} · {new Date(user!.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })} tarihinden beri</p>
          <div className="row">
            {badges.map((b) => <span key={b} className={`badge earned sm lv-${b}`}>🏅<small>{b}</small></span>)}
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stat-card"><span className="stat-icon">⚡</span><div><strong>{totalXp}</strong><span>toplam XP</span></div></div>
        <div className="stat-card"><span className="stat-icon">🔥</span><div><strong>{streak}</strong><span>günlük seri</span></div></div>
        <div className="stat-card"><span className="stat-icon">📅</span><div><strong>{activeDays}</strong><span>aktif gün</span></div></div>
        <div className="stat-card"><span className="stat-icon">📘</span><div><strong>{Object.values(state.grammar).filter((g) => g.done).length}/{GRAMMAR.length}</strong><span>gramer</span></div></div>
      </section>

      <section className="lesson-section">
        <h2>Profil ayarları</h2>
        <label className="field">
          <span>Adın</span>
          <div className="row nowrap">
            <input value={name} onChange={(e) => setName(e.target.value)} />
            <button className="btn primary" onClick={save}>{saved ? '✓ Kaydedildi' : 'Kaydet'}</button>
          </div>
        </label>

        <label className="field-label">Avatar</label>
        <div className="avatar-pick">
          {AVATARS.map((a) => (
            <button key={a} className={`avatar-opt ${user!.avatar === a ? 'sel' : ''}`} onClick={() => updateProfile({ avatar: a })}>{a}</button>
          ))}
        </div>

        <label className="field-label">Seviyen</label>
        <div className="chip-filter">
          {LEVEL_ORDER.map((l) => (
            <button key={l} className={user!.level === l ? 'active' : ''} onClick={() => updateProfile({ level: l as Level })}>{l}</button>
          ))}
        </div>

        <label className="field-label">Günlük hedef</label>
        <div className="chip-filter">
          {[20, 50, 100, 150].map((g) => (
            <button key={g} className={user!.dailyGoal === g ? 'active' : ''} onClick={() => updateProfile({ dailyGoal: g })}>{g} XP</button>
          ))}
        </div>
      </section>

      <VoiceSettings />

      <section className="lesson-section">
        <h2>Hesap</h2>
        <p className="muted">🔒 Hesabın ve ilerlemen yalnızca bu tarayıcıda saklanır. Tarayıcı verilerini silersen ilerlemen de silinir.</p>
        <div className="row">
          {!AUTH_DISABLED && <button className="btn ghost" onClick={logout}>↩ Çıkış yap</button>}
          <button className="btn ghost danger-text" onClick={() => { if (confirm('Tüm ilerlemen (XP, konular, kelimeler, skorlar) sıfırlanacak. Emin misin?')) reset() }}>İlerlemeyi sıfırla</button>
          <button className="btn ghost danger-text" onClick={() => { if (confirm('Hesabın ve tüm ilerlemen kalıcı olarak silinecek. Emin misin?')) deleteAccount() }}>Hesabı sil</button>
        </div>
      </section>
    </div>
  )
}
