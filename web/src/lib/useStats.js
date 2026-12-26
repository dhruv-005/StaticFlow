import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { stats as defaultStats } from '../lib/defaultContent'

export function useStats() {
  const [data, setData] = useState(defaultStats)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('site_content')
      .select('value')
      .eq('key', 'stats')
      .single()
      .then(({ data, error }) => {
        if (!error && data && data.value) {
          setData(data.value)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { stats: data, isLoading: loading }
}