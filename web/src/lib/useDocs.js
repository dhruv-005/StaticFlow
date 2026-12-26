import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { docs as defaultDocs } from '../lib/defaultContent'

export function useDocs() {
  const [data, setData] = useState(defaultDocs)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('docs')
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

  return { docs: data, isLoading: loading }
}