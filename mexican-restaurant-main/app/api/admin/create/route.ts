import { NextResponse } from "next/server"
import { seedAdminUser } from "@/lib/seed-admin"

export async function GET() {
  try {
    const result = await seedAdminUser()

    return NextResponse.json({
      success: true,
      result,
    })
  } catch (error) {
    console.error("Error creating admin user:", error)
    return NextResponse.json({ success: false, error: "Failed to create admin user" }, { status: 500 })
  }
}
