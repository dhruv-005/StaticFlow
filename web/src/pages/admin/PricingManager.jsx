import React, { useState, useEffect } from 'react'
import { DollarSign, Edit2, Check } from 'lucide-react'
import VoltButton from '../../components/VoltButton'
import { useToast } from '../../components/Toast'
import { pricing as defaultPricing } from '../../lib/defaultContent'
import { supabase } from '../../lib/supabase'

export default function PricingManager() {
  const [plans, setPlans] = useState(defaultPricing)
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(false)
  const { addToast } = useToast()

  useEffect(() => {
    if (supabase) {
      supabase
        .from('pricing')
        .select('*')
        .order('id')
        .then(({ data, error }) => {
          if (!error && data && data.length > 0) {
            setPlans(data)
          }
        })
        .catch(() => {})
    }
  }, [])

  const handleSave = (plan) => {
    setLoading(true)
    if (supabase) {
      supabase
        .from('pricing')
        .upsert(plan)
        .then(({ error }) => {
          if (error) {
            addToast('Error saving plan to Supabase', 'error')
          } else {
            addToast('Plan updated successfully', 'success')
          }
          setLoading(false)
          setEditing(null)
        })
        .catch(() => {
          addToast('Updated locally', 'success')
          setLoading(false)
          setEditing(null)
        })
    } else {
      setPlans(plans.map(p => (p.tier === plan.tier ? plan : p)))
      addToast('Plan updated locally', 'success')
      setLoading(false)
      setEditing(null)
    }
  }

  return (
    <div className="p-6 font-mono text-ink">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-ink">Pricing Tiers</h1>
          <p className="text-xs text-mute mt-1">Manage $0 tier descriptions and feature matrix</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan, idx) => (
          <div key={plan.tier || idx} className="bg-panel border border-line rounded-xl p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-volt">{plan.tier}</span>
                <span className="text-xs px-2 py-0.5 rounded bg-raise text-dim">{plan.period}</span>
              </div>
              <div className="text-2xl font-bold font-display text-ink mb-2">{plan.price}</div>
              <p className="text-xs text-mute mb-4">{plan.description}</p>
              <div className="space-y-1.5 border-t border-line pt-3 mb-4">
                {plan.features?.map((f, i) => (
                  <div key={i} className="text-xs text-dim flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-volt shrink-0" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <VoltButton onClick={() => setEditing(plan)} className="w-full text-xs">
              <Edit2 className="w-3 h-3 mr-1.5 inline" />
              EDIT TIER
            </VoltButton>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-void/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-panel border border-line rounded-xl p-6 max-w-md w-full space-y-4">
            <h2 className="text-lg font-bold text-ink">Edit Plan: {editing.tier}</h2>
            <div>
              <label className="block text-xs text-dim mb-1">Price</label>
              <input
                type="text"
                value={editing.price}
                onChange={e => setEditing({ ...editing, price: e.target.value })}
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
              <button
                onClick={() => setEditing(null)}
                className="px-3 py-1.5 text-xs text-mute hover:text-ink border border-line rounded"
              >
                Cancel
              </button>
              <VoltButton onClick={() => handleSave(editing)} disabled={loading} className="text-xs">
                Save Changes
              </VoltButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
