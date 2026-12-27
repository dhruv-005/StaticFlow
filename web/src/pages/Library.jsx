import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePrompts } from '../lib/usePrompts'
import { useToast } from '../components/Toast'
import TerminalWindow from '../components/TerminalWindow'
import MonoTag from '../components/MonoTag'
import VoltButton from '../components/VoltButton'
import { Copy, Terminal, Search, Sparkles } from 'lucide-react'

export function Library() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { prompts } = usePrompts()
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('ALL')

  const categories = ['ALL', ...Array.from(new Set((prompts || []).map(p => p.category || 'General')))]

  const filtered = (prompts || []).filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.prompt.toLowerCase().includes(search.toLowerCase())
    const matchesCat = selectedCategory === 'ALL' || p.category === selectedCategory
    return matchesSearch && matchesCat
  })

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <h1 className="text-2xl font-bold text-ink font-sans">PROMPT REPERTORY</h1>
          <p className="text-xs font-mono text-mute mt-1">Deterministic prompt architectures for 9 neural engines</p>
        </div>
        <MonoTag variant="volt">{filtered.length} PROMPTS LOADED</MonoTag>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-mute absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search prompts or engines..."
            className="w-full bg-void border border-line rounded pl-9 pr-4 py-2 text-xs font-mono text-ink placeholder:text-dim focus:outline-none focus:border-volt"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-mono rounded whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-volt text-void font-bold'
                  : 'bg-panel border border-line text-mute hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <TerminalWindow key={item.id} title={item.engine || "PROMPT_DESCRIPTOR"} className="h-full flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-ink">{item.title}</span>
                <span className="text-[10px] font-mono text-dim">{item.category}</span>
              </div>
              <div className="text-xs font-mono text-mute bg-void p-3 rounded border border-line select-all leading-relaxed max-h-40 overflow-y-auto">
                {item.prompt}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-line/50 mt-4">
              <VoltButton
                variant="ghost"
                className="text-xs p-1"
                onClick={() => {
                  navigator.clipboard.writeText(item.prompt)
                  toast({ title: 'COPIED', message: 'Prompt copied to clipboard.', type: 'success' })
                }}
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </VoltButton>

              <VoltButton
                variant="outline"
                className="text-xs py-1"
                onClick={() => navigate('/studio')}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Run in Studio</span>
              </VoltButton>
            </div>
          </TerminalWindow>
        ))}
      </div>
    </div>
  )
}

export default Library
