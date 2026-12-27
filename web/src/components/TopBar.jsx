import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import StatusReadout from './StatusReadout'
import VoltButton from './VoltButton'
import ThemeToggle from './ThemeToggle'
import { useAuth } from '../lib/useAuth'
import { Command, Zap, LogIn, LogOut, UserCircle } from 'lucide-react'

export function TopBar() {
  const navigate = useNavigate()
  const { isAuthenticated, isAdmin, user, signOut } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSignOut = () => {
    setMenuOpen(false)
    signOut().then(() => navigate('/'))
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-void/90 backdrop-blur px-4 md:px-8 h-16 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2.5 focus:outline-none">
          <div className="w-8 h-8 rounded bg-volt text-void flex items-center justify-center font-mono font-bold text-sm shadow-[0_0_12px_rgba(0,229,199,0.3)]">▚</div>
          <div className="flex flex-col">
            <span className="font-bold text-sm font-sans tracking-wider text-ink leading-tight">STATICFLOW</span>
            <span className="text-[10px] font-mono text-volt leading-tight">AI</span>
          </div>
        </Link>
        <StatusReadout />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded bg-panel border border-line text-xs font-mono text-mute hover:text-ink hover:border-volt/40 transition-colors"
          aria-label="Open Command Palette"
        >
          <Command className="w-3.5 h-3.5 text-volt" />
          <span>Quick Actions</span>
          <kbd className="bg-raise px-1.5 py-0.5 rounded text-[10px] border border-line text-dim">⌘K</kbd>
        </button>

        <ThemeToggle />

        {!isAuthenticated ? (
          <>
            <VoltButton variant="ghost" className="text-xs py-1.5" onClick={() => navigate('/login')}>
              <LogIn className="w-3.5 h-3.5" />
              <span>Log In</span>
            </VoltButton>
            <VoltButton variant="solid" className="text-xs py-1.5" onClick={() => navigate('/signup')}>
              <Zap className="w-3.5 h-3.5" />
              <span>Get Access</span>
            </VoltButton>
          </>
        ) : (
          <div className="relative">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="flex items-center gap-2 px-3 py-1.5 rounded bg-panel border border-line text-xs font-mono text-ink hover:border-volt/40 transition-colors"
              aria-label="Account menu"
            >
              <UserCircle className="w-4 h-4 text-volt" />
              <span className="hidden md:inline max-w-[140px] truncate">{user?.email}</span>
              {isAdmin && <span className="text-[9px] font-mono bg-volt/10 text-volt border border-volt/20 px-1.5 py-0.5 rounded uppercase">{user?.role}</span>}
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-panel border border-line rounded shadow-lg py-1 z-50">
                {isAdmin && (
                  <button onClick={() => { setMenuOpen(false); navigate('/admin') }} className="w-full text-left px-3 py-2 text-xs font-mono text-volt hover:bg-raise transition-colors">
                    ADMIN CONSOLE
                  </button>
                )}
                <button onClick={handleSignOut} className="w-full text-left px-3 py-2 text-xs font-mono text-mute hover:text-ink hover:bg-raise transition-colors flex items-center gap-2">
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
export default TopBar
