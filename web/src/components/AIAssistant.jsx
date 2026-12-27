import React, { useState, useRef, useEffect } from 'react'
import { Sparkles, X, Send, Bot, User } from 'lucide-react'
import VoltButton from './VoltButton'

export function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'StaticFlow AI online. Ask me about our 9 live features, API generation, OWASP security audits, or deployment architecture.'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, open])

  const handleSend = async (e) => {
    e?.preventDefault()
    const query = input.trim()
    if (!query || loading) return

    setMessages(prev => [...prev, { role: 'user', text: query }])
    setInput('')
    setLoading(true)

    try {
      const { Client } = await import('@gradio/client')
      const client = await Client.connect('https://dhruv005-staticflow.hf.space')
      const result = await client.predict('/generate_spec_flow', [query])
      const reply = typeof result?.data?.[0] === 'string'
        ? result.data[0].slice(0, 500) + (result.data[0].length > 500 ? '…' : '')
        : 'Generated spec and flow schema ready in Studio.'
      setMessages(prev => [...prev, { role: 'assistant', text: reply }])
    } catch {
      let fallback = 'StaticFlow is an AI-powered API engineering platform. Generate OpenAPI specs, FastAPI services, and OWASP audits in Studio.'
      const q = query.toLowerCase()
      if (q.includes('price') || q.includes('cost')) {
        fallback = 'StaticFlow is strictly $0 cost. Community, Hacker, and Cloud Engine tiers are completely free.'
      } else if (q.includes('feature') || q.includes('spec') || q.includes('code')) {
        fallback = '9 live features: SF-01 Prompt-to-Spec, SF-02 FastAPI Code, SF-03 Registry, SF-04 Ingest, SF-05 Pytest, SF-06 OWASP, SF-07 Monitor, SF-09 CLI, SF-19 Multi-Provider.'
      }
      setMessages(prev => [...prev, { role: 'assistant', text: fallback }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 font-mono">
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open AI Assistant"
          className="flex items-center gap-2.5 px-4 py-2.5 bg-panel border border-volt/40 hover:border-volt text-ink rounded-full shadow-2xl transition-all group"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-volt opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-volt"></span>
          </span>
          <span className="text-xs font-semibold tracking-wider text-volt">SF // AI</span>
          <Sparkles className="w-3.5 h-3.5 text-volt" />
        </button>
      )}

      {open && (
        <div className="w-80 sm:w-96 bg-panel border border-line rounded-xl shadow-2xl flex flex-col overflow-hidden text-xs">
          <div className="px-4 py-3 bg-raise border-b border-line flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-volt animate-pulse" />
              <span className="font-bold text-ink tracking-wider text-[11px]">STATICFLOW // ASSISTANT</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-dim hover:text-ink">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div ref={scrollRef} className="p-3 h-72 overflow-y-auto space-y-3 bg-void/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.role === 'assistant' && (
                  <div className="w-6 h-6 rounded bg-volt/10 border border-volt/30 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5 text-volt" />
                  </div>
                )}
                <div className={`px-3 py-2 rounded-lg max-w-[82%] ${m.role === 'user' ? 'bg-raise border border-volt/30 text-ink' : 'bg-panel border border-line text-mute'}`}>
                  {m.text}
                </div>
                {m.role === 'user' && (
                  <div className="w-6 h-6 rounded bg-raise border border-line flex items-center justify-center shrink-0">
                    <User className="w-3.5 h-3.5 text-mute" />
                  </div>
                )}
              </div>
            ))}
            {loading && <div className="text-dim text-[11px] pl-8 font-mono">Querying StaticFlow Engine…</div>}
          </div>
          <form onSubmit={handleSend} className="p-2 border-t border-line bg-raise flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about specs, code, audits..."
              className="flex-1 bg-void border border-line rounded px-3 py-1.5 text-xs text-ink placeholder:text-dim focus:outline-none focus:border-volt/50 font-mono"
            />
            <VoltButton type="submit" disabled={loading || !input.trim()} className="px-3 py-1.5 text-xs">
              <Send className="w-3 h-3" />
            </VoltButton>
          </form>
        </div>
      )}
    </div>
  )
}

export default AIAssistant
