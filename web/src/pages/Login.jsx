import React, { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { useAuth } from '../lib/useAuth'
import { useToast } from '../components/Toast'
import CrosshairCard from '../components/CrosshairCard'
import VoltButton from '../components/VoltButton'
import MonoTag from '../components/MonoTag'
import { LogIn, Terminal } from 'lucide-react'

export function Login() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { signIn } = useAuth()
  const { toast } = useToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setBusy(true)
    signIn(email, password).then(({ error }) => {
      setBusy(false)
      if (error) {
        toast({ title: 'AUTH FAILED', message: error.message || 'Invalid credentials.', type: 'error' })
        return
      }
      toast({ title: 'ACCESS GRANTED', message: 'Operator session established.', type: 'success' })
      const next = params.get('next')
      navigate(next && next.startsWith('/') ? next : '/')
    })
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <CrosshairCard className="max-w-md w-full p-8 space-y-6">
        <div className="space-y-2 text-center">
          <MonoTag variant="volt">OPERATOR_AUTH</MonoTag>
          <h1 className="text-2xl font-bold text-ink font-sans">Access Terminal</h1>
          <p className="text-xs font-mono text-mute">Authenticate to unlock studio, keys & monitoring</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-mono text-mute uppercase">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
              placeholder="operator@domain.com"
              className="w-full bg-void border border-line rounded px-3 py-2 text-xs font-mono text-ink placeholder:text-dim focus:outline-none focus:border-volt" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-mute uppercase">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
              placeholder="••••••••"
              className="w-full bg-void border border-line rounded px-3 py-2 text-xs font-mono text-ink placeholder:text-dim focus:outline-none focus:border-volt" />
          </div>
          <VoltButton variant="solid" type="submit" className="w-full justify-center text-xs" disabled={busy}>
            <LogIn className="w-4 h-4" />
            <span>{busy ? 'Verifying...' : 'Establish Session'}</span>
          </VoltButton>
        </form>
        <div className="text-center text-xs font-mono text-dim">
          No operator account? <Link to="/signup" className="text-volt hover:underline">Request access</Link>
        </div>
        <div className="text-[10px] font-mono text-dim text-center border-t border-line pt-3 flex items-center justify-center gap-1.5">
          <Terminal className="w-3 h-3" />
          <span>Admin clearance is role-provisioned (e.g. admin@… emails)</span>
        </div>
      </CrosshairCard>
    </div>
  )
}
export default Login
