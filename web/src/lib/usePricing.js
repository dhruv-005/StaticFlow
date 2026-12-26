import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { pricingTiers as defaultPricingTiers } from '../lib/defaultContent'

export function usePricing() {
  const [data, setData] = useState(defaultPricingTiers)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('pricing')
      .select('*')
      .order('sort_order')
      .then(({ data, error }) => {
        if (!error && data) {
          setData(data)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { pricingTiers: data, isLoading: loading }
}