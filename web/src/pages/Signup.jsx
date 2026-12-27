import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../lib/useAuth'
import { useToast } from '../components/Toast'
import CrosshairCard from '../components/CrosshairCard'
import VoltButton from '../components/VoltButton'
import MonoTag from '../components/MonoTag'
import { UserPlus } from 'lucide-react'

export function Signup() {
  const navigate = useNavigate()
  const { signUp } = useAuth()
  const { toast } = useToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password.length < 6) {
      toast({ title: 'WEAK KEY', message: 'Password must be at least 6 characters.', type: 'error' })
      return
    }
    if (password !== confirm) {
      toast({ title: 'MISMATCH', message: 'Passwords do not match.', type: 'error' })
      return
    }
    setBusy(true)
    signUp(email, password).then(({ error }) => {
      setBusy(false)
      if (error) {
        toast({ title: 'PROVISION FAILED', message: error.message || 'Could not create account.', type: 'error' })
        return
      }
      toast({ title: 'OPERATOR PROVISIONED', message: 'Welcome to StaticFlow.', type: 'success' })
      navigate('/')
    })
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <CrosshairCard className="max-w-md w-full p-8 space-y-6">
        <div className="space-y-2 text-center">
          <MonoTag variant="volt">NEW_OPERATOR</MonoTag>
          <h1 className="text-2xl font-bold text-ink font-sans">Provision Access</h1>
          <p className="text-xs font-mono text-mute">Free tier · all 9 live engines · zero cost</p>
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
              placeholder="min 6 chars"
              className="w-full bg-void border border-line rounded px-3 py-2 text-xs font-mono text-ink placeholder:text-dim focus:outline-none focus:border-volt" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-mono text-mute uppercase">Confirm Password</label>
            <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required
              placeholder="repeat password"
              className="w-full bg-void border border-line rounded px-3 py-2 text-xs font-mono text-ink placeholder:text-dim focus:outline-none focus:border-volt" />
          </div>
          <VoltButton variant="solid" type="submit" className="w-full justify-center text-xs" disabled={busy}>
            <UserPlus className="w-4 h-4" />
            <span>{busy ? 'Provisioning...' : 'Provision Operator'}</span>
          </VoltButton>
        </form>
        <div className="text-center text-xs font-mono text-dim">
          Already provisioned? <Link to="/login" className="text-volt hover:underline">Log in</Link>
        </div>
      </CrosshairCard>
    </div>
  )
}
export default Signup
