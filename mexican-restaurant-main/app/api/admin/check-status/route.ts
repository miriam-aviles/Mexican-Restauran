import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function GET(request: Request) {
  try {
    const supabase = createServerSupabaseClient()

    // Get the session from the request
    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (!session || !session.user) {
      return NextResponse.json({ isAdmin: false, message: "Not authenticated" }, { status: 401 })
    }

    // Any authenticated user is considered an admin
    return NextResponse.json({
      isAdmin: true,
      user: {
        id: session.user.id,
        email: session.user.email,
      },
    })
  } catch (error) {
    console.error("Error checking admin status:", error)
    return NextResponse.json({ isAdmin: false, message: "Error checking admin status" }, { status: 500 })
  }
}
