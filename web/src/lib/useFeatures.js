import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { liveFeatures as defaultLive, roadmap as defaultRoadmap } from './defaultContent'

export function useFeatures() {
  const [live, setLive] = useState(defaultLive || [])
  const [roadmap, setRoadmap] = useState(defaultRoadmap || [])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('features')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data: rows, error }) => {
        if (!error && rows && rows.length > 0) {
          const liveList = rows.filter(r => r.status === 'live' || r.is_live)
          const roadmapList = rows.filter(r => r.status !== 'live' && !r.is_live)
          if (liveList.length > 0) setLive(liveList)
          if (roadmapList.length > 0) setRoadmap(roadmapList)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { live, roadmap, features: live, liveFeatures: live, loading }
}

export function useLiveFeatures() {
  const { live, loading } = useFeatures()
  return { live, liveFeatures: live, features: live, data: live, loading }
}

export function useRoadmap() {
  const { roadmap, loading } = useFeatures()
  return { roadmap, data: roadmap, loading }
}

export default useFeatures
