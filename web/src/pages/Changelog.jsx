import React from 'react'
import { useChangelog } from '../lib/useChangelog'
import CrosshairCard from '../components/CrosshairCard'
import MonoTag from '../components/MonoTag'
import { GitCommit, Tag } from 'lucide-react'

export function Changelog() {
  const { changelog } = useChangelog()

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <div>
          <h1 className="text-2xl font-bold text-ink font-sans">SYSTEM RELEASES & CHANGELOG</h1>
          <p className="text-xs font-mono text-mute mt-1">Audit trail of neural engine upgrades and design system patches</p>
        </div>
        <MonoTag variant="volt">AUDIT_LOG_V1.0</MonoTag>
      </div>

      <div className="space-y-6">
        {(changelog || []).map((entry) => (
          <CrosshairCard key={entry.id} className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <div className="flex items-center gap-2">
                <MonoTag variant="volt">{entry.version}</MonoTag>
                <span className="text-sm font-bold text-ink font-sans">{entry.title}</span>
              </div>
              <span className="text-xs font-mono text-dim">{entry.release_date}</span>
            </div>

            <p className="text-xs font-sans text-mute">{entry.description}</p>

            {entry.items && entry.items.length > 0 && (
              <ul className="space-y-1.5 pt-2">
                {entry.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs font-mono text-ink">
                    <span className="text-volt font-bold select-none">&gt;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </CrosshairCard>
        ))}
      </div>
    </div>
  )
}

export default Changelog
