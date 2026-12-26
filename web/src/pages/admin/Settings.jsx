import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import VoltButton from '../../components/VoltButton'
import CrosshairCard from '../../components/CrosshairCard'

export default function Settings() {
  const maskedUrl = isSupabaseReady() ? (import.meta.env.VITE_SUPABASE_URL?.substring(0, 20) + '...') : 'Not configured'

  return (
    <CrosshairCard>
      <h1 className="font-display font-bold text-2xl">Settings</h1>
      <p className="font-mono text-sm text-dim mb-4">CONNECTION</p>
      <p className="text-muted text-sm mb-4">{maskedUrl}</p>
      <VoltButton onClick={() => supabase.auth.signOut()} className="w-full mb-4">
        Sign Out
      </VoltButton>
    </CrosshairCard>
  )
}
