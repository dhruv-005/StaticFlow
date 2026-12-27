import React, { useState, useEffect } from 'react'
import { Layers, CheckCircle2, Clock } from 'lucide-react'
import VoltButton from '../../components/VoltButton'
import { useToast } from '../../components/Toast'
import { liveFeatures as defaultLive, roadmap as defaultRoadmap } from '../../lib/defaultContent'
import { supabase } from '../../lib/supabase'

export default function FeaturesManager() {
  const [features, setFeatures] = useState(defaultRoadmap)
  const { addToast } = useToast()

  useEffect(() => {
    if (supabase) {
      supabase
        .from('features')
        .select('*')
        .order('id')
        .then(({ data, error }) => {
          if (!error && data && data.length > 0) setFeatures(data)
        })
        .catch(() => {})
    }
  }, [])

  const toggleStatus = (f) => {
    const nextStatus = f.status === 'live' ? 'planned' : 'live'
    const updated = { ...f, status: nextStatus }
    if (supabase) {
      supabase.from('features').upsert(updated).then(() => {}).catch(() => {})
    }
    setFeatures(features.map(item => item.id === f.id ? updated : item))
    addToast(`Feature ${f.id} status set to ${nextStatus.toUpperCase()}`, 'info')
  }

  return (
    <div className="p-6 font-mono text-ink">
      <div className="mb-6">
        <h1 className="text-xl font-display font-bold text-ink">Engine Roadmap & Features</h1>
        <p className="text-xs text-mute mt-1">Status of the 9 live features and 11 pipeline engines</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map(f => (
          <div key={f.id} className="bg-panel border border-line rounded-xl p-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-volt">{f.id}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-raise text-dim">{f.milestone}</span>
              </div>
              <div className="text-xs font-medium text-ink">{f.title}</div>
            </div>
            <button
              onClick={() => toggleStatus(f)}
              className={`px-2.5 py-1 rounded text-[11px] font-bold border transition-colors ${
                f.status === 'live'
                  ? 'bg-volt/10 border-volt/40 text-volt'
                  : 'bg-void border-line text-dim hover:text-mute'
              }`}
            >
              {f.status === 'live' ? 'LIVE' : 'PLANNED'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
