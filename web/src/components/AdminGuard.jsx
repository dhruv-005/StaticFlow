import { useState, useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { supabase, isSupabaseReady } from '../lib/supabase'

export default function AdminGuard({ children }) {
  const [session, setSession] = useState(undefined)
  const location = useLocation()

  useEffect(() => {
    if (!isSupabaseReady()) {
      setSession(undefined)
      return
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
    })
    supabase.auth.onAuthStateChange((_e, s) => setSession(s))
  }, [])

  if (!isSupabaseReady()) {
    return (
      <div className="min-h-screen bg-void text-ink font-display flex items-center justify-center">
        <div className="bg-panel border border-line rounded-xl p-8 text-center max-w-md">
          <h3 className="font-display font-bold text-2xl mb-2">Supabase Required</h3>
          <p className="font-mono text-sm text-dim mb-6">
            Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env
          </p>
        </div>
      </div>
    )
  }

  if (session === undefined) {
    return (
      <div className="min-h-screen bg-void text-ink font-display flex items-center justify-center">
        <p className="font-mono text-sm text-dim">checking auth…</p>
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}
