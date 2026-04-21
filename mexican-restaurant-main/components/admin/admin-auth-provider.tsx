"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import type { User, Session } from "@supabase/supabase-js"
import { createClientSupabaseClient } from "@/lib/supabase"

type AdminAuthContextType = {
  user: User | null
  session: Session | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signOut: () => Promise<void>
  isAdmin: boolean
}

// Create a singleton instance of the Supabase client
const supabaseClient = createClientSupabaseClient()

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined)

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window === "undefined") return

    // Use the singleton client to prevent multiple instances
    const { data: authListener } = supabaseClient.auth.onAuthStateChange(async (event, session) => {
      console.log("Auth state changed:", event, session?.user?.email)
      setUser(session?.user ?? null)
      setSession(session)

      // Always set isAdmin to true if user is logged in
      setIsAdmin(!!session?.user)
      setIsLoading(false)
    })

    // Initial session check
    supabaseClient.auth.getSession().then(async ({ data: { session } }) => {
      console.log("Initial session check:", session?.user?.email)
      setUser(session?.user ?? null)
      setSession(session)

      // Always set isAdmin to true if user is logged in
      setIsAdmin(!!session?.user)
      setIsLoading(false)
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  const signIn = async (email: string, password: string) => {
    try {
      console.log("Attempting to sign in with:", email)
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        console.error("Sign in error:", error)
        return { error }
      }

      if (data.user) {
        console.log("Sign in successful for:", data.user.email)

        // Update the user and session state immediately
        setUser(data.user)
        setSession(data.session)

        // Always set isAdmin to true for any logged in user
        setIsAdmin(true)

        return { error: null }
      }

      return { error: { message: "Unknown error during sign in" } }
    } catch (err: any) {
      console.error("Error during sign in:", err)
      return { error: err }
    }
  }

  const signOut = async () => {
    try {
      await supabaseClient.auth.signOut()
      setIsAdmin(false)
      setUser(null)
      setSession(null)

      // Redirect to home page
      router.push("/")
    } catch (error) {
      console.error("Error during sign out:", error)
      router.push("/")
    }
  }

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        session,
        isLoading,
        signIn,
        signOut,
        isAdmin,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext)
  if (context === undefined) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider")
  }
  return context
}
