import { type NextRequest, NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const orderId = params.id

    if (!orderId) {
      return NextResponse.json({ error: "Order ID is required" }, { status: 400 })
    }

    const supabase = createServerSupabaseClient()

    // Fetch order details using the view we created
    const { data: order, error } = await supabase.from("order_details").select("*").eq("order_id", orderId).single()

    if (error) {
      console.error("Error fetching order:", error)
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    return NextResponse.json(order)
  } catch (error: any) {
    console.error("Error fetching order details:", error)
    return NextResponse.json({ error: "Error fetching order details" }, { status: 500 })
  }
}
