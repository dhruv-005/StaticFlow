import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { roadmapFeatures as defaultRoadmapFeatures } from '../lib/defaultContent'

export function useRoadmap() {
  const [data, setData] = useState(defaultRoadmapFeatures)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('features')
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

  return { roadmapFeatures: data, isLoading: loading }
}