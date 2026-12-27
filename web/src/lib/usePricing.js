import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { pricingTiers as defaultPricingTiers } from './defaultContent'

// Re-export sibling hooks for backward compatibility
export { useHero, useStats, useSteps } from './useContent'
export { useFeatures, useLiveFeatures, useRoadmap } from './useFeatures'
export { usePrompts } from './usePrompts'
export { useDocs } from './useDocs'
export { useChangelog } from './useChangelog'

export function usePricing() {
  const [tiers, setTiers] = useState(defaultPricingTiers || [])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('pricing')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data: rows, error }) => {
        if (!error && rows && rows.length > 0) {
          setTiers(rows)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { tiers, pricing: tiers, data: tiers, pricingTiers: tiers, loading }
}

export default usePricing
