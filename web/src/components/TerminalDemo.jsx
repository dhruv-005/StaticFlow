import React, { useState, useEffect, useRef } from 'react'

const SEQUENCE = [
  { t: 'cmd', x: 'staticflow generate "billing API with Stripe webhooks + JWT auth"' },
  { t: 'sys', x: '⟨ SF-01 OPENAPI ARCHITECT ENGAGED ⟩' },
  { t: 'out', x: '→ Parsing intent ......... OK' },
  { t: 'out', x: '→ Synthesizing contract ... OK  [14 endpoints · 9 schemas]' },
  { t: 'ok',  x: '✓ openapi.yaml — schema-valid, RFC 7807 error models' },
  { t: 'cmd', x: 'staticflow deploy ./openapi.yaml --live' },
  { t: 'out', x: '→ Provisioning edge runtime ......' },
  { t: 'ok',  x: '✓ LIVE URL → https://api.staticflow.io/v1/xK9mQ2wR' },
  { t: 'ok',  x: '✓ SECRET KEY → sk_live_••••••••••3f2a' },
  { t: 'cmd', x: 'staticflow verify --owasp --contract-tests' },
  { t: 'out', x: '→ Fuzzing 14 endpoints · 218 assertions ...' },
  { t: 'ok',  x: '✓ SECURITY: 0 critical · 0 high · auth enforced' },
  { t: 'ok',  x: '✓ TESTS: 218/218 passed — contract verified' },
  { t: 'cmd', x: 'staticflow monitor --enable' },
  { t: 'ok',  x: '✓ MONITORING: p99=42ms · uptime 99.98% · alerts armed' }
]

const COLOR = { cmd: 'text-ink', sys: 'text-dim', out: 'text-mute', ok: 'text-volt' }

export function TerminalDemo() {
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [history, setHistory] = useState([])
  const scrollRef = useRef(null)

  useEffect(() => {
    if (lineIdx >= SEQUENCE.length) {
      const reset = setTimeout(() => { setHistory([]); setLineIdx(0); setCharIdx(0) }, 6000)
      return () => clearTimeout(reset)
    }
    const line = SEQUENCE[lineIdx]
    const speed = line.t === 'cmd' ? 32 : 12
    if (charIdx < line.x.length) {
      const timer = setTimeout(() => setCharIdx((c) => c + 1), speed)
      return () => clearTimeout(timer)
    }
    const next = setTimeout(() => {
      setHistory((h) => [...h, line])
      setLineIdx((i) => i + 1)
      setCharIdx(0)
    }, line.t === 'cmd' ? 300 : 180)
    return () => clearTimeout(next)
  }, [lineIdx, charIdx])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [history, charIdx])

  const current = lineIdx < SEQUENCE.length ? SEQUENCE[lineIdx] : null

  return (
    <div className="bg-panel border border-line rounded overflow-hidden shadow-[0_0_30px_rgba(0,229,199,0.06)]">
      <div className="bg-raise px-3 py-2 border-b border-line flex items-center justify-between text-xs font-mono text-mute">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-void border border-line inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-void border border-line inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-volt/60 inline-block" />
          <span className="ml-2 text-[11px] text-ink font-bold tracking-wider">STATICFLOW_CORE_LOOP</span>
        </div>
        <span className="text-[10px] text-volt">● LIVE_DEMO</span>
      </div>
      <div ref={scrollRef} className="p-4 h-[300px] overflow-y-auto font-mono text-[11px] leading-relaxed space-y-1">
        {history.map((l, i) => (
          <div key={i} className={COLOR[l.t]}>
            {l.t === 'cmd' && <span className="text-volt select-none">$ </span>}
            {l.x}
          </div>
        ))}
        {current && (
          <div className={COLOR[current.t]}>
            {current.t === 'cmd' && <span className="text-volt select-none">$ </span>}
            {current.x.slice(0, charIdx)}
            <span className="text-volt animate-pulse">▊</span>
          </div>
        )}
        {!current && <div className="text-volt animate-pulse">▊</div>}
      </div>
    </div>
  )
}
export default TerminalDemo
