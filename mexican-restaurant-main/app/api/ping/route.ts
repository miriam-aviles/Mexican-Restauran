import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function GET(req) {
  const secret = req.nextUrl.searchParams.get("secret");

  if (secret !== process.env.KEEPALIVE_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status:401 });
  }
  
  try {
    const cookieStore = await cookies()

    // Create Supabase client with anon key (safe, public access)
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
            } catch {
              // Ignore - can happen in Server Components
            }
          },
        },
      },
    )

    // Perform a minimal, safe read query
    // Just count restaurant settings (non-sensitive, single row table)
    const { count, error } = await supabase.from("restaurant_settings").select("*", { count: "exact", head: true })

    if (error) {
      console.error("[v0] Database ping error:", error)
    }

    return NextResponse.json(
      {
        status: "ok",
        message: "Server and database are alive",
        timestamp: new Date().toISOString(),
        db_check: error ? "failed" : "success",
        db_count: count ?? 0,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Ping endpoint error:", error)
    return NextResponse.json(
      {
        status: "error",
        message: "Server alive but database check failed",
        timestamp: new Date().toISOString(),
      },
      { status: 200 }, // Still return 200 so cron job doesn't fail
    )
  }
}
