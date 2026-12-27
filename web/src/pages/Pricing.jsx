import { usePricing } from "../lib/usePricing"
import VoltButton from "../components/VoltButton"
import CrosshairCard from "../components/CrosshairCard"

export default function Pricing() {
  const { pricingTiers } = usePricing()

  return (
    <div>
      <h1 className="font-display font-bold text-3xl">Everything costs $0.</h1>
      <p className="text-mute text-lg mt-2">Here's the fine print: there is none.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {pricingTiers.map((tier) => (
          <CrosshairCard key={tier.name} className="">
            <p className="font-mono text-sm text-mute uppercase">{tier.name}</p>
            <p className="font-display font-bold text-4xl mt-2">{tier.price}</p>
            <p className="text-mute text-sm mt-1">{tier.tagline}</p>
            <div className="mt-4 space-y-1">
              {tier.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 py-1">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 18c.5-1 1-1.9 1.5-2.8l2.5-2.5c.38-.38.58-.84.58-1.33 0-.49-.13-.95-.36-1.33l-2.5-2.5c-.37-.38-.84-.58-1.33-.58-.49 0-.95.13-1.33.36L7 14.33c-.38.38-.58.84-.58 1.33 0 .49.13.95.36 1.33l2.5 2.5z"/></svg>
                  <span className="font-mono text-sm">{f}</span>
                </div>
              ))}
            </div>
            <VoltButton to="/studio" variant="primary" className="mt-6 w-full justify-center">
              START BUILDING &rarr;
            </VoltButton>
          </CrosshairCard>
        ))}
      </div>

      <p className="font-mono text-xs text-dim text-center mt-10">
        Powered by free tiers: NVIDIA NIM · Groq · Gemini · HuggingFace ZeroGPU
      </p>
    </div>
  )
}
