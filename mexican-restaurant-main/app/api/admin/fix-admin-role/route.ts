import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function GET(request: Request) {
  try {
    const supabase = createServerSupabaseClient()

    // Get the email from the query parameter or use a default
    const { searchParams } = new URL(request.url)
    const email = searchParams.get("email") || "elfogonveracruzano@gmail.com"

    // First, get the user by email
    const { data: userData, error: userError } = await supabase
      .from("profiles")
      .select("id, email, role")
      .eq("email", email)
      .maybeSingle()

    if (userError) {
      return NextResponse.json(
        {
          success: false,
          message: "Error fetching user",
          error: userError.message,
        },
        { status: 500 },
      )
    }

    // If user exists but is not admin, update role
    if (userData && userData.role !== "admin") {
      const { error: updateError } = await supabase
        .from("profiles")
        .update({
          role: "admin",
          updated_at: new Date().toISOString(),
        })
        .eq("id", userData.id)

      if (updateError) {
        return NextResponse.json(
          {
            success: false,
            message: "Failed to update role",
            error: updateError.message,
          },
          { status: 500 },
        )
      }

      return NextResponse.json({
        success: true,
        message: "User role updated to admin",
        user: {
          ...userData,
          role: "admin",
        },
      })
    }

    // If user is already admin
    if (userData && userData.role === "admin") {
      return NextResponse.json({
        success: true,
        message: "User is already an admin",
        user: userData,
      })
    }

    // If user doesn't exist in profiles
    return NextResponse.json(
      {
        success: false,
        message: "User not found in profiles table",
        suggestion: "Please run the SQL script again or check the user email",
      },
      { status: 404 },
    )
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: "Server error",
        error: error.message,
      },
      { status: 500 },
    )
  }
}
