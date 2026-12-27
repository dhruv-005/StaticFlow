import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { docs as defaultDocs } from './defaultContent'

export function useDocs() {
  const [docs, setDocs] = useState(defaultDocs || [])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('docs')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data: rows, error }) => {
        if (!error && rows && rows.length > 0) {
          setDocs(rows)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { docs, data: docs, loading }
}

export default useDocs
