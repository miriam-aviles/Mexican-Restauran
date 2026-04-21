import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function GET() {
  try {
    const supabase = createServerSupabaseClient()

    // Create profiles table if it doesn't exist
    await supabase.rpc("exec", {
      query: `
        CREATE TABLE IF NOT EXISTS public.profiles (
          id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
          email TEXT,
          role TEXT DEFAULT 'user',
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `,
    })

    // Create index on email
    await supabase.rpc("exec", {
      query: `
        CREATE INDEX IF NOT EXISTS profiles_email_idx ON public.profiles (email);
      `,
    })

    // Try to get your user
    const email = "raul.a.gamero@gmail.com"
    const { data: user, error: userError } = await supabase.auth.admin.listUsers()

    if (userError) {
      return NextResponse.json({
        success: true,
        message: "Profiles table created/verified successfully",
        error: "Could not list users",
        details: userError,
      })
    }

    // Find your user
    const yourUser = user.users.find((u) => u.email === email)

    if (!yourUser) {
      return NextResponse.json({
        success: true,
        message: "Profiles table created/verified successfully",
        warning: "Your user not found in auth.users",
      })
    }

    // Check if profile exists
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", yourUser.id)
      .maybeSingle()

    // If profile doesn't exist, create it
    if (!profile && !profileError) {
      const { error: insertError } = await supabase.from("profiles").insert({
        id: yourUser.id,
        email: yourUser.email,
        role: "admin",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })

      if (insertError) {
        return NextResponse.json({
          success: true,
          message: "Profiles table created/verified successfully",
          warning: "Could not create your profile",
          details: insertError,
        })
      }

      return NextResponse.json({
        success: true,
        message: "Profiles table created/verified successfully and your profile was created",
        user: { id: yourUser.id, email: yourUser.email },
      })
    }

    // If profile exists, ensure it's admin
    if (profile && profile.role !== "admin") {
      const { error: updateError } = await supabase
        .from("profiles")
        .update({
          role: "admin",
          updated_at: new Date().toISOString(),
        })
        .eq("id", yourUser.id)

      if (updateError) {
        return NextResponse.json({
          success: true,
          message: "Profiles table created/verified successfully",
          warning: "Could not update your profile to admin",
          details: updateError,
        })
      }

      return NextResponse.json({
        success: true,
        message: "Profiles table created/verified successfully and your profile was updated to admin",
        user: { id: yourUser.id, email: yourUser.email },
      })
    }

    return NextResponse.json({
      success: true,
      message: "Profiles table created/verified successfully and your profile is already admin",
      user: profile,
    })
  } catch (error: any) {
    console.error("Error fixing profiles table:", error)
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fix profiles table",
      },
      { status: 500 },
    )
  }
}
