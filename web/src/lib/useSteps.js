import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { steps as defaultSteps } from '../lib/defaultContent'

export function useSteps() {
  const [data, setData] = useState(defaultSteps)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('site_content')
      .select('value')
      .eq('key', 'steps')
      .single()
      .then(({ data, error }) => {
        if (!error && data && data.value) {
          setData(data.value)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { steps: data, isLoading: loading }
}