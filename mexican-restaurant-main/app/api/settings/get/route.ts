import { createServerSupabaseClient } from "@/lib/supabase"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const supabase = createServerSupabaseClient()

    // Try to get settings
    const { data, error } = await supabase.from("restaurant_settings").select("*").eq("id", 1).single()

    if (error) {
      // If the error is that the table doesn't exist, we'll handle it gracefully
      if (error.code === "PGRST116" || error.message.includes("does not exist")) {
        return NextResponse.json(
          {
            data: null,
            error: "Settings table does not exist yet. Please create it first.",
          },
          { status: 404 },
        )
      }

      console.error("Error fetching settings:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ data })
  } catch (error) {
    console.error("Error in get settings API route:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "An unexpected error occurred" },
      { status: 500 },
    )
  }
}
