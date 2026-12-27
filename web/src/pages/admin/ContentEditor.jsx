import React, { useState } from 'react'
import { Edit3, Save } from 'lucide-react'
import VoltButton from '../../components/VoltButton'
import { useToast } from '../../components/Toast'
import { hero as defaultHero } from '../../lib/defaultContent'

export default function ContentEditor() {
  const [hero, setHero] = useState(defaultHero)
  const { addToast } = useToast()

  const handleSave = (e) => {
    e.preventDefault()
    addToast('Hero content updated successfully', 'success')
  }

  return (
    <div className="p-6 font-mono text-ink max-w-2xl">
      <div className="mb-6">
        <h1 className="text-xl font-display font-bold text-ink">Site Content Editor</h1>
        <p className="text-xs text-mute mt-1">Modify landing hero, subheadline, and primary calls to action</p>
      </div>

      <form onSubmit={handleSave} className="bg-panel border border-line rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-xs text-dim mb-1">HERO HEADLINE</label>
          <input
            type="text"
            value={hero.headline}
            onChange={e => setHero({ ...hero, headline: e.target.value })}
            className="w-full bg-void border border-line rounded px-3 py-2 text-xs text-ink"
          />
        </div>
        <div>
          <label className="block text-xs text-dim mb-1">SUBHEADLINE</label>
          <textarea
            value={hero.subheadline}
            onChange={e => setHero({ ...hero, subheadline: e.target.value })}
            rows={3}
            className="w-full bg-void border border-line rounded px-3 py-2 text-xs text-ink"
          />
        </div>
        <VoltButton type="submit" className="w-full text-xs">
          <Save className="w-3.5 h-3.5 mr-1.5 inline" />
          SAVE CHANGES
        </VoltButton>
      </form>
    </div>
  )
}
