import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(request: NextRequest) {
  // Create a response with the NextResponse.next()
  const response = NextResponse.next()

  // Add security headers
  const headers = response.headers
  headers.set("X-XSS-Protection", "1; mode=block")
  headers.set("X-Content-Type-Options", "nosniff")
  headers.set("X-Frame-Options", "DENY")

  // For now, we'll disable the authentication check to ensure users can access the admin area
  // This is a temporary measure until we resolve the authentication issues
  return response
}

// Only run middleware for security headers
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
