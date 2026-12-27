import React from 'react'
import { useFeatures } from '../lib/useFeatures'
import MonoTag from '../components/MonoTag'
import CrosshairCard from '../components/CrosshairCard'
import Blueprint from '../components/Blueprint'
import { CheckCircle2, Clock, Sparkles } from 'lucide-react'

export function Roadmap() {
  const { live, roadmap } = useFeatures()

  return (
    <div className="space-y-12 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <h1 className="text-2xl font-bold text-ink font-sans">ENGINE SPECIFICATION MATRIX (20)</h1>
          <p className="text-xs font-mono text-mute mt-1">9 Production ZeroGPU Engines // 11 Scheduled Engines</p>
        </div>
        <div className="flex items-center gap-2">
          <MonoTag variant="volt">09 LIVE</MonoTag>
          <MonoTag variant="dim">11 PLANNED</MonoTag>
        </div>
      </div>

      {/* Live Engines Section */}
      <div className="space-y-4">
        <h2 className="text-sm font-mono text-volt uppercase tracking-wider flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>PRODUCTION LIVE ENGINES (SF-01 TO SF-19)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(live || []).map((item) => (
            <CrosshairCard key={item.id || item.engine_id} className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <MonoTag variant="volt">{item.engine_id}</MonoTag>
                <span className="text-[10px] font-mono text-volt bg-volt/10 px-2 py-0.5 rounded border border-volt/20">LIVE</span>
              </div>
              <div className="text-sm font-bold text-ink font-sans">{item.name}</div>
              <div className="text-xs font-sans text-mute">{item.tagline || item.description}</div>
            </CrosshairCard>
          ))}
        </div>
      </div>

      {/* Planned Engines Section */}
      <div className="space-y-4">
        <h2 className="text-sm font-mono text-mute uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-dim" />
          <span>PLANNED & IN-DEVELOPMENT PIPELINE (11 ENGINES)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(roadmap || []).map((item) => (
            <CrosshairCard key={item.engine_id} className="p-4 space-y-2 border-line/60 bg-panel/40">
              <div className="flex items-center justify-between">
                <MonoTag variant="dim">{item.engine_id}</MonoTag>
                <span className="text-[10px] font-mono text-dim border border-line px-2 py-0.5 rounded">{item.quarter || 'PLANNED'}</span>
              </div>
              <div className="text-sm font-bold text-mute font-sans">{item.name}</div>
              <div className="text-xs font-mono text-dim">Deterministic transformer pipeline in training</div>
            </CrosshairCard>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Roadmap
