"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, Info } from "lucide-react"
import { supabase } from "@/lib/supabase"

export default function AdminLogin() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<"checking" | "connected" | "error">("checking")

  // Check Supabase connection and user session
  useEffect(() => {
    const checkConnection = async () => {
      try {
        // Simple health check to verify Supabase connection
        const { data, error } = await supabase.from("profiles").select("count", { count: "exact" }).limit(1)

        if (error) {
          console.error("Supabase connection error:", error)
          setConnectionStatus("error")
          setError("Unable to connect to the database. Please check your configuration.")
          return
        }

        setConnectionStatus("connected")

        // Now check if user is already logged in
        const { data: sessionData } = await supabase.auth.getSession()
        if (sessionData.session) {
          console.log("User already has a session")
          setIsLoggedIn(true)
          // Use a direct window location change for the most reliable redirect
          window.location.href = "/admin"
        }
      } catch (err) {
        console.error("Error checking connection:", err)
        setConnectionStatus("error")
        setError("Unable to connect to the database. Please check your configuration.")
      }
    }

    checkConnection()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (connectionStatus === "error") {
      setError("Cannot sign in: Database connection error")
      return
    }

    setError("")
    setIsLoading(true)

    try {
      console.log("Attempting to sign in with:", email)

      // Use a try-catch to handle network errors
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (signInError) {
        console.error("Sign in error:", signInError)
        setError(signInError.message || "Invalid email or password")
        setIsLoading(false)
        return
      }

      if (data.user) {
        console.log("Sign in successful for:", data.user.email)
        setIsLoggedIn(true)

        // Use a direct window location change for the most reliable redirect
        console.log("Login successful, redirecting to admin")
        window.location.href = "/admin"
      } else {
        setError("Unknown error during sign in")
        setIsLoading(false)
      }
    } catch (err: any) {
      console.error("Unexpected error during sign in:", err)
      setError(err.message || "An unexpected error occurred during sign in")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 flex flex-col items-center">
          <div className="relative h-16 w-16 mb-2">
            <Image src="/images/logo.png" alt="El Fogon Veracruzano Logo" fill className="object-contain" />
          </div>
          <CardTitle className="text-2xl font-bold text-center">Admin Login</CardTitle>
          <CardDescription className="text-center">
            Enter your credentials to access the admin dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          {connectionStatus === "checking" && (
            <Alert className="mb-4 bg-blue-50 text-blue-800 border-blue-200">
              <Info className="h-4 w-4" />
              <AlertDescription>Checking database connection...</AlertDescription>
            </Alert>
          )}

          {connectionStatus === "error" && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>Database connection error. Please check your configuration.</AlertDescription>
            </Alert>
          )}

          {error && error !== "Database connection error" && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {isLoggedIn && (
            <Alert className="mb-4 bg-green-50 text-green-800 border-green-200">
              <AlertDescription>Login successful! Redirecting to dashboard...</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading || isLoggedIn || connectionStatus === "error"}
                autoComplete="username"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading || isLoggedIn || connectionStatus === "error"}
                autoComplete="current-password"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-fogon-orange hover:bg-fogon-orangeDark text-white"
              disabled={isLoading || isLoggedIn || connectionStatus === "error"}
            >
              {isLoading ? (
                <div className="flex items-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Signing in...
                </div>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="mt-4">
            <Button variant="outline" className="w-full" onClick={() => (window.location.href = "/")}>
              Go Back To Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
