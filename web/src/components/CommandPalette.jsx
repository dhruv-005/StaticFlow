import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, CornerDownLeft, Sparkles, FileText, Code2, Layers, DollarSign, MessageSquare, Shield, Clock } from 'lucide-react'

export function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const navigate = useNavigate()
  const inputRef = useRef(null)

  const commands = [
    { id: 'home', title: 'Home', subtitle: 'Overview & terminal preview', icon: Code2, path: '/' },
    { id: 'studio', title: 'Studio', subtitle: 'Launch Gradio workspace', icon: Sparkles, path: '/studio' },
    { id: 'library', title: 'Library', subtitle: 'Explore API registry & templates', icon: Layers, path: '/library' },
    { id: 'docs', title: 'Documentation', subtitle: 'API spec & deployment guides', icon: FileText, path: '/docs' },
    { id: 'roadmap', title: 'Roadmap', subtitle: '9 live features, 11 planned', icon: Clock, path: '/roadmap' },
    { id: 'pricing', title: 'Pricing', subtitle: 'Three $0 tiers', icon: DollarSign, path: '/pricing' },
    { id: 'changelog', title: 'Changelog', subtitle: 'Latest release history', icon: Clock, path: '/changelog' },
    { id: 'feedback', title: 'Feedback', subtitle: 'Send suggestions or bug reports', icon: MessageSquare, path: '/feedback' },
    { id: 'admin', title: 'Admin CMS', subtitle: 'Manage site content & features', icon: Shield, path: '/admin' },
  ]

  const filtered = commands.filter(c =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.subtitle.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        if (open) onClose()
      }
      if (!open) return
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex(i => (i + 1) % (filtered.length || 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex(i => (i - 1 + (filtered.length || 1)) % (filtered.length || 1))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (filtered[selectedIndex]) {
          navigate(filtered[selectedIndex].path)
          onClose()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose, filtered, selectedIndex, navigate])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-void/80 backdrop-blur-sm" onClick={onClose}>
      <div
        className="w-full max-w-xl bg-panel border border-line rounded-xl shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center px-4 py-3 border-b border-line gap-3">
          <Search className="w-4 h-4 text-mute" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a command or search pages..."
            className="flex-1 bg-transparent text-ink placeholder-dim text-sm focus:outline-none font-mono"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono bg-raise border border-line text-mute rounded">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-dim font-mono">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon
              const isSelected = idx === selectedIndex
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(item.path)
                    onClose()
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors font-mono text-sm ${
                    isSelected ? 'bg-raise border border-volt/30 text-ink' : 'text-mute hover:text-ink'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded ${isSelected ? 'text-volt bg-volt/10' : 'text-dim bg-void'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className={`text-sm ${isSelected ? 'text-volt font-medium' : 'text-ink'}`}>{item.title}</div>
                      <div className="text-xs text-dim">{item.subtitle}</div>
                    </div>
                  </div>
                  {isSelected && <CornerDownLeft className="w-3.5 h-3.5 text-volt" />}
                </button>
              )
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-line bg-void/50 flex items-center justify-between text-[11px] font-mono text-dim">
          <span>Navigate with <kbd className="text-mute">↑</kbd> <kbd className="text-mute">↓</kbd></span>
          <span>Select with <kbd className="text-mute">↵</kbd></span>
        </div>
      </div>
    </div>
  )
}

export default CommandPalette
