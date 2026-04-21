/**
 * Get the base URL for the application
 * Uses NEXT_PUBLIC_BASE_URL if available, falls back to VERCEL_URL,
 * and finally defaults to localhost for development
 */
export function getBaseUrl() {
  // First check for the explicitly set base URL
  if (process.env.NEXT_PUBLIC_BASE_URL) {
    return process.env.NEXT_PUBLIC_BASE_URL
  }

  // Then check for Vercel-specific environment variables
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`
  }

  // Default to localhost for development
  return "http://localhost:3000"
}

/**
 * Get the absolute URL for a path
 */
export function getAbsoluteUrl(path: string) {
  const baseUrl = getBaseUrl()
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  return `${baseUrl}${normalizedPath}`
}
