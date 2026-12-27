import { usePrompts } from "../lib/usePricing"
import VoltButton from "../components/VoltButton"
import CrosshairCard from "../components/CrosshairCard"

export default function Library() {
  const { prompts } = usePrompts()
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert("Copied to clipboard")
  }

  return (
    <div>
      <h1 className="font-display font-bold text-3xl">Battle-tested starting points.</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {prompts.map((p, i) => (
          <CrosshairCard key={i}>
            <MonoTag>{p.category}</MonoTag>
            <h3 className="font-display font-semibold text-lg mt-3">{p.label}</h3>
            <p className="font-mono text-sm text-mute mt-2">{p.prompt}</p>
            <div className="flex gap-3 mt-4">
              <VoltButton variant="ghost" onClick={() => copyToClipboard(p.prompt)}>
                COPY
              </VoltButton>
              <VoltButton to="/studio">OPEN IN STUDIO &rarr;</VoltButton>
            </div>
          </CrosshairCard>
        ))}
      </div>
    </div>
  )
}
