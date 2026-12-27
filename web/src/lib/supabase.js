import { createClient } from '@supabase/supabase-js'

const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim()
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim()

function isValidHttpUrl(str) {
  if (!str || typeof str !== 'string') return false
  if (str.includes('[SENSITIVE]') || str.includes('placeholder') || str.includes('your-supabase')) return false
  try {
    const parsed = new URL(str)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch (_) {
    return false
  }
}

export const isSupabaseReady = () => {
  return (
    isValidHttpUrl(rawUrl) &&
    Boolean(rawKey) &&
    rawKey.length > 20 &&
    !rawKey.includes('[SENSITIVE]')
  )
}

// Complete mock client that guarantees zero runtime crashes in offline/demo mode
const createMockQuery = () => ({
  select: () => Promise.resolve({ data: [], error: null }),
  insert: () => Promise.resolve({ data: null, error: null }),
  update: () => Promise.resolve({ data: null, error: null }),
  delete: () => Promise.resolve({ data: null, error: null }),
  order: () => Promise.resolve({ data: [], error: null }),
  eq: () => Promise.resolve({ data: [], error: null }),
  single: () => Promise.resolve({ data: null, error: null })
})

const mockClient = {
  from: createMockQuery,
  rpc: () => Promise.resolve({ data: null, error: null }),
  auth: {
    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
    signInWithPassword: () => Promise.resolve({ data: {}, error: new Error('StaticFlow offline mode: sign in simulated.') }),
    signOut: () => Promise.resolve({ error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } })
  }
}

let clientInstance = mockClient

if (isSupabaseReady()) {
  try {
    clientInstance = createClient(rawUrl, rawKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    })
  } catch (err) {
    console.warn('[StaticFlow] Supabase initialization failed, falling back to offline mode:', err)
    clientInstance = mockClient
  }
} else {
  // Gracefully stay on mockClient without throwing any URL validation error
  clientInstance = mockClient
}

export const supabase = clientInstance
export default supabase
