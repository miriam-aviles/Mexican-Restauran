import { NextResponse } from "next/server"
import { addAdminRoleToUser, ensureProfilesTable } from "@/lib/ensure-profiles-table"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  try {
    // Get email from query params
    const url = new URL(request.url)
    const email = url.searchParams.get("email")

    // Ensure profiles table exists
    await ensureProfilesTable()

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Email parameter is required",
        },
        { status: 400 },
      )
    }

    // Add admin role to user
    const result = await addAdminRoleToUser(email)

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to add admin role",
          error: result.error,
        },
        { status: 500 },
      )
    }

    return NextResponse.json({
      success: true,
      message: `Admin role added to ${email}`,
    })
  } catch (error) {
    console.error("Error fixing admin permissions:", error)
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred",
        error,
      },
      { status: 500 },
    )
  }
}
