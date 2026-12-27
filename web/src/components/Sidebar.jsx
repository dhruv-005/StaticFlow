import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Terminal, BookOpen, Layers, DollarSign, History, MessageSquare } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/studio', label: 'Studio (ZeroGPU)', icon: Terminal, badge: 'LIVE' },
  { to: '/library', label: 'API Registry', icon: Layers },
  { to: '/docs', label: 'Documentation', icon: BookOpen },
  { to: '/roadmap', label: 'Roadmap (9/20)', icon: Layers },
  { to: '/pricing', label: 'Pricing ($0)', icon: DollarSign },
  { to: '/changelog', label: 'Changelog', icon: History },
  { to: '/feedback', label: 'Feedback', icon: MessageSquare }
]

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-line bg-panel shrink-0 hidden md:flex flex-col justify-between p-4 sticky top-16 h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="text-[10px] font-mono text-dim uppercase tracking-wider px-3">NAVIGATION</div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2 rounded text-xs font-mono transition-colors ${
                      isActive ? 'bg-raise text-volt border-l-2 border-volt' : 'text-mute hover:text-ink hover:bg-raise/50'
                    }`
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] font-mono bg-volt/10 text-volt border border-volt/20 px-1.5 py-0.5 rounded">{item.badge}</span>
                  )}
                </NavLink>
              )
            })}
          </nav>
        </div>
      </div>
      <div className="pt-4 border-t border-line text-[11px] font-mono text-dim flex items-center justify-between px-2">
        <span>StaticFlow Engine</span>
        <span className="text-volt">v1.2.0</span>
      </div>
    </aside>
  )
}
export default Sidebar
