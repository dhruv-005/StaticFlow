import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import VoltButton from '../../components/VoltButton'

export default function PromptsManager() {
  const [prompts, setPrompts] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    if (!supabase) return
    supabase.from('prompts').select('*').then(({ data }) => setPrompts(data || [])).catch(() => setPrompts([]))
  }, [])

  const handleSave = (p) => {
    if (!supabase) return
    supabase.from('prompts').upsert({ ...p, updated_at: new Date().toISOString() })
      .then(() => {
        VoltButton.toast('PROMPT SAVED')
        if (!editing) fetchPrompts()
      })
      .catch(() => VoltButton.toast('Save failed', 'error'))
  }

  const fetchPrompts = () => {
    if (!supabase) return
    supabase.from('prompts').select('*').then(({ data }) => setPrompts(data || [])).catch(() => setPrompts([]))
  }

  const handleDelete = (id) => {
    if (!supabase) return
    if (window.confirm('Delete this prompt?')) {
      supabase.from('prompts').delete().eq('id', id)
        .then(() => {
          VoltButton.toast('PROMPT DELETED')
          fetchPrompts()
        })
        .catch(() => VoltButton.toast('Delete failed', 'error'))
    }
  }

  return (
    <div className="p-8">
      <h1 className="font-display font-bold text-2xl">Prompts Manager</h1>
      <VoltButton onClick={() => setEditing(!editing)} className="mb-6">
        {editing ? 'Cancel' : 'ADD PROMPT'}
      </VoltButton>
      <div className="overflow-x-auto">
        <table className="w-full bg-void border border-line rounded-lg">
          <thead>
            <tr className="border-b border-line">
              <th className="p-3 text-left text-sm font-mono text-mute">Label</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Prompt</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Category</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Actions</th>
            </tr>
          </thead>
          <tbody>
            {prompts.map((p) => (
              <tr key={p.id} className="border-b border-line">
                <td className="p-3"><input value={p.label || ''} onChange={(e) => setPrompts(prompts.map(x => x.id === p.id ? { ...x, label: e.target.value } : x))} className="w-full bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink placeholder:text-dim" /></td>
                <td className="p-3"><textarea rows={2} value={p.prompt || ''} onChange={(e) => setPrompts(prompts.map(x => x.id === p.id ? { ...x, prompt: e.target.value } : x))} className="w-full bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink placeholder:text-dim"></textarea></td>
                <td className="p-3"><input value={p.category || ''} onChange={(e) => setPrompts(prompts.map(x => x.id === p.id ? { ...x, category: e.target.value } : x))} className="w-full bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink placeholder:text-dim" /></td>
                <td className="p-3"><VoltButton variant="danger" size="sm" onClick={() => handleDelete(p.id)}>Delete</VoltButton></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && (
        <div className="mt-6 p-4 bg-panel border border-line rounded-lg">
          <h3 className="font-medium mb-3">Add New Prompt</h3>
          <input placeholder="Label" value={editing?.label || ''} onChange={(e) => setEditing(prev => prev ? { ...prev, label: e.target.value } : { label: e.target.value })} className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mb-3" />
          <textarea rows={2} placeholder="Prompt" value={editing?.prompt || ''} onChange={(e) => setEditing(prev => prev ? { ...prev, prompt: e.target.value } : { prompt: e.target.value })} className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mb-3" />
          <input placeholder="Category" value={editing?.category || ''} onChange={(e) => setEditing(prev => prev ? { ...prev, category: e.target.value } : { category: e.target.value })} className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim" />
          <VoltButton onClick={() => { handleSave(editing); setEditing(null) }} className="w-full">Save</VoltButton>
        </div>
      ))
    )
}
