import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { changelog as defaultChangelog } from './defaultContent'

export function useChangelog() {
  const [changelog, setChangelog] = useState(defaultChangelog || [])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('changelog')
      .select('*')
      .order('release_date', { ascending: false })
      .then(({ data: rows, error }) => {
        if (!error && rows && rows.length > 0) {
          setChangelog(rows)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { changelog, data: changelog, loading }
}

export default useChangelog
