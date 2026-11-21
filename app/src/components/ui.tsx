import { useId, type ReactNode } from 'react'
import type { Level } from '../types'
import { LEVEL_ORDER } from '../types'
import { canSpeak, speak } from '../lib/speak'

export function Logo({ size = 42 }: { size?: number }) {
  const gid = `mkg${useId().replace(/:/g, '')}`
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="logo-svg">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset=".55" stopColor="#c026d3" />
          <stop offset="1" stopColor="#fb7185" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill={`url(#${gid})`} />
      <circle cx="32" cy="25" r="10" fill="#fff" />
      <path d="M27 31 L24 48 H40 L37 31 Z" fill="#fff" />
      <circle cx="32" cy="25" r="4" fill={`url(#${gid})`} />
      <circle cx="50" cy="14" r="3" fill="#fde68a" />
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
