import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import VoltButton from '../../components/VoltButton'

export default function FeedbackInbox() {
  const [feedback, setFeedback] = useState([])
  const { unreadCount } = useFeedbackUnreadCount()

  useEffect(() => {
    if (!supabase) return
    supabase.from('feedback').select('*').order('created_at', { ascending: false }).then(({ data }) => setFeedback(data || [])).catch(() => setFeedback([]))
  }, [])

  const handleMarkRead = (id) => {
    if (!supabase) return
    supabase.from('feedback').update({ read: true }).eq('id', id)
      .then(() => {
        VoltButton.toast('MARKED READ')
        fetchFeedback()
      })
      .catch(() => VoltButton.toast('Update failed', 'error'))
  }

  const handleDelete = (id) => {
    if (!supabase) return
    if (window.confirm('Delete this feedback?')) {
      supabase.from('feedback').delete().eq('id', id)
        .then(() => {
          VoltButton.toast('DELETED')
          fetchFeedback()
        })
        .catch(() => VoltButton.toast('Delete failed', 'error'))
    }
  }

  const fetchFeedback = () => {
    if (!supabase) return
    supabase.from('feedback').select('*').order('created_at', { ascending: false }).then(({ data }) => setFeedback(data || [])).catch(() => setFeedback([]))
  }

  return (
    <div className="p-8">
      <h1 className="font-display font-bold text-2xl">Feedback Inbox</h1>
      <div className="mb-6">
        <VoltButton variant="secondary" className="text-sm">
          Unread: <span className="font-semibold text-volt">{unreadCount}</span>
        </VoltButton>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full bg-void border border-line rounded-lg">
          <thead>
            <tr className="border-b border-line">
              <th className="p-3 text-left text-sm font-mono text-mute">Name</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Email</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Message</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Read</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Actions</th>
            </tr>
          </thead>
          <tbody>
            {feedback.map((f) => (
              <tr key={f.id} className="border-b border-line">
                <td className="p-3 font-mono text-mono">{f.name || ''}</td>
                <td className="p-3 font-mono text-mono">{f.email || ''}</td>
                <td className="p-3">
                  <div className="truncate max-w-xs" title={f.message || ''}>
                    <font-mono className="text-[10px] text-dim">{f.message ? f.message.slice(0, 100) + (f.message.length > 100 ? '...' : '') : 'No message'}</font-mono>
                  </div>
                </td>
                <td className="p-3">
                  {f.read ? (
                    <span className="text-volt">Read</span>
                  ) : (
                    <VoltButton variant="link" size="sm" onClick={() => handleMarkRead(f.id)}>Mark Read</VoltButton>
                  )}
                </td>
                <td className="p-3"><VoltButton variant="danger" size="sm" onClick={() => handleDelete(f.id)}>Delete</VoltButton></td>
              </tr>
            ))
          </tbody>
        </table>
      </div>
    </div>
  )
}
