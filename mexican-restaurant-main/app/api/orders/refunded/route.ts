import { type NextRequest, NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const refundType = searchParams.get("type") || "all"
    const limit = Number.parseInt(searchParams.get("limit") || "50")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    const supabase = createServerSupabaseClient()

    let query = supabase
      .from("order_details")
      .select("*")
      .not("refunded_amount", "is", null)
      .gt("refunded_amount", 0)
      .order("created_at", { ascending: false })
      .limit(limit)
      .range(offset, offset + limit - 1)

    // Filter by refund type if specified
    if (refundType === "full") {
      // Check for full refunds where refunded_amount equals total_amount or refund_status is full_refund
      query = query.or("refund_status.eq.full_refund,refunded_amount.gte.total_amount")
    } else if (refundType === "partial") {
      // Check for partial refunds where refunded_amount is less than total_amount and refund_status is not full_refund
      query = query.lt("refunded_amount", supabase.raw("total_amount")).not("refund_status", "eq", "full_refund")
    }

    const { data, error, count } = await query

    if (error) {
      console.error("Error fetching refunded orders:", error)
      return NextResponse.json({ error: "Failed to fetch refunded orders" }, { status: 500 })
    }

    return NextResponse.json({ orders: data || [], count })
  } catch (error) {
    console.error("Error in refunded orders API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
