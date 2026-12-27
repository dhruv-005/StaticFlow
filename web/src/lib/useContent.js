import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'
import { hero as defaultHero, stats as defaultStats, steps as defaultSteps } from './defaultContent'

export function useContent() {
  const [hero, setHero] = useState(defaultHero)
  const [stats, setStats] = useState(defaultStats)
  const [steps, setSteps] = useState(defaultSteps)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('site_content')
      .select('*')
      .then(({ data: rows, error }) => {
        if (!error && rows && rows.length > 0) {
          const map = {}
          rows.forEach(r => { map[r.section_key] = r.content })
          if (map.hero) setHero(map.hero)
          if (map.stats) setStats(map.stats)
          if (map.steps) setSteps(map.steps)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { hero, stats, steps, loading }
}

export function useHero() {
  const { hero, loading } = useContent()
  return { hero, data: hero, loading }
}

export function useStats() {
  const { stats, loading } = useContent()
  return { stats, data: stats, loading }
}

export function useSteps() {
  const { steps, loading } = useContent()
  return { steps, data: steps, loading }
}

export default useContent
