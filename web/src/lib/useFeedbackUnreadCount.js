import { useState, useEffect } from 'react'
import { supabase, isSupabaseReady } from './supabase'

export function useFeedbackUnreadCount() {
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseReady()) {
      setLoading(false)
      return
    }

    supabase
      .from('feedback')
      .select('*', { count: 'exact', head: true })
      .eq('read', false)
      .then(({ count, error }) => {
        if (!error) {
          setCount(count || 0)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return { unreadCount: count, isLoading: loading }
}