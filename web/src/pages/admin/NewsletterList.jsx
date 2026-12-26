import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import VoltButton from '../../components/VoltButton'

export default function NewsletterList() {
  const [subscribers, setSubscribers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) return
    supabase.from('newsletter').select('*').order('created_at', { ascending: false }).then(({ data }) => { setSubscribers(data || []); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  const handleDelete = (id) => {
    if (!supabase) return
    if (window.confirm('Delete this subscriber?')) {
      supabase.from('newsletter').delete().eq('id', id)
        .then(() => {
          VoltButton.toast('DELETED')
          fetchSubscribers()
        })
        .catch(() => VoltButton.toast('Delete failed', 'error'))
    }
  }

  const fetchSubscribers = () => {
    if (!supabase) return
    supabase.from('newsletter').select('*').order('created_at', { ascending: false }).then(({ data }) => { setSubscribers(data || []); setLoading(false) }).catch(() => setLoading(false))
  }

  const handleExport = () => {
    const emails = subscribers.map(s => s.email).filter(Boolean).join('\n')
    navigator.clipboard.writeText(emails).then(() => {
      VoltButton.toast('EMAILS COPIED')
    }).catch(() => {
      VoltButton.toast('COPY FAILED', 'error')
    })
  }

  const handleCSV = () => {
    const csv = ['email,created_at'].concat(subscribers.map(s => [s.email, s.created_at || '']).map(r => r.join(','))).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'newsletter.csv'
    a.click()
    URL.revokeObjectURL(url)
    VoltButton.toast('CSV EXPORTED')
  }

  if (loading) return null

  return (
    <div className="p-8">
      <h1 className="font-display font-bold text-2xl">Newsletter List</h1>
      <div className="flex gap-3 mb-4">
        <VoltButton onClick={handleExport} className="flex-1 py-2 bg-void border border-line rounded-lg font-mono text-sm text-ink">
          COPY ALL
        </VoltButton>
        <VoltButton onClick={handleCSV} className="flex-1 py-2 bg-void border border-line rounded-lg font-mono text-sm text-ink">
          EXPORT CSV
        </VoltButton>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full bg-void border border-line rounded-lg">
          <thead>
            <tr className="border-b border-line">
              <th className="p-3 text-left text-sm font-mono text-mute">Email</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Joined</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subscribers.map((s) => (
              <tr key={s.id} className="border-b border-line">
                <td className="p-3 font-mono text-mono">{s.email}</td>
                <td className="p-3 font-mono text-mono text-sm">{s.created_at || ''}</td>
                <td className="p-3"><VoltButton variant="danger" size="sm" onClick={() => handleDelete(s.id)}>Delete</VoltButton></td>
              </tr>
            ))
          </tbody>
        </table>
      </div>
    </div>
  )
}
