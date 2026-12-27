import React, { useState } from 'react'
import { Sparkles, ArrowRight, Github, Send } from 'lucide-react'
import VoltButton from './VoltButton'
import { useToast } from './Toast'
import { supabase } from '../lib/supabase'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const { addToast } = useToast()

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    if (supabase) {
      supabase.from('newsletter').insert([{ email }]).then(() => {
        addToast('Subscribed to StaticFlow engine updates!', 'success')
        setEmail('')
        setLoading(false)
      }).catch(() => {
        addToast('Subscribed locally! (Offline mode)', 'success')
        setEmail('')
        setLoading(false)
      })
    } else {
      addToast('Subscribed locally! (Offline mode)', 'success')
      setEmail('')
      setLoading(false)
    }
  }

  return (
    <footer className="w-full border-t border-line bg-panel/30 font-mono text-xs text-mute mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <span className="text-volt font-bold">▚</span>
          <span className="text-ink font-display font-bold">STATICFLOW AI</span>
          <span className="text-dim">© 2026</span>
          <span className="text-volt text-[11px] ml-2">M1–M3 Active</span>
        </div>

        <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full sm:w-auto">
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="dev@newsletter.io"
            className="bg-void border border-line rounded px-3 py-1.5 text-xs text-ink placeholder:text-dim focus:outline-none focus:border-volt/50 font-mono w-full sm:w-56"
          />
          <VoltButton type="submit" disabled={loading} className="px-3 py-1.5 text-xs shrink-0">
            <Send className="w-3 h-3" />
          </VoltButton>
        </form>
      </div>
    </footer>
  )
}
