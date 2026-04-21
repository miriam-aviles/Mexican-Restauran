import { createServerSupabaseClient } from "./supabase"

export async function isAdminRequest(request: Request): Promise<boolean> {
  try {
    const supabase = createServerSupabaseClient()

    // Get the session from the request
    const {
      data: { session },
    } = await supabase.auth.getSession()

    // Any authenticated user is considered an admin
    return !!session?.user
  } catch (error) {
    console.error("Error checking admin status:", error)
    return false
  }
}

export async function getSessionUser() {
  try {
    const supabase = createServerSupabaseClient()

    const {
      data: { session },
    } = await supabase.auth.getSession()

    return session?.user || null
  } catch (error) {
    console.error("Error getting session user:", error)
    return null
  }
}

// Function to create a one-time token for secure operations
export function generateSecureToken(length = 16): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}

// Validate request origin to prevent CSRF attacks
export function isValidOrigin(request: Request): boolean {
  const origin = request.headers.get("origin")
  const host = request.headers.get("host")

  if (!origin || !host) {
    return false
  }

  // Check if the origin matches our host
  const allowedOrigins = [`https://${host}`, `http://${host}`, "http://localhost:3000", "http://127.0.0.1:3000"]

  return allowedOrigins.includes(origin)
}
