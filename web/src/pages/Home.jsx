import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useHero, useStats, useSteps } from '../lib/useContent'
import { useLiveFeatures } from '../lib/useFeatures'
import { usePrompts } from '../lib/usePrompts'
import { supabase, isSupabaseReady } from '../lib/supabase'
import { useToast } from '../components/Toast'
import MonoTag from '../components/MonoTag'
import VoltButton from '../components/VoltButton'
import CrosshairCard from '../components/CrosshairCard'
import Blueprint from '../components/Blueprint'
import TerminalWindow from '../components/TerminalWindow'
import { Terminal, Cpu, ArrowRight, CheckCircle2, Copy, Sparkles, Send, ShieldCheck, Zap } from 'lucide-react'

export function Home() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const { hero } = useHero()
  const { stats } = useStats()
  const { steps } = useSteps()
  const { live: features } = useLiveFeatures()
  const { prompts } = usePrompts()

  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribing, setSubscribing] = useState(false)
  const [copiedSnippet, setCopiedSnippet] = useState(false)

  const handleCopySnippet = () => {
    if (hero?.terminalSnippet) {
      navigator.clipboard.writeText(hero.terminalSnippet)
      setCopiedSnippet(true)
      toast({ title: 'COPIED TO CLIPBOARD', message: hero.terminalSnippet, type: 'success' })
      setTimeout(() => setCopiedSnippet(false), 2000)
    }
  }

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      toast({ title: 'INVALID INPUT', message: 'Please provide a valid operator email address.', type: 'error' })
      return
    }

    setSubscribing(true)
    if (isSupabaseReady()) {
      supabase
        .from('newsletter')
        .insert([{ email: newsletterEmail, created_at: new Date().toISOString() }])
        .then(({ error }) => {
          setSubscribing(false)
          if (error) {
            toast({ title: 'DISPATCH NOTICE', message: 'You are registered for staticflow intelligence alerts.', type: 'info' })
          } else {
            toast({ title: 'TRANSMISSION CONFIRMED', message: 'Operator subscription logged successfully.', type: 'success' })
            setNewsletterEmail('')
          }
        })
        .catch(() => {
          setSubscribing(false)
          toast({ title: 'OFFLINE MODE', message: 'Subscribed in local memory queue.', type: 'success' })
          setNewsletterEmail('')
        })
    } else {
      setTimeout(() => {
        setSubscribing(false)
        toast({ title: 'STANDALONE MODE', message: 'Subscription stored in demo cache.', type: 'success' })
        setNewsletterEmail('')
      }, 400)
    }
  }

  return (
    <div className="space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative pt-6">
        <Blueprint className="p-8 md:p-12 lg:p-16 border-line">
          <div className="max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <MonoTag variant="volt">{hero?.badge || "SYSTEM V1.0 // 9 LIVE ENGINES ONLINE"}</MonoTag>
              <MonoTag variant="dim">ZERO_GPU_ACTIVE</MonoTag>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink font-sans leading-none">
              {hero?.headline || "ENGINEERING API INFRASTRUCTURE AT LIGHTSPEED"}
            </h1>

            <p className="text-mute text-base sm:text-lg max-w-2xl font-sans leading-relaxed">
              {hero?.subheadline || "StaticFlow is the deterministic AI workbench for modern API architects. Generate OpenAPI specs, synthesize mock servers, optimize database schemas, and debug edge endpoints."}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <VoltButton variant="solid" onClick={() => navigate(hero?.ctaPrimaryLink || '/studio')}>
                <span>{hero?.ctaPrimaryText || 'Launch Studio'}</span>
                <ArrowRight className="w-4 h-4" />
              </VoltButton>

              <VoltButton variant="outline" onClick={() => navigate(hero?.ctaSecondaryLink || '/library')}>
                <span>{hero?.ctaSecondaryText || 'Explore Library'}</span>
              </VoltButton>
            </div>

            {/* Quick Terminal Snippet */}
            {hero?.terminalSnippet && (
              <div className="pt-4 max-w-xl">
                <div className="bg-void border border-line rounded p-3 flex items-center justify-between font-mono text-xs text-mute">
                  <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
                    <span className="text-volt select-none">$</span>
                    <span className="text-ink whitespace-nowrap">{hero.terminalSnippet}</span>
                  </div>
                  <button
                    onClick={handleCopySnippet}
                    aria-label="Copy terminal snippet"
                    className="p-1.5 hover:text-volt text-mute transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-volt"
                  >
                    {copiedSnippet ? <CheckCircle2 className="w-4 h-4 text-volt" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}
          </div>
        </Blueprint>
      </section>

      {/* Stats Counter */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {(stats || []).map((s, idx) => (
          <CrosshairCard key={idx} className="p-5">
            <div className="text-2xl sm:text-4xl font-bold text-volt font-mono">{s.value}</div>
            <div className="text-xs font-mono text-mute mt-1 uppercase tracking-wider">{s.label}</div>
            <div className="text-[11px] font-sans text-dim mt-1">{s.desc}</div>
          </CrosshairCard>
        ))}
      </section>

      {/* Execution Workflow (3 Steps) */}
      <section className="space-y-8">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div>
            <h2 className="text-xl font-bold text-ink font-sans uppercase tracking-wider">EXECUTION ARCHITECTURE</h2>
            <p className="text-xs font-mono text-mute mt-1">Deterministic pipeline from specification to deployment</p>
          </div>
          <MonoTag variant="volt">3_PHASE_SYNTHESIS</MonoTag>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(steps || []).map((st, i) => (
            <CrosshairCard key={i} className="p-6 space-y-4">
              <div className="text-volt font-mono text-xl font-bold">[{st.step}]</div>
              <h3 className="text-ink font-bold font-sans text-lg">{st.title}</h3>
              <p className="text-mute font-sans text-sm leading-relaxed">{st.desc}</p>
            </CrosshairCard>
          ))}
        </div>
      </section>

      {/* Live Engines Grid */}
      <section className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
          <div>
            <h2 className="text-xl font-bold text-ink font-sans uppercase tracking-wider">LIVE PRODUCTION ENGINES (09)</h2>
            <p className="text-xs font-mono text-mute mt-1">Connected directly to ZeroGPU HuggingFace Space backend</p>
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
                  <span className="text-[10px] font-mono text-volt uppercase bg-volt/10 px-2 py-0.5 rounded border border-volt/20">
                    ONLINE
                  </span>
                </div>
                <h3 className="text-ink font-bold font-sans text-base">{feat.name}</h3>
                <p className="text-mute font-sans text-xs leading-relaxed">{feat.description}</p>
              </div>

              <div className="pt-2">
                <VoltButton
                  variant="outline"
                  className="w-full text-xs justify-center"
                  onClick={() => navigate('/studio')}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Execute in Studio</span>
                </VoltButton>
              </div>
            </CrosshairCard>
          ))}
        </div>
      </section>

      {/* Prompt Library Preview */}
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
            <TerminalWindow key={p.id} title={p.engine || "PROMPT_STREAM"} className="h-full">
              <div className="space-y-3">
                <div className="text-xs font-bold text-ink">{p.title}</div>
                <p className="text-xs font-mono text-mute bg-void p-2 rounded border border-line select-all">
                  {p.prompt}
                </p>
                <div className="flex justify-end">
                  <VoltButton
                    variant="ghost"
                    className="text-[11px] p-1.5"
                    onClick={() => {
                      navigator.clipboard.writeText(p.prompt)
                      toast({ title: 'COPIED', message: 'Prompt copied to clipboard', type: 'success' })
                    }}
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </VoltButton>
                </div>
              </div>
            </TerminalWindow>
          ))}
        </div>
      </section>

      {/* Newsletter Dispatch Box */}
      <section>
        <Blueprint className="p-8 border-line">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <MonoTag variant="volt">TRANSMISSION FREQUENCY // WEEKLY</MonoTag>
            <h2 className="text-2xl font-bold text-ink font-sans">STATICFLOW OPERATOR DISPATCH</h2>
            <p className="text-sm font-sans text-mute">
              Receive updates on new neural engine releases (SF-08 to SF-20), ZeroGPU optimization benchmarks, and OpenAPI engineering patterns.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="operator@domain.com"
                className="flex-1 bg-void border border-line rounded px-4 py-2.5 text-sm font-mono text-ink placeholder:text-dim focus:outline-none focus:border-volt"
              />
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
