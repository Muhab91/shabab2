import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { User } from '@supabase/supabase-js'
import { supabase, Profile, getCurrentUser, getUserProfile } from '../lib/supabase'

type AuthContextType = {
  user: User | null
  profile: Profile | null
  loading: boolean
  isDemoMode: boolean
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signUp: (email: string, password: string, metadata: any) => Promise<{ error: any }>
  signOut: () => Promise<{ error: any }>
  refreshProfile: () => Promise<void>
  enterDemoMode: () => void
  exitDemoMode: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

type AuthProviderProps = {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [isDemoMode, setIsDemoMode] = useState(false)

  // Load user on mount (one-time check)
  useEffect(() => {
    async function loadUser() {
      setLoading(true)
      try {
        // Zuerst prüfen, ob Demo-Modus aus localStorage geladen werden soll
        const savedDemoMode = localStorage.getItem('volleymed_demo_mode')
        if (savedDemoMode === 'true') {
          setIsDemoMode(true)
          setProfile(createDemoProfile())
          const mockUser = {
            id: 'demo-user-id',
            email: 'demo@volleymed-system.de',
            aud: 'authenticated',
            role: 'authenticated',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            app_metadata: {},
            user_metadata: {
              full_name: 'Demo User'
            }
          } as User
          setUser(mockUser)
          setLoading(false)
          return
        }
        
        const currentUser = await getCurrentUser()
        setUser(currentUser)
        
        if (currentUser) {
          const userProfile = await getUserProfile(currentUser.id)
          setProfile(userProfile)
        }
      } catch (error) {
        console.log('Auth loading failed, continuing without auth')
      } finally {
        setLoading(false)
      }
    }
    loadUser()

    // Set up auth listener only if not in demo mode
    let subscription: any
    if (!isDemoMode) {
      try {
        const { data } = supabase.auth.onAuthStateChange(
          async (_event, session) => {
            setUser(session?.user || null)
            if (!session?.user) {
              setProfile(null)
            }
          }
        )
        subscription = data.subscription
      } catch (error) {
        console.log('Auth listener setup failed, continuing without realtime auth')
      }
    }

    return () => {
      if (subscription) {
        subscription.unsubscribe()
      }
    }
  }, [isDemoMode])

  // Load profile when user changes
  useEffect(() => {
    async function loadProfile() {
      if (user && !profile) {
        const userProfile = await getUserProfile(user.id)
        setProfile(userProfile)
      }
    }
    loadProfile()
  }, [user, profile])

  const signIn = async (email: string, password: string) => {
    try {
      return await supabase.auth.signInWithPassword({ email, password })
    } catch (error) {
      console.log('SignIn service unavailable:', error)
      return { error: new Error('Authentication service is currently unavailable') }
    }
  }

  const signUp = async (email: string, password: string, metadata: any) => {
    try {
      return await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.protocol}//${window.location.host}/auth/callback`,
          data: metadata
        }
      })
    } catch (error) {
      console.log('SignUp service unavailable:', error)
      return { error: new Error('Registration service is currently unavailable') }
    }
  }

  const signOut = async () => {
    setProfile(null)
    try {
      return await supabase.auth.signOut()
    } catch (error) {
      console.log('SignOut service unavailable, clearing local session')
      return { error: null } // Lokale Session ist bereits gelöscht
    }
  }

  const refreshProfile = async () => {
    if (user) {
      const userProfile = await getUserProfile(user.id)
      setProfile(userProfile)
    }
  }

  const createDemoProfile = (): Profile => ({
    id: 'demo-user-id',
    user_id: 'demo-user-id',
    email: 'demo@volleymed-system.de',
    full_name: 'Demo User',
    role: 'admin',
    phone: '+49 123 456789',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    is_active: true
  })

  const enterDemoMode = () => {
    setIsDemoMode(true)
    setProfile(createDemoProfile())
    // Create a mock user object for demo mode
    const mockUser = {
      id: 'demo-user-id',
      email: 'demo@volleymed-system.de',
      aud: 'authenticated',
      role: 'authenticated',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      app_metadata: {},
      user_metadata: {
        full_name: 'Demo User'
      }
    } as User
    setUser(mockUser)
    setLoading(false)
    // Speichere Demo-Modus in localStorage für Persistierung
    localStorage.setItem('volleymed_demo_mode', 'true')
  }

  const exitDemoMode = async () => {
    setIsDemoMode(false)
    setUser(null)
    setProfile(null)
    // Entferne Demo-Modus aus localStorage
    localStorage.removeItem('volleymed_demo_mode')
    try {
      await signOut()
    } catch (error) {
      console.log('SignOut error during demo exit, continuing')
    }
  }

  const value = {
    user,
    profile,
    loading,
    isDemoMode,
    signIn,
    signUp,
    signOut,
    refreshProfile,
    enterDemoMode,
    exitDemoMode
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
