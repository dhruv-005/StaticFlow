import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import VoltButton from '../../components/VoltButton'

export default function DocsManager() {
  const [docs, setDocs] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    if (!supabase) return
    supabase.from('docs').select('*').then(({ data }) => setDocs(data || [])).catch(() => setDocs([]))
  }, [])

  const handleSave = (d) => {
    if (!supabase) return
    supabase.from('docs').upsert({ ...d, updated_at: new Date().toISOString() })
      .then(() => {
        VoltButton.toast('DOC SAVED')
        if (!editing) fetchDocs()
      })
      .catch(() => VoltButton.toast('Save failed', 'error'))
  }

  const fetchDocs = () => {
    if (!supabase) return
    supabase.from('docs').select('*').then(({ data }) => setDocs(data || [])).catch(() => setDocs([]))
  }

  const handleDelete = (id) => {
    if (!supabase) return
    if (window.confirm('Delete this doc?')) {
      supabase.from('docs').delete().eq('id', id)
        .then(() => {
          VoltButton.toast('DOC DELETED')
          fetchDocs()
        })
        .catch(() => VoltButton.toast('Delete failed', 'error'))
    }
  }

  return (
    <div className="p-8">
      <h1 className="font-display font-bold text-2xl">Docs Manager</h1>
      <VoltButton onClick={() => setEditing(!editing)} className="mb-6">
        {editing ? 'Cancel' : 'NEW DOC'}
      </VoltButton>
      <div>
        <div className="space-y-3">
          {docs.map((d) => (
            <div key={d.id} className="border-b border-line pb-3 mb-3">
              <h4 className="font-medium">{d.title}</h4>
              <p className="text-sm text-mono text-dim">{d.slug}</p>
              <VoltButton variant="danger" size="sm" onClick={() => handleDelete(d.id)}>Delete</VoltButton>
            </div>
          ))}
        </div>
        <VoltButton onClick={() => setEditing(!editing)} className="mt-3 w-full">{editing ? 'Cancel' : 'NEW DOC'}</VoltButton>
      </div>
      {editing && (
        <div className="mt-6 p-4 bg-panel border border-line rounded-lg">
          <h3 className="font-medium mb-3">Edit Doc</h3>
          <input placeholder="Title" value={editing?.title || ''} onChange={(e) => setEditing(prev => prev ? { ...prev, title: e.target.value } : { title: e.target.value })} className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mb-3" />
          <input placeholder="Slug" value={editing?.slug || ''} onChange={(e) => setEditing(prev => prev ? { ...prev, slug: e.target.value } : { slug: e.target.value })} className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mb-3" />
          <textarea rows={10} placeholder="Content" value={editing?.content || ''} onChange={(e) => setEditing(prev => prev ? { ...prev, content: e.target.value } : { content: e.target.value })} className="w-full bg-void border border-line rounded-lg p-3 font-mono text-sm whitespace-pre-wrap" /></textarea>
          <VoltButton onClick={() => { handleSave(editing); setEditing(null) }} className="mt-4 w-full">Save</VoltButton>
        </div>
      ))
    )
  )
}
