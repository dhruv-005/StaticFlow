import { Menu, Github } from 'lucide-react'
import StatusReadout from './StatusReadout'

export default function TopBar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-void/80 backdrop-blur-sm" aria-label="Main toolbar">
      <div className="h-14 flex items-center px-4 gap-4">
        <button onClick={onMenuClick} className="md:hidden text-muted-foreground hover:text-foreground" aria-label="Toggle menu">
          <Menu size={20} />
        </button>
        <StatusReadout />
        <div className="ml-auto flex items-center gap-3">
          <span className="border border-line rounded px-2 py-1 font-mono text-xs text-muted-foreground">⌘K</span>
          <a href="https://github.com/dhruv-005/StaticFlow" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground" aria-label="GitHub repository">
            <Github size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  )
}
