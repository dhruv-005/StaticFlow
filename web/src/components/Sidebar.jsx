import React from 'react'
import { NavLink } from 'react-router-dom'
import { Code2, Sparkles, Layers, FileText, Clock, DollarSign, MessageSquare, Shield, X } from 'lucide-react'

const navItems = [
  { path: '/', label: 'Overview', icon: Code2 },
  { path: '/studio', label: 'Studio (ZeroGPU)', icon: Sparkles, badge: 'LIVE' },
  { path: '/library', label: 'API Registry', icon: Layers },
  { path: '/docs', label: 'Documentation', icon: FileText },
  { path: '/roadmap', label: 'Roadmap (9/20)', icon: Clock },
  { path: '/pricing', label: 'Pricing ($0)', icon: DollarSign },
  { path: '/changelog', label: 'Changelog', icon: Clock },
  { path: '/feedback', label: 'Feedback', icon: MessageSquare },
  { path: '/admin', label: 'Admin CMS', icon: Shield },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-void/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-12 z-40 lg:z-10 h-[calc(100vh-3rem)] w-60 shrink-0 border-r border-line bg-panel/95 lg:bg-panel/50 backdrop-blur-md flex flex-col justify-between p-3 transition-transform duration-200 ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-1">
          <div className="flex items-center justify-between px-2 py-1 mb-2 lg:hidden">
            <span className="text-xs text-dim font-bold">NAVIGATION</span>
            <button onClick={onClose} className="text-dim hover:text-ink">
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="space-y-1" aria-label="Main navigation">
            {navItems.map(item => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `relative flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono transition-colors ${
                      isActive
                        ? 'bg-raise text-volt font-bold border border-volt/30'
                        : 'text-mute hover:text-ink hover:bg-raise/50'
                    }`
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-volt/10 text-volt font-bold border border-volt/30">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              )
            })}
          </nav>
        </div>

        <div className="pt-3 border-t border-line text-[11px] text-dim flex items-center justify-between px-2">
          <span>StaticFlow Engine</span>
          <span className="text-volt">v1.2.0</span>
        </div>
      </aside>
    </>
  )
}
