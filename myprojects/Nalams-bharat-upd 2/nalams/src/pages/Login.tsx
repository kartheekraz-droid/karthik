import { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import { useAuth, type PortalRole } from '../context/AuthContext'
import { portals } from '../data/mockData'

export default function Login() {
  const [searchParams] = useSearchParams()
  const preselected = (searchParams.get('role') as PortalRole | null) ?? 'central'

  const [role, setRole] = useState<PortalRole>(preselected)
  const [name, setName] = useState('')
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: swap for supabase.auth.signInWithPassword({ email, password })
    // then look up profiles.role for the authenticated user instead of this selector.
    signIn(name || 'Demo User', role)
    navigate(portals.find((p) => p.role === role)?.path ?? '/')
  }

  return (
    <div>
      <SiteHeader />
      <div className="wrap flex justify-center py-16">
        <form onSubmit={handleSubmit} className="w-full max-w-md rounded-card border border-line bg-white p-8 shadow-card">
          <h1 className="font-serif text-2xl font-bold text-ink">Sign in</h1>
          <p className="mt-1 text-sm text-muted">Choose your portal to continue.</p>

          <label className="mt-6 block text-sm font-semibold text-ink">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm"
          />

          <label className="mt-4 block text-sm font-semibold text-ink">Portal</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as PortalRole)}
            className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm"
          >
            {portals.map((p) => (
              <option key={p.role} value={p.role}>
                {p.name}
              </option>
            ))}
          </select>

          <button type="submit" className="mt-6 w-full rounded-full bg-navy py-2.5 text-sm font-semibold text-white">
            Continue
          </button>

          <p className="mt-4 text-center text-sm text-muted">
            New here?{' '}
            <Link to="/signup" className="font-semibold text-navy">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
