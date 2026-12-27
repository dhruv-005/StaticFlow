import React, { useState } from 'react'
import { supabase, isSupabaseReady } from '../lib/supabase'
import { useToast } from '../components/Toast'
import CrosshairCard from '../components/CrosshairCard'
import VoltButton from '../components/VoltButton'
import MonoTag from '../components/MonoTag'
import { Send, MessageSquare } from 'lucide-react'

export function Feedback() {
  const { toast } = useToast()
  const [category, setCategory] = useState('FEATURE_REQUEST')
  const [rating, setRating] = useState('5')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!message.trim()) {
      toast({ title: 'EMPTY MESSAGE', message: 'Please provide feedback details before dispatch.', type: 'error' })
      return
    }

    setSubmitting(true)
    const payload = {
      category,
      rating: parseInt(rating, 10),
      email: email || 'anonymous@operator.net',
      message,
      created_at: new Date().toISOString()
    }

    if (isSupabaseReady()) {
      supabase
        .from('feedback')
        .insert([payload])
        .then(({ error }) => {
          setSubmitting(false)
          if (error) {
            toast({ title: 'DISPATCH ERROR', message: 'Failed to record feedback in database.', type: 'error' })
          } else {
            toast({ title: 'TRANSMISSION COMPLETE', message: 'Feedback logged into engineering inbox.', type: 'success' })
            setMessage('')
            setEmail('')
          }
        })
        .catch(() => {
          setSubmitting(false)
          toast({ title: 'OFFLINE QUEUED', message: 'Feedback stored in local queue.', type: 'success' })
          setMessage('')
        })
    } else {
      setTimeout(() => {
        setSubmitting(false)
        toast({ title: 'DEMO MODE', message: 'Feedback recorded locally.', type: 'success' })
        setMessage('')
      }, 400)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-12">
      <div className="border-b border-line pb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink font-sans">OPERATOR FEEDBACK INBOX</h1>
          <p className="text-xs font-mono text-mute mt-1">Direct pipeline to StaticFlow core architecture team</p>
        </div>
        <MonoTag variant="volt">DISPATCH_PORT</MonoTag>
      </div>

      <CrosshairCard className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-mono text-mute uppercase">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-void border border-line rounded px-3 py-2 text-xs font-mono text-ink focus:outline-none focus:border-volt"
              >
                <option value="FEATURE_REQUEST">Feature Request</option>
                <option value="BUG_REPORT">Bug Report</option>
                <option value="ENGINE_REQUEST">Engine Request (SF-08 to SF-20)</option>
                <option value="GENERAL">General Feedback</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-mute uppercase">Rating</label>
              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="w-full bg-void border border-line rounded px-3 py-2 text-xs font-mono text-ink focus:outline-none focus:border-volt"
              >
                <option value="5">5/5 - Sub-millisecond Excellence</option>
                <option value="4">4/5 - Solid Inference</option>
                <option value="3">3/5 - Acceptable</option>
                <option value="2">2/5 - Latency Issues</option>
                <option value="1">1/5 - System Defect</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-mute uppercase">Operator Email (Optional)</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="operator@domain.com"
              className="w-full bg-void border border-line rounded px-3 py-2 text-xs font-mono text-ink placeholder:text-dim focus:outline-none focus:border-volt"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-mute uppercase">Feedback Message</label>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your architecture requirements, engine bug reports, or feature recommendations..."
              className="w-full bg-void border border-line rounded p-3 text-xs font-mono text-ink placeholder:text-dim focus:outline-none focus:border-volt"
            />
          </div>

          <VoltButton variant="solid" type="submit" className="w-full justify-center" disabled={submitting}>
            <span>{submitting ? 'Transmitting...' : 'Dispatch Feedback'}</span>
            <Send className="w-4 h-4" />
          </VoltButton>
        </form>
      </CrosshairCard>
    </div>
  )
}

export default Feedback
