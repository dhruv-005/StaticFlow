import { NavLink, Link } from 'react-router-dom'
import { Home, Terminal, Library, BookOpen, Map, CreditCard, Github } from 'lucide-react'

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/studio', label: 'Studio', icon: Terminal },
  { path: '/library', label: 'Library', icon: Library },
  { path: '/docs', label: 'Docs', icon: BookOpen },
  { path: '/roadmap', label: 'Roadmap', icon: Map },
  { path: '/pricing', label: 'Pricing', icon: CreditCard },
]

export default function Sidebar({ open, onClose }) {
  return (
    <aside className={`fixed inset-y-0 left-0 w-60 border-r border-line bg-void flex flex-col z-40 transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`} aria-label="Main navigation">
      <div className="p-4 border-b border-line">
        <Link to="/" className="flex items-center" onClick={onClose}>
          <span className="text-volt font-mono text-lg">▚</span>
          <span className="font-mono font-medium tracking-widest text-ink ml-2">STATICFLOW</span>
        </Link>
      </div>
      <nav aria-label="Main navigation" className="flex-1 py-4">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            onClick={onClose}
            className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 text-sm relative ${isActive ? 'text-ink' : 'text-mute hover:text-ink hover:bg-raise/50'} aria-current="${isActive ? 'page' : 'false'}`}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
      <div className="mt-auto border-t border-line p-4">
        <a href="https://github.com/dhruv-005/StaticFlow" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-mote hover:text-ink">
          <Github size={16} aria-hidden="true" />
          <span className="font-mono text-xs">dhruv-005/StaticFlow</span>
        </a>
      </div>
    </aside>
  )
}
