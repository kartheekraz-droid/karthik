import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import { portals } from '../data/mockData'
import type { PortalRole } from '../context/AuthContext'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<PortalRole>('citizen')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: swap for supabase.auth.signUp({ email, password }) then insert a matching
    // row into `profiles` with this role, per SUPABASE_SETUP.md.
    navigate(`/login?role=${role}`)
  }

  return (
    <div>
      <SiteHeader />
      <div className="wrap flex justify-center py-16">
        <form onSubmit={handleSubmit} className="w-full max-w-md rounded-card border border-line bg-white p-8 shadow-card">
          <h1 className="font-serif text-2xl font-bold text-ink">Create an account</h1>
          <p className="mt-1 text-sm text-muted">Demo signup — no password storage yet.</p>

          <label className="mt-6 block text-sm font-semibold text-ink">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm"
            required
          />

          <label className="mt-4 block text-sm font-semibold text-ink">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-line px-3 py-2 text-sm"
            required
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
            Sign up
          </button>

          <p className="mt-4 text-center text-sm text-muted">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-navy">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
