import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function GET() {
  try {
    const supabase = createServerSupabaseClient()

    const { data, error } = await supabase
      .from("menu_item_availability")
      .select("menu_item_id, is_available")

    if (error) {
      console.error("Error fetching menu availability:", error)
      return NextResponse.json({ unavailableItems: [] })
    }

    const unavailableItems = (data || [])
      .filter((item) => !item.is_available)
      .map((item) => item.menu_item_id)

    return NextResponse.json({ unavailableItems })
  } catch (error) {
    console.error("Error in menu availability API:", error)
    return NextResponse.json({ unavailableItems: [] })
  }
}
