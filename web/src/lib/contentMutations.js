import { supabase } from './supabase'

export function upsertContent(key, value) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('site_content')
    .upsert({ key, value, updated_at: new Date().toISOString() })
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function upsertFeature(f) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('features')
    .upsert({ ...f, updated_at: new Date().toISOString() })
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function deleteFeature(id) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('features')
    .delete()
    .eq('id', id)
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function upsertPricing(p) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('pricing')
    .upsert({ ...p, updated_at: new Date().toISOString() })
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function deletePricing(id) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('pricing')
    .delete()
    .eq('id', id)
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function upsertPrompt(p) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('prompts')
    .upsert({ ...p, updated_at: new Date().toISOString() })
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function deletePrompt(id) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('prompts')
    .delete()
    .eq('id', id)
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function upsertDoc(d) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('docs')
    .upsert({ ...d, updated_at: new Date().toISOString() })
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function deleteDoc(id) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('docs')
    .delete()
    .eq('id', id)
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function upsertChangelog(c) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('changelog')
    .upsert({ ...c, updated_at: new Date().toISOString() })
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function deleteChangelog(id) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('changelog')
    .delete()
    .eq('id', id)
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function markFeedbackRead(id, read) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('feedback')
    .update({ read })
    .eq('id', id)
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function deleteFeedback(id) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('feedback')
    .delete()
    .eq('id', id)
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}

export function deleteNewsletter(id) {
  if (!supabase) return { error: new Error('Supabase not configured') }
  supabase.from('newsletter')
    .delete()
    .eq('id', id)
    .then(() => {})
    .catch(() => { return { error: new Error('Supabase operation failed') } })
  return { error: null }
}
