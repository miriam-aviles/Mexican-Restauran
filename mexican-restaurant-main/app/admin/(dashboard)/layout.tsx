"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminNavbar } from "@/components/admin/admin-navbar"
import { useAdminAuth } from "@/components/admin/admin-auth-provider"

export default function DashboardLayout({ children }) {
  const { user, isLoading, isAdmin } = useAdminAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!isLoading) {
      // Redirect if not logged in
      if (!user) {
        router.push("/admin/login")
      }
      // Redirect if logged in but not admin
      else if (!isAdmin) {
        router.push("/")
      }
    }
  }, [user, isLoading, isAdmin, router])

  // Close mobile menu when changing routes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-fogon-orange"></div>
      </div>
    )
  }

  if (!user || !isAdmin) {
    return null
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100 overflow-hidden lg:flex-row">
      {/* Mobile sidebar - shown/hidden based on state */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${
          isMobileMenuOpen ? "block" : "hidden"
        } bg-gray-600 bg-opacity-75 transition-opacity`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Sidebar for mobile (off-canvas) and desktop */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <AdminSidebar onClose={() => setIsMobileMenuOpen(false)} />
      </div>

      {/* Main content area */}
      <div className="flex flex-col flex-1 w-full overflow-hidden">
        <AdminNavbar onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
      </div>
    </div>
  )
}
