import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import VoltButton from '../../components/VoltButton'
import CrosshairCard from '../../components/CrosshairCard'

export default function FeaturesManager() {
  const [features, setFeatures] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    if (!supabase) return
    supabase.from('features').select('*').then(({ data }) => setFeatures(data || [])).catch(() => setFeatures([]))
  }, [])

  const handleSave = (f) => {
    if (!supabase) return
    supabase.from('features').upsert({ ...f, updated_at: new Date().toISOString() })
      .then(() => {
        VoltButton.toast('FEATURE SAVED')
        if (!editing) fetchFeatures()
      })
      .catch(() => VoltButton.toast('Save failed', 'error'))
  }

  const fetchFeatures = () => {
    if (!supabase) return
    supabase.from('features').select('*').then(({ data }) => setFeatures(data || [])).catch(() => setFeatures([]))
  }

  const handleDelete = (id) => {
    if (!supabase) return
    if (window.confirm('Delete this feature?')) {
      supabase.from('features').delete().eq('id', id)
        .then(() => {
          VoltButton.toast('FEATURE DELETED')
          fetchFeatures()
        })
        .catch(() => VoltButton.toast('Delete failed', 'error'))
    }
  }

  return (
    <div className="p-8">
      <h1 className="font-display font-bold text-2xl">Features Manager</h1>
      <VoltButton onClick={() => setEditing(!editing)} className="mb-6">
        {editing ? 'Cancel' : 'ADD FEATURE'}
      </VoltButton>
      <div className="overflow-x-auto">
        <table className="w-full bg-void border border-line rounded-lg">
          <thead>
            <tr className="border-b border-line">
              <th className="p-3 text-left text-sm font-mono text-mute">ID</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Title</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Milestone</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Status</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Actions</th>
            </tr>
          </thead>
          <tbody>
            {features.map((f) => (
              <tr key={f.id} className="border-b border-line">
                <td className="p-3 font-mono text-mute">{f.id}</td>
                <td className="p-3">
                  <input
                    value={f.title || ''}
                    onChange={(e) => setFeatures(features.map(x => x.id === f.id ? { ...x, title: e.target.value } : x))}
                    className="w-full bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink placeholder:text-dim"
                  />
                </td>
                <td className="p-3">
                  <select
                    className="bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink"
                    onChange={(e) => setFeatures(features.map(x => x.id === f.id ? { ...x, milestone: e.target.value } : x))}
                  >
                    <option value="M1">M1</option>
                    <option value="M2">M2</option>
                    <option value="M3">M3</option>
                    <option value="M4">M4</option>
                  </select>
                </td>
                <td className="p-3">
                  <select
                    className="bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink"
                    onChange={(e) => setFeatures(features.map(x => x.id === f.id ? { ...x, status: e.target.value } : x))}
                  >
                    <option value="live">Live</option>
                    <option value="in-progress">In Progress</option>
                    <option value="planned">Planned</option>
                  </select>
                </td>
                <td className="p-3">
                  <VoltButton variant="danger" size="sm" onClick={() => handleDelete(f.id)}>
                    Delete
                  </VoltButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && (
        <div className="mt-6 p-4 bg-panel border border-line rounded-lg">
          <h3 className="font-medium mb-3">Add New Feature</h3>
          <input
            placeholder="SF-XX"
            value={editing?.id || ''}
            onChange={(e) => setEditing(prev => prev ? { ...prev, id: e.target.value } : { id: e.target.value })}
            className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mb-3"
          />
          <select
            className="bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink"
            onChange={(e) => setEditing(prev => prev ? { ...prev, milestone: e.target.value } : { milestone: e.target.value })}
          >
            <option value="M1">M1</option>
            <option value="M2">M2</option>
            <option value="M3">M3</option>
            <option value="M4">M4</option>
          </select>
          <select
            className="bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink"
            onChange={(e) => setEditing(prev => prev ? { ...prev, status: e.target.value } : { status: e.target.value })}
          >
            <option value="live">Live</option>
            <option value="in-progress">In Progress</option>
            <option value="planned">Planned</option>
          </select>
          <VoltButton onClick={() => { handleSave(editing); setEditing(null) }} className="w-full">
            Save
          </VoltButton>
        </div>
      )}
    </div>
  )
}
