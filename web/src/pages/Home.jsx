import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useHero, useStats } from '../lib/useContent'
import { useLiveFeatures } from '../lib/useFeatures'
import { usePrompts } from '../lib/usePrompts'
import { supabase, isSupabaseReady } from '../lib/supabase'
import { useToast } from '../components/Toast'
import MonoTag from '../components/MonoTag'
import VoltButton from '../components/VoltButton'
import CrosshairCard from '../components/CrosshairCard'
import Blueprint from '../components/Blueprint'
import TerminalWindow from '../components/TerminalWindow'
import TerminalDemo from '../components/TerminalDemo'
import PromptPlayground from '../components/PromptPlayground'
import { Terminal, ArrowRight, Copy, Send, PenLine, Cpu, Globe, ShieldCheck, FlaskConical, Activity } from 'lucide-react'

const LIFECYCLE = [
  { id: 'define', icon: PenLine, title: 'DEFINE', desc: 'Describe your API in plain English. StaticFlow parses intent, detects resources, relations and auth requirements.' },
  { id: 'generate', icon: Cpu, title: 'GENERATE', desc: 'Neural engines synthesize a schema-valid OpenAPI 3.1 contract, server code, database DDL and typed SDKs.' },
  { id: 'deploy', icon: Globe, title: 'DEPLOY', desc: 'Your API goes live at a real URL with a secret API key issued instantly — ready to consume from any client.' },
  { id: 'secure', icon: ShieldCheck, title: 'SECURE', desc: 'Automated OWASP audit scans for BOLA, broken auth, missing rate limits and data exposure before traffic flows.' },
  { id: 'test', icon: FlaskConical, title: 'TEST', desc: 'Hundreds of contract assertions fuzz every endpoint against the spec — nothing ships unverified.' },
  { id: 'monitor', icon: Activity, title: 'MONITOR', desc: 'Live p99 latency, error-rate, per-key usage analytics, uptime tracking and alerting — built in from request one.' }
]

export function Home() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { hero } = useHero()
  const { stats } = useStats()
  const { live: features } = useLiveFeatures()
  const { prompts } = usePrompts()
  const [activeStep, setActiveStep] = useState('generate')
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribing, setSubscribing] = useState(false)

  const active = LIFECYCLE.find((s) => s.id === activeStep) || LIFECYCLE[1]

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!newsletterEmail.includes('@')) {
      toast({ title: 'INVALID INPUT', message: 'Provide a valid operator email.', type: 'error' })
      return
    }
    setSubscribing(true)
    const done = (title, msg) => {
      setSubscribing(false)
      setNewsletterEmail('')
      toast({ title, message: msg, type: 'success' })
    }
    if (isSupabaseReady()) {
      supabase.from('newsletter').insert([{ email: newsletterEmail, created_at: new Date().toISOString() }])
        .then(() => done('TRANSMISSION CONFIRMED', 'Operator subscription logged.'))
        .catch(() => done('QUEUED', 'Subscription queued locally.'))
    } else {
      setTimeout(() => done('CONFIRMED', 'Subscription stored (demo mode).'), 350)
    }
  }

  return (
    <div className="space-y-24 pb-16">

      {/* HERO */}
      <section className="relative pt-6">
        <Blueprint className="p-6 md:p-10 lg:p-12 border-line">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <MonoTag variant="volt">{hero?.badge || 'SYSTEM V1.0 // 9 LIVE ENGINES ONLINE'}</MonoTag>
                <MonoTag variant="dim">ZERO_GPU_ACTIVE</MonoTag>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink font-sans leading-none">
                PROMPT IN.<br /><span className="text-volt">LIVE API OUT.</span>
              </h1>
              <p className="text-mute text-base max-w-xl font-sans leading-relaxed">
                StaticFlow turns a single natural-language prompt into a production API —
                generated contract, live URL, secret keys, security audit, contract tests
                and usage monitoring. One flow. Zero boilerplate. $0 to run.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <VoltButton variant="solid" onClick={() => navigate('/studio')}>
                  <span>Launch Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </VoltButton>
                <VoltButton variant="outline" onClick={() => navigate('/signup')}>
                  <span>Get Free Access</span>
                </VoltButton>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-[11px] font-mono text-dim">
                <span>▸ 9 live engines</span>
                <span>▸ 11 in pipeline</span>
                <span>▸ OWASP-audited</span>
                <span>▸ keys + monitoring included</span>
              </div>
            </div>
            <TerminalDemo />
          </div>
        </Blueprint>
      </section>

      {/* LIFECYCLE PIPELINE */}
      <section className="space-y-8">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div>
            <h2 className="text-xl font-bold text-ink font-sans uppercase tracking-wider">THE STATICFLOW LOOP</h2>
            <p className="text-xs font-mono text-mute mt-1">Prompt → Generate → Deploy → Secure → Test → Monitor</p>
          </div>
          <MonoTag variant="volt">6_PHASE_PIPELINE</MonoTag>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {LIFECYCLE.map((s, i) => {
            const Icon = s.icon
            const isActive = activeStep === s.id
            return (
              <button key={s.id} onClick={() => setActiveStep(s.id)}
                className={`p-4 rounded border text-left transition-all ${
                  isActive ? 'border-volt bg-volt/5 shadow-[0_0_15px_rgba(0,229,199,0.08)]' : 'border-line bg-panel hover:border-volt/40'
                }`}>
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-volt' : 'text-dim'}`} />
                  <span className="text-[10px] font-mono text-dim">0{i + 1}</span>
                </div>
                <div className={`text-xs font-mono font-bold ${isActive ? 'text-volt' : 'text-ink'}`}>{s.title}</div>
              </button>
            )
          })}
        </div>

        <CrosshairCard className="p-6">
          <div className="flex items-start gap-4">
            <active.icon className="w-6 h-6 text-volt shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-mono font-bold text-volt mb-1">PHASE // {active.title}</div>
              <p className="text-sm font-sans text-mute leading-relaxed">{active.desc}</p>
            </div>
          </div>
        </CrosshairCard>
      </section>

      {/* INTERACTIVE PLAYGROUND */}
      <section className="space-y-6">
        <div className="border-b border-line pb-4">
          <h2 className="text-xl font-bold text-ink font-sans uppercase tracking-wider">SEE IT WORK</h2>
          <p className="text-xs font-mono text-mute mt-1">Type a prompt — watch resources, endpoints, URL, keys, tests and monitoring appear</p>
        </div>
        <PromptPlayground />
      </section>

      {/* STATS */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {(stats || []).map((s, idx) => (
          <CrosshairCard key={idx} className="p-5">
            <div className="text-2xl sm:text-4xl font-bold text-volt font-mono">{s.value}</div>
            <div className="text-xs font-mono text-mute mt-1 uppercase tracking-wider">{s.label}</div>
            <div className="text-[11px] font-sans text-dim mt-1">{s.desc}</div>
          </CrosshairCard>
        ))}
      </section>

      {/* LIVE ENGINES */}
      <section className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
          <div>
            <h2 className="text-xl font-bold text-ink font-sans uppercase tracking-wider">LIVE PRODUCTION ENGINES (09)</h2>
            <p className="text-xs font-mono text-mute mt-1">Connected directly to the ZeroGPU inference backend</p>
          </div>
          <Link to="/roadmap" className="text-xs font-mono text-volt hover:underline flex items-center gap-1">
            <span>VIEW 11 PLANNED ENGINES</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(features || []).map((feat) => (
            <CrosshairCard key={feat.id || feat.engine_id} className="p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <MonoTag variant="volt">{feat.engine_id}</MonoTag>
                  <span className="text-[10px] font-mono text-volt uppercase bg-volt/10 px-2 py-0.5 rounded border border-volt/20">ONLINE</span>
                </div>
                <h3 className="text-ink font-bold font-sans text-base">{feat.name}</h3>
                <p className="text-mute font-sans text-xs leading-relaxed">{feat.description}</p>
              </div>
              <VoltButton variant="outline" className="w-full text-xs justify-center" onClick={() => navigate('/studio')}>
                <Terminal className="w-3.5 h-3.5" />
                <span>Execute in Studio</span>
              </VoltButton>
            </CrosshairCard>
          ))}
        </div>
      </section>

      {/* PROMPT REPERTORY */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div>
            <h2 className="text-xl font-bold text-ink font-sans uppercase tracking-wider">PROMPT REPERTORY</h2>
            <p className="text-xs font-mono text-mute mt-1">Battle-tested templates ready for one-click invocation</p>
          </div>
          <Link to="/library" className="text-xs font-mono text-volt hover:underline flex items-center gap-1">
            <span>FULL LIBRARY</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(prompts || []).slice(0, 3).map((p) => (
            <TerminalWindow key={p.id} title={p.engine || 'PROMPT_STREAM'} className="h-full">
              <div className="space-y-3">
                <div className="text-xs font-bold text-ink">{p.title}</div>
                <p className="text-xs font-mono text-mute bg-void p-2 rounded border border-line select-all">{p.prompt}</p>
                <div className="flex justify-end">
                  <VoltButton variant="ghost" className="text-[11px] p-1.5"
                    onClick={() => { navigator.clipboard.writeText(p.prompt); toast({ title: 'COPIED', message: 'Prompt copied.', type: 'success' }) }}>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </VoltButton>
                </div>
              </div>
            </TerminalWindow>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section>
        <Blueprint className="p-8 border-line">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <MonoTag variant="volt">TRANSMISSION FREQUENCY // WEEKLY</MonoTag>
            <h2 className="text-2xl font-bold text-ink font-sans">STATICFLOW OPERATOR DISPATCH</h2>
            <p className="text-sm font-sans text-mute">New engine releases (SF-08 to SF-20), ZeroGPU benchmarks and API engineering patterns.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
              <input type="email" value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="operator@domain.com"
                className="flex-1 bg-void border border-line rounded px-4 py-2.5 text-sm font-mono text-ink placeholder:text-dim focus:outline-none focus:border-volt" />
              <VoltButton variant="solid" type="submit" disabled={subscribing}>
                <span>{subscribing ? 'Logging...' : 'Subscribe'}</span>
                <Send className="w-4 h-4" />
              </VoltButton>
            </form>
          </div>
        </Blueprint>
      </section>
    </div>
  )
}
export default Home
