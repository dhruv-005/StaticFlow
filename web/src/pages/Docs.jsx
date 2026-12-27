import React, { useState } from 'react'
import { useDocs } from '../lib/useDocs'
import Blueprint from '../components/Blueprint'
import MonoTag from '../components/MonoTag'
import CrosshairCard from '../components/CrosshairCard'
import { BookOpen, Search, ArrowRight, Shield, Terminal } from 'lucide-react'

export function Docs() {
  const { docs } = useDocs()
  const [selectedId, setSelectedId] = useState(docs?.[0]?.id || 'doc-1')
  const [search, setSearch] = useState('')

  const activeDoc = (docs || []).find(d => d.id === selectedId) || docs?.[0]

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <div>
          <h1 className="text-2xl font-bold text-ink font-sans">TECHNICAL SPECIFICATION & DOCS</h1>
          <p className="text-xs font-mono text-mute mt-1">Architecture, zero-GPU execution, and voice grammar</p>
        </div>
        <MonoTag variant="volt">SYSTEM_MANUAL_V1.0</MonoTag>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Navigation Sidebar */}
        <div className="space-y-2">
          <div className="text-xs font-mono text-dim uppercase tracking-wider px-2 py-1">SPECIFICATION SECTIONS</div>
          {(docs || []).map((d) => (
            <button
              key={d.id}
              onClick={() => setSelectedId(d.id)}
              className={`w-full text-left p-3 rounded font-mono text-xs flex items-center justify-between transition-colors ${
                (activeDoc?.id === d.id)
                  ? 'bg-panel border-l-2 border-volt text-ink'
                  : 'text-mute hover:text-ink hover:bg-panel/50'
              }`}
            >
              <div className="space-y-0.5">
                <div className="font-bold">{d.title}</div>
                <div className="text-[10px] text-dim">{d.category}</div>
              </div>
              <ArrowRight className={`w-3.5 h-3.5 ${(activeDoc?.id === d.id) ? 'text-volt' : 'text-dim'}`} />
            </button>
          ))}
        </div>

        {/* Content Viewer */}
        <div className="md:col-span-2 space-y-6">
          {activeDoc ? (
            <CrosshairCard className="p-8 space-y-6">
              <div className="space-y-2 border-b border-line pb-4">
                <MonoTag variant="volt">{activeDoc.category}</MonoTag>
                <h2 className="text-2xl font-bold text-ink font-sans">{activeDoc.title}</h2>
                <p className="text-xs font-mono text-mute">{activeDoc.summary}</p>
              </div>

              <div className="text-sm font-sans text-ink leading-relaxed space-y-4">
                <p>{activeDoc.content}</p>
              </div>

              <div className="bg-void p-4 rounded border border-line font-mono text-xs text-mute space-y-2">
                <div className="text-volt">// DETERMINISTIC ZERO-GPU SPEC</div>
                <div>Status: VERIFIED & COMPLIANT</div>
                <div>Latency Target: &lt; 15ms</div>
                <div>Endpoint: https://dhruv005-staticflow.hf.space</div>
              </div>
            </CrosshairCard>
          ) : (
            <div className="text-mute font-mono text-xs p-8 text-center border border-line rounded">
              Select a specification section to view details.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Docs
