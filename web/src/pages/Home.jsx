import { useNavigate } from "react-router-dom"
import { useHero, useStats, useSteps, useLiveFeatures, usePrompts } from "../lib/usePricing"
import MonoTag from "../components/MonoTag"
import VoltButton from "../components/VoltButton"
import CrosshairCard from "../components/CrosshairCard"
import TerminalWindow from "../components/TerminalWindow"

export default function Home() {
  const navigate = useNavigate()
  const { hero } = useHero()
  const { stats } = useStats()
  const { steps } = useSteps()
  const { liveFeatures } = useLiveFeatures()
  const { prompts } = usePrompts()

  return (
    <div className="pt-16 pb-20">
      <div className="text-center">
        <MonoTag variant="live">{hero.tag}</MonoTag>
        <h1 className="font-display font-bold text-5xl md:text-6xl leading-[1.05] tracking-tight mt-6">
          Describe the API. Get the <span className="text-volt">spec</span>. Ship the code.
        </h1>
        <p className="text-mute text-lg mt-6 max-w-xl mx-auto">{hero.sub}</p>
        <VoltButton to="/studio" className="mt-8">OPEN THE STUDIO &rarr;</VoltButton>
        <div className="rounded-full border border-line bg-panel flex items-center px-5 py-3 max-w-xl mx-auto mt-10">
          <input
            type="text"
            placeholder="describe your api&#x2026;"
            className="flex-1 bg-transparent outline-none font-mono text-sm placeholder:text-dim"
          />
          <div className="flex gap-2 ml-4">
            <MonoTag>openapi 3.1</MonoTag>
            <MonoTag>fastapi</MonoTag>
            <MonoTag>owasp</MonoTag>
            <MonoTag>pytest</MonoTag>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {prompts.map((p, i) => (
            <button
              key={i}
              onClick={() => navigate("/studio")}
              className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-mute hover:text-ink hover:border-volt/40 cursor-pointer transition-colors"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
      <TerminalWindow title="staticflow &mdash; demo" className="mt-16 max-w-2xl mx-auto">
        <div><span className="text-volt">$</span> describe: payments api with stripe webhooks</div>
        <div className="text-mute mt-2">openapi: 3.1.0</div>
        <div className="text-mute">paths:</div>
        <div className="text-mute pl-2">/charges:</div>
        <div className="text-mute pl-4">post: ...</div>
        <div className="mt-2"><span className="text-volt">✓</span> <span className="text-mute">spec generated · 1.8s</span></div>
      </TerminalWindow>
      <div className="mt-20 border-t border-b border-line py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-line">
          {stats.map((s, i) => (
            <div key={i} className="font-mono text-sm text-center text-mute">{s}</div>
          ))}
        </div>
      </div>
      <div className="mt-20">
        <h2 className="font-display font-bold text-3xl text-center">How it works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {steps.map((step) => (
            <CrosshairCard key={step.n}>
              <MonoTag>{step.n}</MonoTag>
              <h3 className="font-display font-semibold text-lg mt-3">{step.t}</h3>
              <p className="text-mute text-sm mt-2">{step.d}</p>
            </CrosshairCard>
          ))}
        </div>
      </div>
      <div className="mt-20">
        <h2 className="font-display font-bold text-3xl">Nine live. Eleven loading.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {liveFeatures.map((f) => (
            <CrosshairCard key={f.id}>
              <MonoTag variant="live">{f.id}</MonoTag>
              <h3 className="font-display font-semibold text-lg mt-3">{f.title}</h3>
              <p className="text-mute text-sm mt-2">{f.desc}</p>
            </CrosshairCard>
          ))}
        </div>
      </div>
      <div className="mt-20">
        <h2 className="font-display font-bold text-3xl">From your terminal</h2>
        <TerminalWindow title="terminal" className="mt-8 max-w-2xl mx-auto">
          <div><span className="text-volt">$</span> python cli.py generate "auth api with jwt" --code --test --save</div>
          <div className="text-mute mt-2">✓ spec generated</div>
          <div className="text-mute">✓ code generated</div>
          <div className="text-mute">✓ tests generated</div>
          <div className="text-mute">✓ saved to registry</div>
        </TerminalWindow>
      </div>
      <div className="mt-20 text-center">
        <h2 className="font-display font-bold text-3xl">Your next API is one sentence away.</h2>
        <VoltButton to="/studio" className="mt-8">OPEN THE STUDIO &rarr;</VoltButton>
      </div>
    </div>
  )
}
