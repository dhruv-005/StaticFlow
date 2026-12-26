import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { prompts as defaultPrompts } from '../lib/defaultContent'

export function usePrompts() {
  const [data, setData] = useState(defaultPrompts)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('prompts')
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

  return { prompts: data, isLoading: loading }
}