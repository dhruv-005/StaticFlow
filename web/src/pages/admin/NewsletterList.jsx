import React, { useState, useEffect } from 'react'
import { Mail, Download, RefreshCw } from 'lucide-react'
import VoltButton from '../../components/VoltButton'
import { useToast } from '../../components/Toast'
import { supabase } from '../../lib/supabase'

export default function NewsletterList() {
  const [subscribers, setSubscribers] = useState([])
  const [loading, setLoading] = useState(true)
  const { addToast } = useToast()

  const fetchSubscribers = () => {
    setLoading(true)
    if (!supabase) {
      setSubscribers([
        { id: 1, email: 'dev@staticflow.io', created_at: '2026-12-20T10:00:00Z' },
        { id: 2, email: 'hacker@terminal.dev', created_at: '2026-12-22T14:30:00Z' },
        { id: 3, email: 'engineer@cloud.net', created_at: '2026-12-26T09:15:00Z' },
      ])
      setLoading(false)
      return
    }

    supabase
      .from('newsletter')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) {
          addToast('Failed to load subscribers', 'error')
        } else {
          setSubscribers(data || [])
        }
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }

  useEffect(() => {
    fetchSubscribers()
  }, [])

  const exportCSV = () => {
    if (subscribers.length === 0) return
    const csvContent = 'data:text/csv;charset=utf-8,' + ['Email,Subscribed Date', ...subscribers.map(s => `${s.email},${s.created_at}`)].join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', 'staticflow_subscribers.csv')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    addToast('Subscribers exported to CSV', 'success')
  }

  return (
    <div className="p-6 font-mono">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-ink">Newsletter Dispatches</h1>
          <p className="text-xs text-mute mt-1">Manage platform release and update subscribers</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchSubscribers}
            className="p-2 border border-line rounded-lg text-mute hover:text-ink hover:bg-raise transition-colors"
            title="Refresh list"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <VoltButton onClick={exportCSV} className="text-xs">
            <Download className="w-3.5 h-3.5 mr-1.5 inline" />
            EXPORT CSV
          </VoltButton>
        </div>
      </div>

      <div className="bg-panel border border-line rounded-xl overflow-hidden">
        <div className="p-4 border-b border-line flex items-center justify-between bg-raise text-xs text-mute">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-volt" />
            <span>Total Subscribers: <strong className="text-ink">{subscribers.length}</strong></span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-void/50 border-b border-line text-dim">
              <tr>
                <th className="px-4 py-3">EMAIL</th>
                <th className="px-4 py-3">JOINED DATE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {subscribers.length === 0 ? (
                <tr>
                  <td colSpan={2} className="px-4 py-8 text-center text-dim">
                    {loading ? 'Fetching subscribers...' : 'No subscribers recorded yet.'}
                  </td>
                </tr>
              ) : (
                subscribers.map((sub, idx) => (
                  <tr key={sub.id || idx} className="hover:bg-raise/50 transition-colors">
                    <td className="px-4 py-3 text-ink font-medium">{sub.email}</td>
                    <td className="px-4 py-3 text-dim">{new Date(sub.created_at).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
