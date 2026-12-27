import { createClient } from '@supabase/supabase-js'

const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim()
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim()

function isValidHttpUrl(str) {
  if (!str || typeof str !== 'string') return false
  if (str.includes('[SENSITIVE]') || str.includes('placeholder') || str.includes('your-supabase')) return false
  try {
    const u = new URL(str)
    return u.protocol === 'http:' || u.protocol === 'https:'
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

// Fallback dummy query interface that never throws
const createDummyQuery = () => ({
  select: () => Promise.resolve({ data: [], error: null }),
  insert: () => Promise.resolve({ data: null, error: null }),
  update: () => Promise.resolve({ data: null, error: null }),
  delete: () => Promise.resolve({ data: null, error: null }),
  order: () => Promise.resolve({ data: [], error: null }),
  eq: () => Promise.resolve({ data: [], error: null }),
  single: () => Promise.resolve({ data: null, error: null })
})

const mockClient = {
  from: createDummyQuery,
  rpc: () => Promise.resolve({ data: null, error: null }),
  auth: {
    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
    signInWithPassword: () => Promise.resolve({ data: {}, error: new Error('Running in deterministic offline mode.') }),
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
    console.warn('[StaticFlow] Supabase initialization failed, running in fallback mode:', err)
    clientInstance = mockClient
  }
} else {
  // Safe dummy initialization with valid URL format to satisfy module callers
  try {
    clientInstance = createClient('https://mock-staticflow.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.dummy', {
      auth: { persistSession: false, autoRefreshToken: false }
    })
  } catch (_) {
    clientInstance = mockClient
  }
}

export const supabase = clientInstance
export default supabase
