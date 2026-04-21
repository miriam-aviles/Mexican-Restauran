import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function GET(request: Request) {
  try {
    const supabase = createServerSupabaseClient()

    // Get the most recent order
    const { data: order, error } = await supabase
      .from("orders")
      .select(`
        *,
        order_items:order_items(
          *,
          menu_item:menu_items(*)
        )
      `)
      .order("created_at", { ascending: false })
      .limit(1)
      .single()

    if (error) {
      console.error("Error fetching recent order:", error)
      return NextResponse.json({ error: "Failed to fetch recent order" }, { status: 500 })
    }

    if (!order) {
      return NextResponse.json({ error: "No recent orders found" }, { status: 404 })
    }

    return NextResponse.json(order)
  } catch (error) {
    console.error("Error fetching recent order:", error)
    return NextResponse.json({ error: "An error occurred processing your request" }, { status: 500 })
  }
}
