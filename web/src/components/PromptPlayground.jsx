import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import VoltButton from './VoltButton'
import MonoTag from './MonoTag'
import { Play, Globe, KeyRound, ShieldCheck, FlaskConical, Activity, ArrowRight } from 'lucide-react'

const RESOURCE_MAP = [
  { keys: ['user', 'account', 'auth', 'login', 'member'], resource: 'users', schema: ['id: uuid', 'email: string<email>', 'password_hash: string', 'role: enum(admin,member)'] },
  { keys: ['product', 'catalog', 'item', 'inventory', 'sku'], resource: 'products', schema: ['id: uuid', 'name: string', 'price: decimal(10,2)', 'stock: integer'] },
  { keys: ['order', 'cart', 'checkout', 'purchase'], resource: 'orders', schema: ['id: uuid', 'user_id: uuid→users', 'total: decimal', 'status: enum(pending,paid,shipped)'] },
  { keys: ['payment', 'billing', 'invoice', 'stripe', 'subscription'], resource: 'payments', schema: ['id: uuid', 'order_id: uuid→orders', 'amount: decimal', 'provider_ref: string'] },
  { keys: ['webhook', 'event', 'notify', 'callback'], resource: 'webhooks', schema: ['id: uuid', 'event: string', 'signature: hmac-sha256', 'retries: integer'] },
  { keys: ['file', 'upload', 'media', 'image', 'asset'], resource: 'assets', schema: ['id: uuid', 'url: string<uri>', 'mime: string', 'size_bytes: integer'] },
  { keys: ['post', 'blog', 'article', 'content'], resource: 'posts', schema: ['id: uuid', 'title: string', 'body: text', 'published: boolean'] }
]

function buildSimulation(prompt) {
  const p = prompt.toLowerCase()
  const matched = RESOURCE_MAP.filter((r) => r.keys.some((k) => p.includes(k)))
  const resources = (matched.length ? matched : [{ resource: 'resources', schema: ['id: uuid', 'name: string', 'created_at: timestamp'] }]).slice(0, 4)
  const endpoints = []
  resources.forEach((r) => {
    endpoints.push('GET    /v1/' + r.resource)
    endpoints.push('POST   /v1/' + r.resource)
    endpoints.push('GET    /v1/' + r.resource + '/{id}')
    endpoints.push('PATCH  /v1/' + r.resource + '/{id}')
    endpoints.push('DELETE /v1/' + r.resource + '/{id}')
  })
  let hash = 7
  for (let i = 0; i < prompt.length; i++) hash = ((hash * 31 + prompt.charCodeAt(i)) >>> 0)
  const slug = (hash.toString(36) + 'xxxxxxxx').slice(0, 8)
  return {
    resources,
    endpoints: endpoints.slice(0, 10),
    url: 'https://api.staticflow.io/v1/' + slug,
    key: 'sk_live_••••••••' + slug.slice(4),
    tests: 40 + (hash % 160),
    p99: 24 + (hash % 60),
    uptime: (99.9 + (hash % 9) / 100).toFixed(2)
  }
}

const SUGGESTIONS = [
  'e-commerce store with products, orders and stripe payments',
  'SaaS users with subscriptions and webhooks',
  'blog platform with posts and media uploads'
]

export function PromptPlayground() {
  const navigate = useNavigate()
  const [prompt, setPrompt] = useState('')
  const [running, setRunning] = useState(false)
  const [stage, setStage] = useState(0)
  const [sim, setSim] = useState(null)

  useEffect(() => {
    if (!running || stage === 0) return
    if (stage > 5) { setRunning(false); return }
    const t = setTimeout(() => setStage((s) => s + 1), stage === 1 ? 500 : 420)
    return () => clearTimeout(t)
  }, [running, stage])

  const run = (text) => {
    const value = typeof text === 'string' ? text : prompt
    if (!value.trim() || running) return
    setPrompt(value)
    setSim(buildSimulation(value))
    setStage(1)
    setRunning(true)
  }

  return (
    <div className="bg-panel border border-line rounded overflow-hidden">
      <div className="bg-raise px-4 py-2.5 border-b border-line flex items-center justify-between">
        <span className="text-xs font-mono font-bold text-ink tracking-wider">TRY_THE_ENGINE // LIVE_PREVIEW</span>
        <MonoTag variant="dim">SIMULATED</MonoTag>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') run() }}
            placeholder='Describe an API… e.g. "billing API with users and stripe webhooks"'
            className="flex-1 bg-void border border-line rounded px-3 py-2.5 text-xs font-mono text-ink placeholder:text-dim focus:outline-none focus:border-volt"
          />
          <VoltButton variant="solid" className="text-xs justify-center" onClick={() => run()} disabled={running}>
            <Play className="w-3.5 h-3.5" />
            <span>{running ? 'Running…' : 'Generate'}</span>
          </VoltButton>
        </div>

        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => run(s)} disabled={running}
              className="text-[10px] font-mono text-mute border border-line rounded px-2 py-1 hover:text-volt hover:border-volt/40 transition-colors disabled:opacity-40">
              {s}
            </button>
          ))}
        </div>

        {stage >= 1 && sim && (
          <div className="space-y-3 font-mono text-[11px]">
            <div className="text-mute">→ Intent parsed · detected resources:
              <span className="text-volt"> {sim.resources.map((r) => r.resource).join(', ')}</span>
            </div>

            {stage >= 2 && (
              <div className="bg-void border border-line rounded p-3 space-y-1">
                <div className="text-dim text-[10px] uppercase tracking-wider mb-1">Generated endpoints ({sim.endpoints.length}+)</div>
                {sim.endpoints.map((e, i) => {
                  const method = e.split(' ')[0]
                  const color = method === 'GET' ? 'text-volt' : method === 'POST' ? 'text-amberglow' : method === 'PATCH' ? 'text-ink' : 'text-mute'
                  return <div key={i}><span className={`${color} font-bold inline-block w-14`}>{method}</span><span className="text-ink">{e.slice(e.indexOf('/'))}</span></div>
                })}
              </div>
            )}

            {stage >= 3 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="bg-void border border-line rounded p-3">
                  <div className="flex items-center gap-1.5 text-dim text-[10px] uppercase mb-1"><Globe className="w-3 h-3" /> Live URL</div>
                  <div className="text-volt break-all select-all">{sim.url}</div>
                </div>
                <div className="bg-void border border-line rounded p-3">
                  <div className="flex items-center gap-1.5 text-dim text-[10px] uppercase mb-1"><KeyRound className="w-3 h-3" /> Secret API Key</div>
                  <div className="text-amberglow select-all">{sim.key}</div>
                </div>
              </div>
            )}

            {stage >= 4 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="bg-void border border-line rounded p-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-volt shrink-0" />
                  <span className="text-ink">OWASP audit — <span className="text-volt">0 critical · 0 high</span></span>
                </div>
                <div className="bg-void border border-line rounded p-3 flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-volt shrink-0" />
                  <span className="text-ink">Contract tests — <span className="text-volt">{sim.tests}/{sim.tests} passed</span></span>
                </div>
              </div>
            )}

            {stage >= 5 && (
              <div className="bg-void border border-volt/30 rounded p-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-ink">
                  <Activity className="w-4 h-4 text-volt" />
                  <span>Monitoring live — p99 <span className="text-volt">{sim.p99}ms</span> · uptime <span className="text-volt">{sim.uptime}%</span></span>
                </div>
                <VoltButton variant="outline" className="text-[10px] py-1" onClick={() => navigate('/studio')}>
                  <span>Run in Real Studio</span>
                  <ArrowRight className="w-3 h-3" />
                </VoltButton>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
export default PromptPlayground
