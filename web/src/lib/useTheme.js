import { useState, useEffect } from 'react'

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('staticflow_theme') || 'dark' } catch (e) { return 'dark' }
  })

  useEffect(() => {
    const rootEl = document.documentElement
    rootEl.classList.remove('light', 'dark')
    rootEl.classList.add(theme)
    try { localStorage.setItem('staticflow_theme', theme) } catch (e) {}
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme, setTheme, isDark: theme === 'dark' }
}

export default useTheme
