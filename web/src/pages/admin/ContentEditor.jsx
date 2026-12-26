import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import VoltButton from '../../components/VoltButton'

export default function ContentEditor() {
  const [hero, setHero] = useState({ tag: '', title: '', sub: '' })
  const [announcement, setAnnouncement] = useState({ enabled: false, text: '' })

  useEffect(() => {
    if (!supabase) return
    supabase.from('site_content').select('value').eq('key', 'hero').single().then(({ data }) => {
      if (data && data.value) setHero(data.value)
    })
    supabase.from('site_content').select('value').eq('key', 'announcement').single().then(({ data }) => {
      if (data && data.value) setAnnouncement(data.value)
    })
  }, [])

  const handleSave = () => {
    if (!supabase) return
    supabase.from('site_content').upsert({ key: 'hero', value: hero, updated_at: new Date().toISOString() })
      .then(() => supabase.from('site_content').upsert({ key: 'announcement', value: announcement, updated_at: new Date().toISOString() }))
      .then(() => VoltButton.toast('CONTENT SAVED'))
      .catch(() => VoltButton.toast('Save failed', 'error'))
  }

  if (!supabase) return null

  return (
    <div className="p-8">
      <h1 className="font-display font-bold text-2xl">Content Editor</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div>
          <h3 className="font-medium mb-3">Hero</h3>
          <input
            placeholder="tag"
            value={hero.tag || ''}
            onChange={(e) => setHero({ ...hero, tag: e.target.value })}
            className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim"
          />
          <textarea
            rows={3}
            placeholder="title"
            value={hero.title || ''}
            onChange={(e) => setHero({ ...hero, title: e.target.value })}
            className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mt-3"
          />
          <textarea
            rows={3}
            placeholder="sub"
            value={hero.sub || ''}
            onChange={(e) => setHero({ ...hero, sub: e.target.value })}
            className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mt-3"
          />
        </div>
        <div>
          <h3 className="font-medium mb-3">Announcement</h3>
          <label className="flex items-center gap-2 mb-3">
            <input
              type="checkbox"
              checked={announcement.enabled}
              onChange={(e) => setAnnouncement({ enabled: e.target.checked, text: announcement.text })}
              className="w-4 h-4 rounded border border-line focus:ring-2 focus:ring-volt"
            />
            <span className="text-sm text-mute">Enabled</span>
          </label>
          <textarea
            rows={3}
            placeholder="Announcement text"
            value={announcement.text || ''}
            onChange={(e) => setAnnouncement({ ...announcement, text: e.target.value })}
            className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mt-2"
          />
        </div>
      </div>
      <VoltButton onClick={handleSave} className="mt-6 w-full">
        SAVE CONTENT
      </VoltButton>
    </div>
  )
}
