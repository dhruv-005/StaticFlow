import { createContext, useContext, useState, useEffect } from 'react'

export const ToastContext = createContext()

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const toast = (message, type = 'success') => {
    const id = Date.now() + Math.random()
    const newToast = { id, message, type }
    setToasts(prev => [...prev, newToast])
    autoDismiss(id)
    return id
  }

  const autoDismiss = (id) => {
    const timer = setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
    return () => clearTimeout(timer)
  }

  useEffect(() => {
    return () => {
      // cleanup timeouts on unmount
    }
  }, [])

  return (
    <ToastContext.Provider value={{ toasts, toast }}>
      {children}
      <div role="alert" aria-live="polite" className="fixed bottom-6 right-6 z-50 space-y-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="bg-panel border border-line rounded-lg px-4 py-3 font-mono text-sm flex items-center gap-2 animate-in fade-in-sm"
            style={{ backgroundColor: t.type === 'success' ? 'rgba(0,229,199,0.2)' : 'rgba(255,180,84,0.2)' }}
          >
            {t.type === 'success'
              ? '<svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><stroke class="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m0 0l-7-7h7m0 0l-7 7h7"/><path class="currentColor" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M12 2v4m0 12v-4"/><circle class="currentColor" cx="12" cy="12" r="10"/></svg>'
              : '<svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><stroke class="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>'
            }
            <span className="text-ink">{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = ToastContext
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}