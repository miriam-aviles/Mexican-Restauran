import fs from "fs"
import path from "path"

// Function to check for hardcoded secrets in files
export async function checkForHardcodedSecrets() {
  const patterns = [
    /password\s*[:=]\s*['"][^'"]+['"]/i,
    /secret\s*[:=]\s*['"][^'"]+['"]/i,
    /key\s*[:=]\s*['"][^'"]+['"]/i,
    /token\s*[:=]\s*['"][^'"]+['"]/i,
    /auth\s*[:=]\s*['"][^'"]+['"]/i,
    /api[_-]?key\s*[:=]\s*['"][^'"]+['"]/i,
  ]

  const excludeDirs = ["node_modules", ".next", ".git", "public"]

  const excludeFiles = [".env.example", "security-audit.ts", "README.md"]

  const results = []

  // Function to scan a directory recursively
  async function scanDir(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true })

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name)

      // Skip excluded directories
      if (entry.isDirectory() && !excludeDirs.includes(entry.name)) {
        await scanDir(fullPath)
        continue
      }

      // Skip excluded files and non-text files
      if (
        !entry.isFile() ||
        excludeFiles.includes(entry.name) ||
        entry.name.endsWith(".png") ||
        entry.name.endsWith(".jpg") ||
        entry.name.endsWith(".ico") ||
        entry.name.endsWith(".svg")
      ) {
        continue
      }

      try {
        const content = fs.readFileSync(fullPath, "utf8")

        // Check each pattern
        for (const pattern of patterns) {
          const matches = content.match(pattern)
          if (matches) {
            results.push({
              file: fullPath,
              match: matches[0],
              pattern: pattern.toString(),
            })
          }
        }
      } catch (error) {
        console.error(`Error reading file ${fullPath}:`, error)
      }
    }
  }

  await scanDir(".")
  return results
}

// Function to check for missing security headers
export async function checkSecurityHeaders() {
  const middlewarePath = path.join(".", "middleware.ts")

  if (!fs.existsSync(middlewarePath)) {
    return { error: "Middleware file not found" }
  }

  const content = fs.readFileSync(middlewarePath, "utf8")

  const requiredHeaders = [
    { name: "X-XSS-Protection", pattern: /X-XSS-Protection/i },
    { name: "X-Content-Type-Options", pattern: /X-Content-Type-Options/i },
    { name: "X-Frame-Options", pattern: /X-Frame-Options/i },
    { name: "Content-Security-Policy", pattern: /Content-Security-Policy/i },
    { name: "Strict-Transport-Security", pattern: /Strict-Transport-Security/i },
    { name: "Referrer-Policy", pattern: /Referrer-Policy/i },
  ]

  const missingHeaders = []

  for (const header of requiredHeaders) {
    if (!header.pattern.test(content)) {
      missingHeaders.push(header.name)
    }
  }

  return { missingHeaders }
}

// Function to check for proper authentication in admin routes
export async function checkAdminRouteProtection() {
  const middlewarePath = path.join(".", "middleware.ts")

  if (!fs.existsSync(middlewarePath)) {
    return { error: "Middleware file not found" }
  }

  const content = fs.readFileSync(middlewarePath, "utf8")

  const requiredChecks = [
    { name: "Admin route protection", pattern: /path\.startsWith$$["']\/admin["']$$/i },
    { name: "Admin role check", pattern: /profile\.role\s*!==\s*["']admin["']/i },
    { name: "API route protection", pattern: /path\.startsWith$$["']\/api\/admin["']$$/i },
  ]

  const missingChecks = []

  for (const check of requiredChecks) {
    if (!check.pattern.test(content)) {
      missingChecks.push(check.name)
    }
  }

  return { missingChecks }
}

// Main audit function
export async function runSecurityAudit() {
  console.log("Running security audit...")

  const hardcodedSecrets = await checkForHardcodedSecrets()
  const securityHeaders = await checkSecurityHeaders()
  const adminRouteProtection = await checkAdminRouteProtection()

  return {
    hardcodedSecrets,
    securityHeaders,
    adminRouteProtection,
    timestamp: new Date().toISOString(),
  }
}
