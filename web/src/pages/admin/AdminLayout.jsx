import React from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Shield, LogOut, ArrowLeft, Layers, DollarSign, FileText, Sparkles, Clock, MessageSquare, Mail, Settings, Edit3 } from 'lucide-react'

const adminLinks = [
  { path: '/admin', label: 'Dashboard', icon: Shield, end: true },
  { path: '/admin/content', label: 'Content', icon: Edit3 },
  { path: '/admin/features', label: 'Features', icon: Layers },
  { path: '/admin/pricing', label: 'Pricing', icon: DollarSign },
  { path: '/admin/docs', label: 'Docs', icon: FileText },
  { path: '/admin/prompts', label: 'Prompts', icon: Sparkles },
  { path: '/admin/changelog', label: 'Changelog', icon: Clock },
  { path: '/admin/feedback', label: 'Feedback', icon: MessageSquare },
  { path: '/admin/newsletter', label: 'Newsletter', icon: Mail },
  { path: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('staticflow_admin_session')
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-void text-ink font-mono flex flex-col">
      <header className="border-b border-line bg-panel px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <a href="#/" className="flex items-center gap-2 text-xs text-mute hover:text-ink">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>EXIT TO SITE</span>
          </a>
          <span className="text-line">|</span>
          <span className="text-xs font-bold text-volt">STATICFLOW // CMS</span>
        </div>
        <button onClick={handleLogout} className="text-xs text-dim hover:text-rose-400 flex items-center gap-1.5">
          <LogOut className="w-3.5 h-3.5" />
          <span>TERMINATE SESSION</span>
        </button>
      </header>

      <div className="flex flex-1">
        <aside className="w-52 border-r border-line bg-panel/40 p-3 space-y-1">
          {adminLinks.map(l => {
            const Icon = l.icon
            return (
              <NavLink
                key={l.path}
                to={l.path}
                end={l.end}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors ${
                    isActive ? 'bg-raise text-volt font-bold border border-volt/30' : 'text-mute hover:text-ink'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{l.label}</span>
              </NavLink>
            )
          })}
        </aside>

        <main className="flex-1 p-6 overflow-y-auto max-w-6xl">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
