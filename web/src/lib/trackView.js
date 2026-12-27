import { supabase, isSupabaseReady } from './supabase'

export function trackView(pagePath) {
  if (!isSupabaseReady()) return
  try {
    supabase
      .from('page_views')
      .insert([{ page_path: pagePath || window.location.hash || '/', created_at: new Date().toISOString() }])
      .then(() => {})
      .catch(() => {})
  } catch (e) {
    // Silent fail
  }
}

export default trackView
