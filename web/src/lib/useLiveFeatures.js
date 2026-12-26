import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { liveFeatures as defaultLiveFeatures } from '../lib/defaultContent'

export function useLiveFeatures() {
  const [data, setData] = useState(defaultLiveFeatures)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('features')
      .select('*')
      .eq('status', 'live')
      .order('sort_order')
      .then(({ data, error }) => {
        if (!error && data) {
          setData(data)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { liveFeatures: data, isLoading: loading }
}