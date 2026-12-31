import { useId, type ReactNode } from 'react'
import type { Level } from '../types'
import { LEVEL_ORDER } from '../types'
import { canSpeak, speak } from '../lib/speak'

export function Logo({ size = 42 }: { size?: number }) {
  const gid = `mkg${useId().replace(/:/g, '')}`
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="logo-svg">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b2be0" />
          <stop offset=".55" stopColor="#9333ea" />
          <stop offset="1" stopColor="#db2777" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="22" fill={`url(#${gid})`} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M71 30.3 49.8 18.6 22 34.2V65.8L49.8 81.4 77.5 65.8V51H68.4" stroke="#fff" strokeWidth="9" />
        <path d="M41.2 37.2V63M41.2 53.5 55.8 37.2M47.6 47 56.4 63" stroke="#fde68a" strokeWidth="7.6" />
      </g>
    </svg>
  )
}

export function SpeakButton({ text, size = 'md', label }: { text: string; size?: 'sm' | 'md' | 'lg'; label?: string }) {
  if (!canSpeak()) return null
  return (
    <button
      type="button"
      className={`speak-btn ${size}`}
      onClick={(e) => { e.stopPropagation(); speak(text) }}
      aria-label={`Dinle: ${text}`}
      title="Telaffuzu dinle"
    >
      🔊{label && <span>{label}</span>}
    </button>
  )
}

export function LevelTabs({ value, onChange, extra }: { value: Level; onChange: (l: Level) => void; extra?: (l: Level) => ReactNode }) {
  return (
    <div className="level-tabs" role="tablist">
      {LEVEL_ORDER.map((l) => (
        <button key={l} role="tab" aria-selected={value === l} className={`level-tab lv-${l} ${value === l ? 'active' : ''}`} onClick={() => onChange(l)}>
          <strong>{l}</strong>
          {extra?.(l)}
        </button>
      ))}
    </div>
  )
}

export function Stars({ pct }: { pct: number | undefined }) {
  const n = pct === undefined ? 0 : pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0
  return (
    <span className="stars" aria-label={`${n} yıldız`}>
      {[1, 2, 3].map((i) => <span key={i} className={i <= n ? 'on' : ''}>★</span>)}
    </span>
  )
}

export function Ring({ pct, size = 64, stroke = 7, children, color }: { pct: number; size?: number; stroke?: number; children?: ReactNode; color?: string }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-2)" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color ?? 'var(--primary)'} strokeWidth={stroke}
          strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(100, pct) / 100)} strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: 'stroke-dashoffset .6s ease' }}
        />
      </svg>
      <div className="ring-label">{children}</div>
    </div>
  )
}

export function Loading({ text = 'Yükleniyor…' }: { text?: string }) {
  return (
    <div className="loading">
      <span className="spinner" />
      <span>{text}</span>
    </div>
  )
}
