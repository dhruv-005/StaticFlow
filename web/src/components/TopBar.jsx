import React from 'react'
import { Search, Github, Menu } from 'lucide-react'
import StatusReadout from './StatusReadout'
import VoiceInput from './VoiceInput'

export default function TopBar({ onOpenPalette, onToggleSidebar }) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-line bg-void/80 backdrop-blur-md px-4 py-2.5 flex items-center justify-between font-mono">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          aria-label="Toggle navigation"
          className="lg:hidden p-1.5 text-mute hover:text-ink border border-line rounded"
        >
          <Menu className="w-4 h-4" />
        </button>
        <a href="#/" className="flex items-center gap-2 text-ink font-display font-bold tracking-wider text-sm">
          <span className="text-volt">▚</span>
          <span>STATICFLOW</span>
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-volt/10 text-volt border border-volt/30">AI</span>
        </a>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onOpenPalette}
          aria-label="Search or command palette"
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-line bg-panel hover:border-volt/40 text-xs text-mute transition-colors"
        >
          <Search className="w-3.5 h-3.5 text-dim" />
          <span className="hidden sm:inline">Command Palette...</span>
          <kbd className="hidden sm:inline px-1.5 py-0.5 text-[10px] bg-raise rounded border border-line text-dim">⌘K</kbd>
        </button>

        <VoiceInput />
        <StatusReadout />

        <a
          href="https://github.com/dhruv-005/StaticFlow"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub repository"
          className="p-1.5 text-mute hover:text-ink border border-line rounded-lg hover:border-volt/40 transition-colors"
        >
          <Github className="w-4 h-4" />
        </a>
      </div>
    </header>
  )
}
