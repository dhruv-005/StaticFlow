import { useChangelog } from "../lib/usePricing"
import MonoTag from "../components/MonoTag"

export default function Changelog() {
  const { changelog } = useChangelog()

  if (!changelog || changelog.length === 0) return null

  return (
    <div className="p-8">
      <h1 className="font-display font-bold text-2xl">The log.</h1>
      <div className="space-y-6">
        {changelog.map((entry, i) => (
          <div key={i} className="relative pl-8 mb-6">
            <div className="absolute -left-2 top-0 bottom-0 w-px bg-line"></div>
            <div className="relative">
              <MonoTag>{entry.version}</MonoTag>
              <div className="text-mono text-xs text-dim">{entry.date}</div>
              <h3 className="font-display font-semibold">{entry.title}</h3>
              {entry.items && entry.items.length > 0 && (
                <ul className="mt-3 text-volt text-sm">
                  {entry.items.map((item, j) => (
                    <li key={j}>&nbsp;&nbsp;✓ {item}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
