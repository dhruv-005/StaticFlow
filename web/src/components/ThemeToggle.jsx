import React from 'react'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../lib/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
      className="p-2 rounded border border-line bg-panel text-mute hover:text-volt hover:border-volt/40 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-volt"
    >
      {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  )
}
export default ThemeToggle
