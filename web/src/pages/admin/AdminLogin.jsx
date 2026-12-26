import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import VoltButton from '../../components/VoltButton'
import CrosshairCard from '../../components/CrosshairCard'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    supabase.auth.signInWithPassword({ email, password })
      .then(({ data, error }) => {
        if (error) {
          setError(error.message)
        } else {
          window.location.href = '/admin'
        }
      })
      .catch(() => {
        setError('Authentication failed')
      })
  }

  return (
    <CrosshairCard className="text-center max-w-sm mx-auto mt-24">
      <h1 className="font-display font-bold text-2xl">Admin</h1>
      <p className="font-mono text-xs text-mute mb-8">
        authorized personnel only
      </p>
      {error && <p className="text-amberglow font-mono text-xs mt-3">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-mute mb-2">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim outline-none focus:border-volt/40"
            required
          />
        </div>
        <div>
          <label className="block text-sm text-mute mb-2">Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim outline-none focus:border-volt/40"
            required
          />
        </div>
        <VoltButton type="submit" className="w-full">
          SIGN IN &
rarr;
        </VoltButton>
      </form>
    </CrosshairCard>
  )
}
