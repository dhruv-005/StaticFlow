import React from 'react'
import { useNavigate } from 'react-router-dom'
import { usePricing } from '../lib/usePricing'
import CrosshairCard from '../components/CrosshairCard'
import VoltButton from '../components/VoltButton'
import MonoTag from '../components/MonoTag'
import { Check, Shield, Zap } from 'lucide-react'

export function Pricing() {
  const navigate = useNavigate()
  const { tiers } = usePricing()

  return (
    <div className="space-y-12 pb-12">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <MonoTag variant="volt">ZERO OPERATIONAL COST ARCHITECTURE</MonoTag>
        <h1 className="text-3xl sm:text-4xl font-bold text-ink font-sans">TRANSPARENT TIERING</h1>
        <p className="text-sm font-sans text-mute">
          Public tier operates forever free with full access to 9 live neural engines powered by HuggingFace ZeroGPU.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {(tiers || []).map((tier) => (
          <CrosshairCard
            key={tier.id}
            className={`p-8 space-y-6 flex flex-col justify-between ${
              tier.is_popular ? 'border-volt shadow-[0_0_15px_rgba(0,229,199,0.1)]' : ''
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold font-mono text-ink uppercase">{tier.name}</span>
                {tier.is_popular && <MonoTag variant="volt">POPULAR</MonoTag>}
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold font-mono text-volt">{tier.price}</span>
                <span className="text-xs font-mono text-mute">{tier.period ? `/${tier.period}` : ''}</span>
              </div>

              <p className="text-xs font-sans text-mute leading-relaxed">{tier.desc}</p>

              <div className="border-t border-line pt-4 space-y-2.5">
                {(tier.features || []).map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs font-sans text-ink">
                    <Check className="w-3.5 h-3.5 text-volt mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <VoltButton
                variant={tier.is_popular ? 'solid' : 'outline'}
                className="w-full justify-center text-xs"
                onClick={() => navigate(tier.cta_link || '/studio')}
              >
                <span>{tier.cta || 'Select Plan'}</span>
              </VoltButton>
            </div>
          </CrosshairCard>
        ))}
      </div>
    </div>
  )
}

export default Pricing
