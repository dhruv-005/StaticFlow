import React, { useState, useEffect } from 'react'
import { MessageSquare, RefreshCw } from 'lucide-react'
import { supabase } from '../../lib/supabase'

export default function FeedbackInbox() {
  const [feedback, setFeedback] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchFeedback = () => {
    setLoading(true)
    if (!supabase) {
      setFeedback([
        { id: 1, email: 'alex@dev.co', type: 'feature', message: 'Would love GraphQL schema export in M4.', created_at: '2026-12-24T12:00:00Z' },
        { id: 2, email: 'security@cloud.io', type: 'bug', message: 'OWASP scanner handled BOLA correctly.', created_at: '2026-12-25T15:20:00Z' }
      ])
      setLoading(false)
      return
    }

    supabase
      .from('feedback')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setFeedback(data || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  useEffect(() => {
    fetchFeedback()
  }, [])

  return (
    <div className="p-6 font-mono text-ink">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-ink">Feedback Inbox</h1>
          <p className="text-xs text-mute mt-1">Direct user transmissions and vulnerability reports</p>
        </div>
        <button
          onClick={fetchFeedback}
          className="p-2 border border-line rounded-lg text-mute hover:text-ink transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="space-y-3">
        {feedback.map(item => (
          <div key={item.id} className="bg-panel border border-line rounded-xl p-4">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="font-bold text-volt">{item.email || 'Anonymous Dev'}</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-raise text-mute uppercase">{item.type}</span>
            </div>
            <p className="text-xs text-ink">{item.message}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
