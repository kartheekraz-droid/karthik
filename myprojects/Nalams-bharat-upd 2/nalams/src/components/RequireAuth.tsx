import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth, type PortalRole } from '../context/AuthContext'

export default function RequireAuth({ role, children }: { role: PortalRole; children: ReactNode }) {
  const { session } = useAuth()

  if (!session || session.role !== role) {
    return <Navigate to={`/login?role=${role}`} replace />
  }

  return <>{children}</>
}
