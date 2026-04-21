import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function PUT(request: Request) {
  try {
    const supabase = createServerSupabaseClient()
    const { menuItemId, isAvailable } = await request.json()

    if (!menuItemId || typeof isAvailable !== "boolean") {
      return NextResponse.json({ error: "Missing menuItemId or isAvailable" }, { status: 400 })
    }

    const { data: existing } = await supabase
      .from("menu_item_availability")
      .select("id")
      .eq("menu_item_id", menuItemId)
      .single()

    if (existing) {
      const { error } = await supabase
        .from("menu_item_availability")
        .update({ is_available: isAvailable, updated_at: new Date().toISOString() })
        .eq("menu_item_id", menuItemId)

      if (error) {
        console.error("Error updating menu item availability:", error)
        return NextResponse.json({ error: "Failed to update availability" }, { status: 500 })
      }
    } else {
      const { error } = await supabase
        .from("menu_item_availability")
        .insert({ menu_item_id: menuItemId, is_available: isAvailable })

      if (error) {
        console.error("Error inserting menu item availability:", error)
        return NextResponse.json({ error: "Failed to update availability" }, { status: 500 })
      }
    }

    return NextResponse.json({ success: true, menuItemId, isAvailable })
  } catch (error) {
    console.error("Error in toggle availability API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
