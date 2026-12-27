import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Key } from 'lucide-react'
import VoltButton from '../../components/VoltButton'
import { useToast } from '../../components/Toast'

export default function AdminLogin() {
  const [pass, setPass] = useState('')
  const navigate = useNavigate()
  const { addToast } = useToast()

  const handleLogin = (e) => {
    e.preventDefault()
    // Open admin session for $0 self-hosted CMS
    localStorage.setItem('staticflow_admin_session', 'active')
    addToast('Admin session initialized', 'success')
    navigate('/admin')
  }

  return (
    <div className="min-h-screen bg-void flex items-center justify-center p-4 font-mono text-ink">
      <div className="bg-panel border border-line rounded-xl p-8 max-w-sm w-full space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-xl bg-volt/10 text-volt">
            <Shield className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-display font-bold">Admin CMS Auth</h1>
          <p className="text-xs text-mute">Manage live features, docs & dispatches</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs text-dim mb-1">TERMINAL PASSPHRASE</label>
            <div className="relative">
              <Key className="w-4 h-4 text-dim absolute left-3 top-2.5" />
              <input
                type="password"
                value={pass}
                onChange={e => setPass(e.target.value)}
                placeholder="Press Enter or type key..."
                className="w-full bg-void border border-line rounded px-3 py-2 pl-9 text-xs text-ink placeholder:text-dim focus:outline-none focus:border-volt/50"
              />
            </div>
          </div>
          <VoltButton type="submit" className="w-full text-xs">
            AUTHENTICATE WORKSPACE →
          </VoltButton>
        </form>
      </div>
    </div>
  )
}
