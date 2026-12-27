import React from 'react'
import { Layers, Sparkles, MessageSquare, Mail, Eye } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const cards = [
    { label: 'LIVE ENGINES', value: '9', sub: 'M1–M3 Active', icon: Sparkles, path: '/admin/features' },
    { label: 'PLANNED ENGINES', value: '11', sub: 'M4–M5 In Pipeline', icon: Layers, path: '/admin/features' },
    { label: 'ACTIVE TIERS', value: '3', sub: 'Community, Hacker, Cloud ($0)', icon: Sparkles, path: '/admin/pricing' },
    { label: 'DOCS ARTICLES', value: '3', sub: 'Quick Start, Architecture, CLI', icon: Layers, path: '/admin/docs' },
  ]

  return (
    <div className="p-6 font-mono text-ink space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-ink">Control Dashboard</h1>
        <p className="text-xs text-mute mt-1">StaticFlow engine runtime & content status</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => {
          const Icon = c.icon
          return (
            <Link key={i} to={c.path} className="bg-panel border border-line hover:border-volt/40 rounded-xl p-5 transition-colors group">
              <div className="flex items-center justify-between text-dim mb-3">
                <span className="text-[11px] uppercase tracking-wider">{c.label}</span>
                <Icon className="w-4 h-4 text-volt group-hover:rotate-12 transition-transform" />
              </div>
              <div className="text-3xl font-display font-bold text-ink">{c.value}</div>
              <div className="text-xs text-mute mt-1">{c.sub}</div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
