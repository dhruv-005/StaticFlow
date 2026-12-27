import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { prompts as defaultPrompts } from './defaultContent'

export function usePrompts() {
  const [prompts, setPrompts] = useState(defaultPrompts || [])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('prompts')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data: rows, error }) => {
        if (!error && rows && rows.length > 0) {
          setPrompts(rows)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { prompts, data: prompts, loading }
}

export default usePrompts
