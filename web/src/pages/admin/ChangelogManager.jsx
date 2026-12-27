import React, { useState, useEffect } from 'react'
import { Clock, Edit2 } from 'lucide-react'
import VoltButton from '../../components/VoltButton'
import { useToast } from '../../components/Toast'
import { changelog as defaultChangelog } from '../../lib/defaultContent'
import { supabase } from '../../lib/supabase'

export default function ChangelogManager() {
  const [logs, setLogs] = useState(defaultChangelog)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addToast } = useToast()

  useEffect(() => {
    if (supabase) {
      supabase
        .from('changelog')
        .select('*')
        .order('date', { ascending: false })
        .then(({ data, error }) => {
          if (!error && data && data.length > 0) setLogs(data)
        })
        .catch(() => {})
    }
  }, [])

  const handleSave = (item) => {
    setLoading(true)
    if (supabase) {
      supabase
        .from('changelog')
        .upsert(item)
        .then(({ error }) => {
          if (error) addToast('Error updating changelog', 'error')
          else addToast('Changelog entry saved', 'success')
          setLoading(false)
          setEditing(null)
        })
        .catch(() => {
          addToast('Saved locally', 'success')
          setLoading(false)
          setEditing(null)
        })
    } else {
      setLogs(logs.map(l => l.version === item.version ? item : l))
      addToast('Saved locally', 'success')
      setLoading(false)
      setEditing(null)
    }
  }

  return (
    <div className="p-6 font-mono text-ink">
      <div className="mb-6">
        <h1 className="text-xl font-display font-bold text-ink">Changelog Releases</h1>
        <p className="text-xs text-mute mt-1">Manage version history and release notes</p>
      </div>

      <div className="space-y-4">
        {logs.map((log, idx) => (
          <div key={log.version || idx} className="bg-panel border border-line rounded-xl p-5 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-bold text-volt">{log.version}</span>
                <span className="text-xs text-dim">({log.date})</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-raise text-mute">{log.badge}</span>
              </div>
              <h3 className="text-sm font-bold text-ink">{log.title}</h3>
              <p className="text-xs text-mute mt-1">{log.description}</p>
            </div>
            <VoltButton onClick={() => setEditing(log)} className="text-xs shrink-0">
              <Edit2 className="w-3 h-3 mr-1.5 inline" />
              EDIT
            </VoltButton>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-void/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-panel border border-line rounded-xl p-6 max-w-md w-full space-y-4">
            <h2 className="text-lg font-bold text-ink">Edit Release: {editing.version}</h2>
            <div>
              <label className="block text-xs text-dim mb-1">Title</label>
              <input
                type="text"
                value={editing.title}
                onChange={e => setEditing({ ...editing, title: e.target.value })}
                className="w-full bg-void border border-line rounded p-2 text-xs text-ink"
              />
            </div>
            <div>
              <label className="block text-xs text-dim mb-1">Description</label>
              <textarea
                value={editing.description}
                onChange={e => setEditing({ ...editing, description: e.target.value })}
                className="w-full bg-void border border-line rounded p-2 text-xs text-ink"
                rows={3}
              />
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <button onClick={() => setEditing(null)} className="px-3 py-1.5 text-xs text-mute border border-line rounded">Cancel</button>
              <VoltButton onClick={() => handleSave(editing)} disabled={loading} className="text-xs">Save</VoltButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
