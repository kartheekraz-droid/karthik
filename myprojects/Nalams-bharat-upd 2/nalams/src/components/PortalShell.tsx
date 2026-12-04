import type { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

interface NavItem {
  label: string
  to: string
}

interface PortalShellProps {
  title: string
  navItems: NavItem[]
  children: ReactNode
}

export default function PortalShell({ title, navItems, children }: PortalShellProps) {
  const { session, signOut } = useAuth()
  const { lang, setLang } = useLanguage()
  const navigate = useNavigate()

  const handleSignOut = () => {
    signOut()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-paper">
      <aside className="flex w-64 flex-col border-r border-line bg-white p-6">
        <div className="font-serif text-lg font-bold text-navy">NALAMS</div>
        <div className="mt-1 text-xs uppercase tracking-wide text-muted">{title}</div>

        <nav className="mt-8 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-lg px-3 py-2 text-sm text-ink transition-colors hover:bg-navy/5 hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto space-y-3 pt-8">
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as 'en' | 'hi' | 'te')}
            className="w-full rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink"
          >
            <option value="en">EN</option>
            <option value="hi">HI</option>
            <option value="te">TE</option>
          </select>

          <div className="text-xs text-muted">Signed in as {session?.name ?? 'Guest'}</div>
          <button
            onClick={handleSignOut}
            className="w-full rounded-full border border-line px-3 py-1.5 text-sm text-ink transition-colors hover:border-navy hover:text-navy"
          >
            Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  )
}
