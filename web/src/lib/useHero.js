import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { hero as defaultHero } from '../lib/defaultContent'

export function useHero() {
  const [data, setData] = useState(defaultHero)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('site_content')
      .select('value')
      .eq('key', 'hero')
      .single()
      .then(({ data, error }) => {
        if (!error && data && data.value) {
          setData(data.value)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { hero: data, isLoading: loading }
}