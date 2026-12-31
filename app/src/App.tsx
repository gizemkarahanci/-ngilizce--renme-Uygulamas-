import { lazy, Suspense, useEffect, useState } from 'react'
import { HashRouter, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth'
import { ProgressProvider, useProgress } from './progress'
import { Loading, Logo } from './components/ui'
import AuthPage from './pages/AuthPage'

const Home = lazy(() => import('./pages/Home'))
const GrammarMap = lazy(() => import('./pages/GrammarMap'))
const GrammarLesson = lazy(() => import('./pages/GrammarLesson'))
const Vocabulary = lazy(() => import('./pages/Vocabulary'))
const CategoryPage = lazy(() => import('./pages/CategoryPage'))
const Verbs = lazy(() => import('./pages/Verbs'))
const Activities = lazy(() => import('./pages/Activities'))
const ActivityRun = lazy(() => import('./pages/ActivityRun'))
const Travel = lazy(() => import('./pages/Travel'))
const TravelScenarioPage = lazy(() => import('./pages/TravelScenario'))
const Chat = lazy(() => import('./pages/Chat'))
const Profile = lazy(() => import('./pages/Profile'))

const NAV = [
  { to: '/', label: 'Ana Sayfa', icon: '🏠', end: true },
  { to: '/gramer', label: 'Gramer', icon: '📘' },
  { to: '/kelimeler', label: 'Kelimeler', icon: '🃏' },
  { to: '/fiiller', label: 'Fiil Halleri', icon: '🔤' },
  { to: '/etkinlikler', label: 'Etkinlikler', icon: '🎯' },
  { to: '/seyahat', label: 'Yurt Dışında', icon: '🌍' },
  { to: '/sohbet', label: 'AI Sohbet', icon: '💬' },
]
const BOTTOM = ['/', '/gramer', '/kelimeler', '/etkinlikler']

type Theme = 'light' | 'dark'

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('mk-theme')
      if (saved === 'light' || saved === 'dark') return saved
    } catch { /* ignore */ }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('mk-theme', theme) } catch { /* ignore */ }
  }, [theme])
  return [theme, () => setTheme(theme === 'dark' ? 'light' : 'dark')] as const
}

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Shell() {
  const [theme, toggleTheme] = useTheme()
  const { user } = useAuth()
  const { streak, totalXp } = useProgress()
  const [menu, setMenu] = useState(false)
  const [drawer, setDrawer] = useState(false) // telefonda soldan açılan menü
  const { pathname } = useLocation()
  useEffect(() => { setMenu(false); setDrawer(false) }, [pathname])
  useEffect(() => {
    if (!drawer) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawer(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawer])

  if (!user) return <AuthPage theme={theme} toggleTheme={toggleTheme} />

  return (
    <div className="shell">
      {drawer && <div className="drawer-backdrop" onClick={() => setDrawer(false)} />}
      <aside id="sol-menu" className={`sidebar ${drawer ? 'open' : ''}`} onClick={(e) => { if ((e.target as Element).closest('a')) setDrawer(false) }}>
        <NavLink to="/" className="brand">
          <Logo />
          <span className="brand-ad"><span lang="en">Mystery<b>K</b></span> <small>İngilizce</small></span>
        </NavLink>
        <nav>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className="nav-item">
              <span className="nav-icon">{n.icon}</span>
              <span>{n.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="row">
            <span className="stat-pill" title="Günlük seri">🔥 {streak}</span>
            <span className="stat-pill" title="Toplam XP">⚡ {totalXp}</span>
            <button className="icon-btn" onClick={toggleTheme} aria-label="Temayı değiştir" title="Tema">{theme === 'dark' ? '☀️' : '🌙'}</button>
          </div>
          <NavLink to="/profil" className="user-card">
            <span className="avatar">{user.avatar}</span>
            <span className="user-meta">
              <strong>{user.name}</strong>
              <small>Seviye {user.level} · Profil</small>
            </span>
          </NavLink>
        </div>
      </aside>

      <header className="mobile-top">
        <button className="icon-btn" onClick={() => { setMenu(false); setDrawer(true) }} aria-label="Menüyü aç" aria-expanded={drawer} aria-controls="sol-menu">☰</button>
        <NavLink to="/" className="brand"><Logo size={34} /><span className="brand-ad"><span lang="en">Mystery<b>K</b></span> <small>İngilizce</small></span></NavLink>
        <div className="row">
          <span className="stat-pill">🔥 {streak}</span>
          <span className="stat-pill">⚡ {totalXp}</span>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Temayı değiştir">{theme === 'dark' ? '☀️' : '🌙'}</button>
        </div>
      </header>

      <main className="main">
        <ScrollTop />
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/gramer" element={<GrammarMap />} />
            <Route path="/gramer/:id" element={<GrammarLesson />} />
            <Route path="/kelimeler" element={<Vocabulary />} />
            <Route path="/kelimeler/:level/:cat" element={<CategoryPage />} />
            <Route path="/fiiller" element={<Verbs />} />
            <Route path="/etkinlikler" element={<Activities />} />
            <Route path="/etkinlikler/:kind/:level" element={<ActivityRun />} />
            <Route path="/seyahat" element={<Travel />} />
            <Route path="/seyahat/:id" element={<TravelScenarioPage />} />
            <Route path="/sohbet" element={<Chat />} />
            <Route path="/profil" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <nav className="bottom-nav">
        {NAV.filter((n) => BOTTOM.includes(n.to)).map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} className="bottom-item">
            <span className="nav-icon">{n.icon}</span>
            <span>{n.label}</span>
          </NavLink>
        ))}
        <button className={`bottom-item ${menu ? 'active' : ''}`} onClick={() => setMenu(!menu)}>
          <span className="nav-icon">☰</span>
          <span>Menü</span>
        </button>
      </nav>

      {menu && (
        <div className="sheet-backdrop" onClick={() => setMenu(false)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <NavLink to="/profil" className="user-card">
              <span className="avatar">{user.avatar}</span>
              <span className="user-meta"><strong>{user.name}</strong><small>Seviye {user.level} · Profil</small></span>
            </NavLink>
            <div className="sheet-grid">
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to} end={n.end} className="sheet-item">
                  <span>{n.icon}</span>
                  {n.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <ProgressProvider>
        <HashRouter>
          <Shell />
        </HashRouter>
      </ProgressProvider>
    </AuthProvider>
  )
}
