import React, { useState, useEffect, createContext, useContext } from 'react'
import { supabase, isSupabaseReady } from './supabase'

const AuthContext = createContext(null)
const DEMO_KEY = 'staticflow_demo_user'

export function deriveRole(email) {
  if (!email) return 'user'
  const e = String(email).toLowerCase()
  if (e.includes('admin')) return 'admin'
  if (e.includes('dev')) return 'developer'
  return 'user'
}

function normalizeUser(u) {
  return {
    id: u.id,
    email: u.email,
    role: (u.user_metadata && u.user_metadata.role) || deriveRole(u.email),
    created_at: u.created_at
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    if (isSupabaseReady()) {
      supabase.auth.getSession().then(({ data }) => {
        if (!mounted) return
        const u = data && data.session ? data.session.user : null
        setUser(u ? normalizeUser(u) : null)
        setLoading(false)
      }).catch(() => { if (mounted) setLoading(false) })
      const sub = supabase.auth.onAuthStateChange((_event, session) => {
        if (!mounted) return
        const u = session && session.user ? session.user : null
        setUser(u ? normalizeUser(u) : null)
      })
      return () => {
        mounted = false
        if (sub && sub.data && sub.data.subscription) sub.data.subscription.unsubscribe()
      }
    }
    try {
      const raw = localStorage.getItem(DEMO_KEY)
      if (raw) setUser(JSON.parse(raw))
    } catch (e) {}
    setLoading(false)
    return () => { mounted = false }
  }, [])

  const signIn = (email, password) => {
    if (isSupabaseReady()) {
      return supabase.auth.signInWithPassword({ email, password })
        .then(({ data, error }) => {
          if (!error && data && data.user) setUser(normalizeUser(data.user))
          return { data, error }
        })
        .catch((error) => ({ data: null, error }))
    }
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!email || !email.includes('@')) {
          resolve({ data: null, error: new Error('Enter a valid operator email.') })
          return
        }
        const demoUser = { id: 'demo-' + Date.now(), email, role: deriveRole(email), created_at: new Date().toISOString() }
        try { localStorage.setItem(DEMO_KEY, JSON.stringify(demoUser)) } catch (e) {}
        setUser(demoUser)
        resolve({ data: { user: demoUser }, error: null })
      }, 350)
    })
  }

  const signUp = (email, password) => {
    if (isSupabaseReady()) {
      return supabase.auth.signUp({ email, password, options: { data: { role: deriveRole(email) } } })
        .then(({ data, error }) => {
          if (!error && data && data.user) setUser(normalizeUser(data.user))
          return { data, error }
        })
        .catch((error) => ({ data: null, error }))
    }
    return signIn(email, password)
  }

  const signOut = () => {
    if (isSupabaseReady()) {
      return supabase.auth.signOut().then(() => setUser(null)).catch(() => setUser(null))
    }
    try { localStorage.removeItem(DEMO_KEY) } catch (e) {}
    setUser(null)
    return Promise.resolve()
  }

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    isAdmin: Boolean(user && (user.role === 'admin' || user.role === 'developer')),
    signIn,
    signUp,
    signOut
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    return { user: null, loading: false, isAuthenticated: false, isAdmin: false,
      signIn: () => Promise.resolve({ data: null, error: null }),
      signUp: () => Promise.resolve({ data: null, error: null }),
      signOut: () => Promise.resolve() }
  }
  return ctx
}

export default useAuth
