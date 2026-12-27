import React from 'react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="w-full border-t border-line bg-panel/50 mt-auto py-8 px-4 md:px-8">
      <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-mute">
        <div className="flex items-center gap-2">
          <span className="text-volt font-bold">▚ STATICFLOW AI</span>
          <span className="text-dim">© {new Date().getFullYear()}</span>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-dim">
          <Link to="/studio" className="hover:text-volt transition-colors">Studio</Link>
          <Link to="/library" className="hover:text-volt transition-colors">Registry</Link>
          <Link to="/docs" className="hover:text-volt transition-colors">Docs</Link>
          <Link to="/pricing" className="hover:text-volt transition-colors">Pricing</Link>
          <Link to="/changelog" className="hover:text-volt transition-colors">Changelog</Link>
          <Link to="/feedback" className="hover:text-volt transition-colors">Feedback</Link>
        </div>
        <div className="text-[11px] text-dim flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-volt animate-pulse" />
          <span>ZeroGPU Nodes Active</span>
        </div>
      </div>
    </footer>
  )
}
export default Footer
