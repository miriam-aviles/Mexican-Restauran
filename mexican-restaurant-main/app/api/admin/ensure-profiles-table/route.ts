import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

// Make this endpoint public by removing any authentication checks
export async function POST() {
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

    return NextResponse.json({
      success: true,
      message: "Profiles table created/verified successfully",
    })
  } catch (error: any) {
    console.error("Error ensuring profiles table:", error)
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to ensure profiles table",
      },
      { status: 500 },
    )
  }
}

// Also allow GET requests for easier access
export async function GET() {
  return POST()
}
