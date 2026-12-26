import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import VoltButton from '../../components/VoltButton'

export default function ChangelogManager() {
  const [entries, setEntries] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    if (!supabase) return
    supabase.from('changelog').select('*').then(({ data }) => setEntries(data || [])).catch(() => setEntries([]))
  }, [])

  const handleSave = (c) => {
    if (!supabase) return
    supabase.from('changelog').upsert({ ...c, updated_at: new Date().toISOString() })
      .then(() => {
        VoltButton.toast('CHANGELOG ENTRY SAVED')
        if (!editing) fetchEntries()
      })
      .catch(() => VoltButton.toast('Save failed', 'error'))
  }

  const fetchEntries = () => {
    if (!supabase) return
    supabase.from('changelog').select('*').then(({ data }) => setEntries(data || [])).catch(() => setEntries([]))
  }

  const handleDelete = (id) => {
    if (!supabase) return
    if (window.confirm('Delete this changelog entry?')) {
      supabase.from('changelog').delete().eq('id', id)
        .then(() => {
          VoltButton.toast('CHANGELOG ENTRY DELETED')
          fetchEntries()
        })
        .catch(() => VoltButton.toast('Delete failed', 'error'))
    }
  }

  return (
    <div className="p-8">
      <h1 className="font-display font-bold text-2xl">Changelog Manager</h1>
      <VoltButton onClick={() => setEditing(!editing)} className="mb-6">
        {editing ? 'Cancel' : 'NEW ENTRY'}
      </VoltButton>
      <div className="overflow-x-auto">
        <table className="w-full bg-void border border-line rounded-lg">
          <thead>
            <tr className="border-b border-line">
              <th className="p-3 text-left text-sm font-mono text-mute">Version</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Title</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Published</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Actions</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.id} className="border-b border-line">
                <td className="p-3"><input value={e.version || ''} onChange={(e) => setEntries(entries.map(x => x.id === e.id ? { ...x, version: e.target.value } : x))} className="w-full bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink placeholder:text-dim" /></td>
                <td className="p-3"><input value={e.title || ''} onChange={(e) => setEntries(entries.map(x => x.id === e.id ? { ...x, title: e.target.value } : x))} className="w-full bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink placeholder:text-dim" /></td>
                <td className="p-3">
                  <select
                    className="bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink"
                    onChange={(e) => setEntries(entries.map(x => x.id === e.id ? { ...x, published: e.target.value === 'true' } : x))}
                  >
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </td>
                <td className="p-3"><VoltButton variant="danger" size="sm" onClick={() => handleDelete(e.id)}>Delete</VoltButton></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && (
        <div className="mt-6 p-4 bg-panel border border-line rounded-lg">
          <h3 className="font-medium mb-3">Add New Entry</h3>
          <input placeholder="Version" value={editing?.version || ''} onChange={(e) => setEditing(prev => prev ? { ...prev, version: e.target.value } : { version: e.target.value })} className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mb-3" />
          <input placeholder="Title" value={editing?.title || ''} onChange={(e) => setEditing(prev => prev ? { ...prev, title: e.target.value } : { title: e.target.value })} className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mb-3" />
          <VoltButton onClick={() => { handleSave(editing); setEditing(null) }} className="w-full">Save</VoltButton>
        </div>
      )}
    </div>
  )
}
