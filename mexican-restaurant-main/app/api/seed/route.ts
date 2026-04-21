import { NextResponse } from "next/server"
import { seedMenuItems } from "@/lib/seed-menu"
import { seedAdminUser } from "@/lib/seed-admin"

export async function GET() {
  try {
    // Seed menu items
    const menuResult = await seedMenuItems()

    // Seed admin user
    const adminResult = await seedAdminUser()

    return NextResponse.json({
      success: true,
      menu: menuResult,
      admin: adminResult,
    })
  } catch (error) {
    console.error("Error seeding database:", error)
    return NextResponse.json({ success: false, error: "Failed to seed database" }, { status: 500 })
  }
}
