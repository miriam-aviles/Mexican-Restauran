import { NextResponse } from "next/server"
import { getBaseUrl } from "@/lib/url-utils"

export async function GET() {
  // Only return non-sensitive environment variables
  return NextResponse.json({
    baseUrl: getBaseUrl(),
    hasVercelUrl: !!process.env.VERCEL_URL,
    hasNextPublicBaseUrl: !!process.env.NEXT_PUBLIC_BASE_URL,
    // Add other non-sensitive environment checks as needed
  })
}
