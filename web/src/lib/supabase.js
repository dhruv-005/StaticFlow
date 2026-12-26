import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

const isPlaceholder = (v) => !v || v.includes('YOUR_')

export const supabase = (isPlaceholder(url) || isPlaceholder(key))
  ? null
  : createClient(url, key)

export const isSupabaseReady = () => supabase !== null