import { createClient } from '@supabase/supabase-js'

const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim()
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim()

export const isSupabaseReady = () => {
  return Boolean(
    rawUrl &&
    rawKey &&
    (rawUrl.startsWith('https://') || rawUrl.startsWith('http://')) &&
    !rawUrl.includes('placeholder') &&
    !rawUrl.includes('[SENSITIVE]') &&
    !rawUrl.includes('your-supabase') &&
    rawKey.length > 20 &&
    !rawKey.includes('[SENSITIVE]')
  )
}

// Guaranteed valid fallback URL and valid JWT string format
const FALLBACK_URL = 'https://placeholder-00000000.supabase.co'
const FALLBACK_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM0MTI4MDB9.placeholder'

const activeUrl = isSupabaseReady() ? rawUrl : FALLBACK_URL
const activeKey = isSupabaseReady() ? rawKey : FALLBACK_KEY

let clientInstance
try {
  clientInstance = createClient(activeUrl, activeKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  })
} catch (e) {
  // Mock client proxy for offline resilience
  clientInstance = {
    from: () => ({
      select: () => Promise.resolve({ data: [], error: null }),
      insert: () => Promise.resolve({ data: null, error: null }),
      update: () => Promise.resolve({ data: null, error: null }),
      delete: () => Promise.resolve({ data: null, error: null }),
      order: () => Promise.resolve({ data: [], error: null })
    }),
    rpc: () => Promise.resolve({ data: null, error: null }),
    auth: {
      getSession: () => Promise.resolve({ data: { session: null }, error: null }),
      signInWithPassword: () => Promise.resolve({ data: {}, error: new Error('Offline mode') }),
      signOut: () => Promise.resolve({ error: null })
    }
  }
}

export const supabase = clientInstance
export default supabase
