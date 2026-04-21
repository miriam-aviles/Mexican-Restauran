import { NextResponse } from "next/server"
import { seedAdminUser } from "@/lib/seed-admin"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function GET(request: Request) {
  try {
    // Create a new admin user
    const result = await seedAdminUser()

    return NextResponse.json({
      success: true,
      message: "Admin user created or verified",
      details: result,
    })
  } catch (error: any) {
    console.error("Error creating admin user:", error)
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to create admin user",
      },
      { status: 500 },
    )
  }
}

// This endpoint will also check if the profiles table exists
export async function POST(request: Request) {
  try {
    const supabase = createServerSupabaseClient()

    // Check if profiles table exists
    const { data, error } = await supabase.from("profiles").select("id, email, role").limit(10)

    if (error) {
      // If table doesn't exist, create it
      if (error.code === "42P01") {
        // Create the profiles table
        await supabase.rpc("exec", {
          query: `
            CREATE TABLE IF NOT EXISTS public.profiles (
              id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
              email TEXT UNIQUE,
              role TEXT DEFAULT 'user',
              created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
              updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
            );
          `,
        })

        // Create admin user after creating table
        const adminResult = await seedAdminUser()

        return NextResponse.json({
          success: true,
          message: "Profiles table created and admin user added",
          details: adminResult,
        })
      }

      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    // If table exists but no admin user, create one
    const adminUser = data.find((user) => user.role === "admin")

    if (!adminUser) {
      const adminResult = await seedAdminUser()

      return NextResponse.json({
        success: true,
        message: "Admin user created",
        details: adminResult,
      })
    }

    return NextResponse.json({
      success: true,
      message: "Profiles table exists and admin user found",
      adminUsers: data.filter((user) => user.role === "admin").map((user) => user.email),
    })
  } catch (error: any) {
    console.error("Error checking profiles table:", error)
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to check profiles table",
      },
      { status: 500 },
    )
  }
}
