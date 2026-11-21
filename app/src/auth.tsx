import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Level } from './types'

// Accounts live only in this browser (localStorage). Passwords are never stored:
// we keep a random salt + PBKDF2-SHA256 hash. Nothing is sent to any server.
const USERS_KEY = 'mk-users'
const SESSION_KEY = 'mk-session'

// Geçici: üyelik/giriş ekranı kapalı. true iken herkes otomatik "Misafir" hesabıyla girer.
// Giriş ekranını geri açmak için false yap.
export const AUTH_DISABLED = true
// Misafir id'si 'misafir' ya da 'misafir-<rastgele>' olur.
// 'guest' kullanılamaz: progress.tsx oturum yokken 'guest' id'sini kullanır ve onu kaydetmez.
// Hesap silinince yeni rastgele id verilir; böylece ilerleme de gerçekten sıfırlanır.
const isGuest = (u: User) => u.id === 'misafir' || u.id.startsWith('misafir-')

function ensureGuest(users: User[]): User[] {
  if (users.some(isGuest)) return users
  const guest: User = {
    id: `misafir-${toHex(crypto.getRandomValues(new Uint8Array(6)))}`,
    name: 'Misafir',
    email: 'misafir@local',
    salt: '',
    hash: '',
    level: 'A1',
    dailyGoal: 20,
    avatar: '🦊',
    createdAt: new Date().toISOString(),
  }
  const next = [...users, guest]
  try { writeUsers(next) } catch { /* ignore */ }
  return next
}

export interface User {
  id: string
  name: string
  email: string
  salt: string
  hash: string
  level: Level
  dailyGoal: number
  avatar: string
  createdAt: string
}

export type PublicUser = Omit<User, 'salt' | 'hash'>

export const AVATARS = ['🦊', '🐼', '🦉', '🐯', '🐙', '🦄', '🐬', '🦁', '🐸', '🐨', '🦋', '🐧']

function readUsers(): User[] {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? '[]')
  } catch {
    return []
  }
}

function writeUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

const toHex = (buf: ArrayBuffer | Uint8Array) =>
  [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')

async function hashPassword(password: string, saltHex: string) {
  if (!window.crypto?.subtle) {
    throw new Error('Tarayıcı güvenli bağlamda değil. Uygulamayı http://localhost adresinden açın.')
  }
  const salt = new Uint8Array(saltHex.match(/../g)!.map((h) => parseInt(h, 16)))
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 150_000, hash: 'SHA-256' }, key, 256)
  return toHex(bits)
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const strip = ({ salt: _s, hash: _h, ...rest }: User): PublicUser => rest

interface AuthApi {
  user: PublicUser | null
  accounts: PublicUser[]
  register: (data: { name: string; email: string; password: string; level: Level; dailyGoal: number; avatar: string }) => Promise<void>
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  updateProfile: (patch: Partial<Pick<User, 'name' | 'level' | 'dailyGoal' | 'avatar'>>) => void
  deleteAccount: () => void
}

const Ctx = createContext<AuthApi | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => (AUTH_DISABLED ? ensureGuest(readUsers()) : readUsers()))
  const [sessionId, setSessionId] = useState<string | null>(() => {
    try { return localStorage.getItem(SESSION_KEY) } catch { return null }
  })

  const persist = useCallback((next: User[]) => {
    writeUsers(next)
    setUsers(next)
  }, [])

  const startSession = (id: string | null) => {
    if (id) localStorage.setItem(SESSION_KEY, id)
    else localStorage.removeItem(SESSION_KEY)
    setSessionId(id)
  }

  const register: AuthApi['register'] = async ({ name, email, password, level, dailyGoal, avatar }) => {
    const mail = email.trim().toLowerCase()
    if (readUsers().some((u) => u.email === mail)) throw new Error('Bu e-posta ile zaten bir hesap var.')
    const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
    const user: User = {
      id: crypto.randomUUID?.() ?? toHex(crypto.getRandomValues(new Uint8Array(16))),
      name: name.trim(),
      email: mail,
      salt,
      hash: await hashPassword(password, salt),
      level,
      dailyGoal,
      avatar,
      createdAt: new Date().toISOString(),
    }
    persist([...readUsers(), user])
    startSession(user.id)
  }

  const login: AuthApi['login'] = async (email, password) => {
    const u = readUsers().find((x) => x.email === email.trim().toLowerCase())
    if (!u || (await hashPassword(password, u.salt)) !== u.hash) throw new Error('E-posta veya şifre hatalı.')
    startSession(u.id)
  }

  const current =
    users.find((u) => u.id === sessionId) ??
    (AUTH_DISABLED ? users.find(isGuest) ?? null : null)

  const api = useMemo<AuthApi>(() => ({
    user: current ? strip(current) : null,
    accounts: users.map(strip),
    register,
    login,
    logout: () => startSession(null),
    updateProfile: (patch) => {
      if (!current) return
      persist(users.map((u) => (u.id === current.id ? { ...u, ...patch } : u)))
    },
    deleteAccount: () => {
      if (!current) return
      localStorage.removeItem(`mk-progress-${current.id}`)
      const rest = users.filter((u) => u.id !== current.id)
      persist(AUTH_DISABLED ? ensureGuest(rest) : rest)
      startSession(null)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [users, current])

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

export function useAuth() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
