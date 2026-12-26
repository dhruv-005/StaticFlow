import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import CrosshairCard from '../../components/CrosshairCard'
import VoltButton from '../../components/VoltButton'

export default function Dashboard() {
  const [liveCount, setLiveCount] = useState(0)
  const [promptCount, setPromptCount] = useState(0)
  const [docCount, setDocCount] = useState(0)
  const [pageViews, setPageViews] = useState(0)

  useEffect(() => {
    if (!supabase) return
    supabase.from('features').select('*, count: *').eq('status', 'live').then(({ count }) => setLiveCount(count || 0))
    supabase.from('prompts').select('*, count: *').then(({ count }) => setPromptCount(count || 0))
    supabase.from('docs').select('*, count: *').then(({ count }) => setDocCount(count || 0))
    supabase.from('page_views').select('*').eq('id', 1).then(({ count }) => setPageViews(count || 0))
  }, [])

  return (
    <div className="p-8">
      <h1 className="font-display font-bold text-3xl">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
        <CrosshairCard>
          <MonoTag variant="live">LIVE</MonoTag>
          <div className="font-display font-bold text-4xl mt-2">{liveCount}</div>
          <div className="text-mute text-xs uppercase">Live Features</div>
        </CrosshairCard>
        <CrosshairCard>
          <MonoTag>PROMPTS</MonoTag>
          <div className="font-display font-bold text-4xl mt-2">{promptCount}</div>
          <div className="text-mute text-xs uppercase">Prompts</div>
        </CrosshairCard>
        <CrosshairCard>
          <MonoTag>DOCS</MonoTag>
          <div className="font-display font-bold text-4xl mt-2">{docCount}</div>
          <div className="text-mute text-xs uppercase">Docs Pages</div>
        </CrosshairCard>
        <CrosshairCard>
          <MonoTag>VIEWS</MonoTag>
          <div className="font-display font-bold text-4xl mt-2">{pageViews}</div>
          <div className="text-mute text-xs uppercase">Page Views</div>
        </CrosshairCard>
      </div>
    </div>
  )
}
