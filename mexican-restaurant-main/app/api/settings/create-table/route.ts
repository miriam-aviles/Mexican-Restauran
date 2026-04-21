import { createServerSupabaseClient } from "@/lib/supabase"
import { NextResponse } from "next/server"

export async function POST() {
  try {
    const supabase = createServerSupabaseClient()

    // Check if the table already exists using a direct SQL query
    const { data: tableExists, error: checkError } = await supabase.rpc("exec", {
      query: `
        SELECT EXISTS (
          SELECT FROM information_schema.tables 
          WHERE table_schema = 'public' 
          AND table_name = 'restaurant_settings'
        );
      `,
    })

    if (checkError) {
      console.error("Error checking if table exists:", checkError)
      return NextResponse.json({ error: "Failed to check if settings table exists" }, { status: 500 })
    }

    // If table already exists, return success
    if (tableExists && tableExists[0] && tableExists[0].exists) {
      return NextResponse.json({ success: true, message: "Table already exists" })
    }

    // Create the table using the exec function
    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS public.restaurant_settings (
        id SERIAL PRIMARY KEY,
        name TEXT,
        phone TEXT,
        email TEXT,
        website TEXT,
        address TEXT,
        city TEXT,
        state TEXT,
        zip TEXT,
        notification_new_order BOOLEAN DEFAULT TRUE,
        notification_order_status BOOLEAN DEFAULT TRUE,
        notification_email BOOLEAN DEFAULT TRUE,
        notification_sms BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `

    const { error: execError } = await supabase.rpc("exec", { query: createTableSQL })

    if (execError) {
      console.error("Error creating table:", execError)
      return NextResponse.json({ error: execError.message }, { status: 500 })
    }

    // Check if we need to insert default data
    const { data: existingSettings, error: countError } = await supabase
      .from("restaurant_settings")
      .select("id")
      .eq("id", 1)
      .maybeSingle()

    if (countError) {
      console.error("Error checking for existing settings:", countError)
    }

    // Only insert default record if it doesn't exist
    if (!existingSettings) {
      // Insert default record
      const defaultSettings = {
        id: 1,
        name: "El Fogon Veracruzano",
        phone: "(123) 456-7890",
        email: "info@elfogonveracruzano.com",
        website: "www.elfogonveracruzano.com",
        address: "123 Main Street",
        city: "Anytown",
        state: "CA",
        zip: "12345",
        notification_new_order: true,
        notification_order_status: true,
        notification_email: true,
        notification_sms: false,
      }

      const { error: insertError } = await supabase.from("restaurant_settings").insert(defaultSettings)

      if (insertError) {
        console.error("Error inserting default settings:", insertError)
        return NextResponse.json({ error: insertError.message }, { status: 500 })
      }
    }

    return NextResponse.json({ success: true, message: "Table created and default settings inserted" })
  } catch (error) {
    console.error("Error in create table API route:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "An unexpected error occurred" },
      { status: 500 },
    )
  }
}
