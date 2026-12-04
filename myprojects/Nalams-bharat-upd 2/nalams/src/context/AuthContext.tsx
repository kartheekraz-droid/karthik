import { createContext, useContext, useState, type ReactNode } from 'react'

export type PortalRole = 'central' | 'state' | 'collector' | 'pia' | 'field' | 'citizen'

interface Session {
  name: string
  role: PortalRole
}

interface AuthContextValue {
  session: Session | null
  signIn: (name: string, role: PortalRole) => void
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const STORAGE_KEY = 'nalams.session'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as Session) : null
    } catch {
      return null
    }
  })

  const signIn = (name: string, role: PortalRole) => {
    const next = { name, role }
    setSession(next)
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  const signOut = () => {
    setSession(null)
    sessionStorage.removeItem(STORAGE_KEY)
  }

  return <AuthContext.Provider value={{ session, signIn, signOut }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
