import React, { useState, useEffect } from 'react'
import { FileText, Edit2, Plus, Check, Trash2 } from 'lucide-react'
import VoltButton from '../../components/VoltButton'
import { useToast } from '../../components/Toast'
import { docs as defaultDocs } from '../../lib/defaultContent'
import { supabase } from '../../lib/supabase'

export default function DocsManager() {
  const [docsList, setDocsList] = useState(defaultDocs)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addToast } = useToast()

  useEffect(() => {
    if (supabase) {
      supabase
        .from('docs')
        .select('*')
        .order('id')
        .then(({ data, error }) => {
          if (!error && data && data.length > 0) {
            setDocsList(data)
          }
        })
        .catch(() => {})
    }
  }, [])

  const handleSave = (doc) => {
    setLoading(true)
    if (supabase) {
      supabase
        .from('docs')
        .upsert(doc)
        .then(({ error }) => {
          if (error) {
            addToast('Error saving doc to Supabase', 'error')
          } else {
            addToast('Documentation updated', 'success')
          }
          setLoading(false)
          setEditing(null)
        })
        .catch(() => {
          addToast('Saved locally', 'success')
          setLoading(false)
          setEditing(null)
        })
    } else {
      setDocsList(docsList.map(d => (d.slug === doc.slug ? doc : d)))
      addToast('Saved locally', 'success')
      setLoading(false)
      setEditing(null)
    }
  }

  return (
    <div className="p-6 font-mono text-ink">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-ink">Documentation Manager</h1>
          <p className="text-xs text-mute mt-1">Manage API documentation pages and markdown specifications</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {docsList.map((doc, idx) => (
          <div key={doc.slug || idx} className="bg-panel border border-line rounded-xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-volt uppercase">{doc.category || 'Guide'}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-raise text-dim font-mono">{doc.slug}</span>
              </div>
              <h3 className="text-base font-bold text-ink mb-2">{doc.title}</h3>
              <p className="text-xs text-mute line-clamp-3 mb-4">{doc.content}</p>
            </div>
            <VoltButton onClick={() => setEditing(doc)} className="w-full text-xs">
              <Edit2 className="w-3 h-3 mr-1.5 inline" />
              EDIT DOCUMENT
            </VoltButton>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-void/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-panel border border-line rounded-xl p-6 max-w-lg w-full space-y-4">
            <h2 className="text-lg font-bold text-ink">Edit Doc: {editing.title}</h2>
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
              <label className="block text-xs text-dim mb-1">Category</label>
              <input
                type="text"
                value={editing.category || ''}
                onChange={e => setEditing({ ...editing, category: e.target.value })}
                className="w-full bg-void border border-line rounded p-2 text-xs text-ink"
              />
            </div>
            <div>
              <label className="block text-xs text-dim mb-1">Markdown Content</label>
              <textarea
                value={editing.content}
                onChange={e => setEditing({ ...editing, content: e.target.value })}
                className="w-full bg-void border border-line rounded p-2 text-xs text-ink font-mono"
                rows={8}
              />
            </div>
            <div className="flex gap-2 justify-end pt-2">
              <button
                onClick={() => setEditing(null)}
                className="px-3 py-1.5 text-xs text-mute hover:text-ink border border-line rounded"
              >
                Cancel
              </button>
              <VoltButton onClick={() => handleSave(editing)} disabled={loading} className="text-xs">
                Save Doc
              </VoltButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
