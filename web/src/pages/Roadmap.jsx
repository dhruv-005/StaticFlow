import { useRoadmap } from "../lib/usePricing"
import MonoTag from "../components/MonoTag"

const milestones = { M1: "FOUNDATION", M2: "INTELLIGENCE", M3: "ENTERPRISE", M4: "PRODUCTION" }

export default function Roadmap() {
  const { roadmapFeatures } = useRoadmap()

  const grouped = roadmapFeatures.reduce((acc, f) => {
    if (!acc[f.milestone]) acc[f.milestone] = []
    acc[f.milestone].push(f)
    return acc
  }, {})

  const liveCount = roadmapFeatures.filter(f => f.status === 'live').length
  const plannedCount = roadmapFeatures.filter(f => f.status === 'planned').length

  return (
    <div>
      <h1 className="font-display font-bold text-3xl">The map. All twenty.</h1>
      <p className="font-mono text-sm text-mute mt-2">
        {String(liveCount).padStart(2, "0")} LIVE ·
        {String(plannedCount).padStart(2, "0")} QUEUED
      </p>

      {Object.entries(grouped).map(([milestone, features]) => (
        <div key={milestone}>
          <p className="font-mono text-sm text-dim mt-10 mb-4">
            {milestone} · {milestones[milestone]}
          </p>
          <div className="space-y-0">
            {features.map((f) => (
              <div
                key={f.id}
                className={`flex items-center gap-4 py-3 border-b border-line ${f.status === 'live' ? 'border-l-2 border-l-volt pl-3' : ''}`}
              >
                <MonoTag>{f.id}</MonoTag>
                <span className="font-display font-medium">{f.title}</span>
                <span className="text-mute text-sm flex-1">{f.desc}</span>
                <MonoTag variant={f.status === 'live' ? 'live' : 'default'}>
                  {f.status.toUpperCase()}
                </MonoTag>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
