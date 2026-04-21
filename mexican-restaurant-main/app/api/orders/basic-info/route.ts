import { type NextRequest, NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const sessionId = searchParams.get("session_id")

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID is required" }, { status: 400 })
    }

    const supabase = createServerSupabaseClient()

    // Get basic order info from the database
    const { data, error } = await supabase
      .from("orders")
      .select("id, status, total_amount, created_at")
      .eq("stripe_session_id", sessionId)
      .single()

    if (error) {
      console.error("Error fetching order:", error)
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    // Return simplified order info
    return NextResponse.json({
      id: data.id,
      status: data.status || "processing",
      total: data.total_amount,
      created_at: data.created_at,
    })
  } catch (error) {
    console.error("Error in basic-info endpoint:", error)
    return NextResponse.json({ error: "An error occurred" }, { status: 500 })
  }
}
