import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'

export function useChangelog() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('changelog')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data) {
          setData(data)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { changelog: data, isLoading: loading }
}