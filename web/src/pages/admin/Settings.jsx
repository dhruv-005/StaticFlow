import React from 'react'
import { Shield, Database, Cpu } from 'lucide-react'
import { supabase } from '../../lib/supabase'

export default function Settings() {
  return (
    <div className="p-6 font-mono text-ink max-w-3xl space-y-6">
      <div>
        <h1 className="text-xl font-display font-bold text-ink">System Settings</h1>
        <p className="text-xs text-mute mt-1">Environment status and infrastructure health</p>
      </div>

      <div className="bg-panel border border-line rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-volt" />
            <div>
              <div className="text-sm font-bold text-ink">HuggingFace ZeroGPU Studio</div>
              <div className="text-xs text-mute">https://dhruv005-staticflow.hf.space</div>
            </div>
          </div>
          <span className="text-xs text-volt px-2 py-1 rounded bg-volt/10 border border-volt/30">ONLINE</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Database className="w-5 h-5 text-volt" />
            <div>
              <div className="text-sm font-bold text-ink">Supabase CMS Backend</div>
              <div className="text-xs text-mute">{supabase ? 'Active Client Connected' : 'Default Fallback Storage (Offline Mode)'}</div>
            </div>
          </div>
          <span className={`text-xs px-2 py-1 rounded border ${supabase ? 'text-volt bg-volt/10 border-volt/30' : 'text-dim bg-void border-line'}`}>
            {supabase ? 'CONNECTED' : 'LOCAL CACHE'}
          </span>
        </div>
      </div>
    </div>
  )
}
