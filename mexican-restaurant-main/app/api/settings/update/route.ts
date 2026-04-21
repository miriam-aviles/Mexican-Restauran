import { createServerSupabaseClient } from "@/lib/supabase"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const supabase = createServerSupabaseClient()
    const body = await request.json()

    const { type, data } = body

    if (!type || !data) {
      return NextResponse.json({ error: "Missing type or data" }, { status: 400 })
    }

    // Update the settings
    const { error } = await supabase
      .from("restaurant_settings")
      .update({
        ...data,
        updated_at: new Date().toISOString(),
      })
      .eq("id", 1)

    if (error) {
      console.error(`Error updating ${type}:`, error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, message: `${type} updated successfully` })
  } catch (error) {
    console.error("Error in update settings API route:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "An unexpected error occurred" },
      { status: 500 },
    )
  }
}
