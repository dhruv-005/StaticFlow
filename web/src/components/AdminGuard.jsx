import React from 'react'
import { Navigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../lib/useAuth'
import { ShieldX } from 'lucide-react'

export function AdminGuard({ children }) {
  const { isAuthenticated, isAdmin, loading, user } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-xs font-mono text-volt tracking-widest animate-pulse">VERIFYING_CLEARANCE...</div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to={'/login?next=' + encodeURIComponent(location.pathname)} replace />
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-panel border border-line rounded p-8 text-center space-y-4">
          <ShieldX className="w-10 h-10 text-amberglow mx-auto" />
          <div className="text-sm font-mono text-ink font-bold">ACCESS_DENIED // INSUFFICIENT_CLEARANCE</div>
          <p className="text-xs font-mono text-mute leading-relaxed">
            Operator <span className="text-ink">{user?.email}</span> holds role
            <span className="text-amberglow"> [{user?.role || 'user'}]</span>.
            The admin console is restricted to authorized developers and administrators.
          </p>
          <Link to="/" className="inline-block text-xs font-mono text-volt hover:underline">← Return to public site</Link>
        </div>
      </div>
    )
  }

  return children
}
export default AdminGuard
