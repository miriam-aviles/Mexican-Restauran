import { type NextRequest, NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const sessionId = request.nextUrl.searchParams.get("sessionId")

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID is required" }, { status: 400 })
    }

    const supabase = createServerSupabaseClient()

    // Check if an order with this session ID exists
    const { data, error } = await supabase
      .from("orders")
      .select("id, delivery_method")
      .eq("stripe_session_id", sessionId)
      .maybeSingle()

    if (error) {
      console.error("Error checking order:", error)
      return NextResponse.json({ error: "Database error" }, { status: 500 })
    }

    if (!data) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error in check-session:", error)
    return NextResponse.json({ error: "An error occurred" }, { status: 500 })
  }
}
