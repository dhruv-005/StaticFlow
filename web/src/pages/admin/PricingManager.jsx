import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import VoltButton from '../../components/VoltButton'
import CrosshairCard from '../../components/CrosshairCard'

export default function PricingManager() {
  const [tiers, setTiers] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    if (!supabase) return
    supabase.from('pricing').select('*').then(({ data }) => setTiers(data || [])).catch(() => setTiers([]))
  }, [])

  const handleSave = (t) => {
    if (!supabase) return
    supabase.from('pricing').upsert({ ...t, updated_at: new Date().toISOString() })
      .then(() => {
        VoltButton.toast('PRICING SAVED')
        if (!editing) fetchTiers()
      })
      .catch(() => VoltButton.toast('Save failed', 'error'))
  }

  const fetchTiers = () => {
    if (!supabase) return
    supabase.from('pricing').select('*').then(({ data }) => setTiers(data || [])).catch(() => setTiers([]))
  }

  const handleDelete = (id) => {
    if (!supabase) return
    if (window.confirm('Delete this pricing tier?')) {
      supabase.from('pricing').delete().eq('id', id)
        .then(() => {
          VoltButton.toast('PRICING DELETED')
          fetchTiers()
        })
        .catch(() => VoltButton.toast('Delete failed', 'error'))
    }
  }

  return (
    <div className="p-8">
      <h1 className="font-display font-bold text-2xl">Pricing Manager</h1>
      <VoltButton onClick={() => setEditing(!editing)} className="mb-6">
        {editing ? 'Cancel' : 'ADD TIER'}
      </VoltButton>
      <div className="overflow-x-auto">
        <table className="w-full bg-void border border-line rounded-lg">
          <thead>
            <tr className="border-b border-line">
              <th className="p-3 text-left text-sm font-mono text-mute">Name</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Price</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Highlighted</th>
              <th className="p-3 text-left text-sm font-mono text-mute">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tiers.map((t) => (
              <tr key={t.id} className="border-b border-line">
                <td className="p-3"><input value={t.name || ''} onChange={(e) => setTiers(tiers.map(x => x.id === t.id ? { ...x, name: e.target.value } : x))} className="w-full bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink placeholder:text-dim" /></td>
                <td className="p-3"><input value={t.price || ''} onChange={(e) => setTiers(tiers.map(x => x.id === t.id ? { ...x, price: e.target.value } : x))} className="w-full bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink placeholder:text-dim" /></td>
                <td className="p-3"><select className="bg-void border border-line rounded-lg px-3 py-2 font-mono text-sm text-ink" onChange={(e) => setTiers(tiers.map(x => x.id === t.id ? { ...x, highlighted: e.target.value === 'true' } : x))}><option value="true">Yes</option><option value="false">No</option></select></td>
                <td className="p-3"><VoltButton variant="danger" size="sm" onClick={() => handleDelete(t.id)}>Delete</VoltButton></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {editing && (
        <div className="mt-6 p-4 bg-panel border border-line rounded-lg">
          <h3 className="font-medium mb-3">Add New Tier</h3>
          <input placeholder="HOBBYIST" value={editing?.name || ''} onChange={(e) => setEditing(prev => prev ? { ...prev, name: e.target.value } : { name: e.target.value })} className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mb-3" />
          <input price placeholder="$0" value={editing?.price || ''} onChange={(e) => setEditing(prev => prev ? { ...prev, price: e.target.value } : { price: e.target.value })} className="w-full bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink placeholder:text-dim mb-3" />
          <select className="bg-void border border-line rounded-lg px-4 py-3 font-mono text-sm text-ink" onChange={(e) => setEditing(prev => prev ? { ...prev, highlighted: e.target.value === 'true' } : { highlighted: e.target.value === 'true' })}><option value="true">Yes</option><option value="false">No</option></select>
          <VoltButton onClick={() => { handleSave(editing); setEditing(null) }} className="w-full">Save</VoltButton>
        </div>
      ))
    )
}
