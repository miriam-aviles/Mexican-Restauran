"use client"

import { usePathname } from "next/navigation"
import { Bell, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAdminAuth } from "./admin-auth-provider"

export function AdminNavbar({ onMenuToggle = () => {} }) {
  const pathname = usePathname()
  const { signOut, user } = useAdminAuth()

  const handleSignOut = async (e) => {
    e.preventDefault()
    await signOut()
  }

  const getPageTitle = () => {
    if (pathname === "/admin") return "Dashboard"
    if (pathname.includes("/admin/orders")) return "Orders"
    if (pathname.includes("/admin/kitchen")) return "Kitchen"
    if (pathname.includes("/admin/settings")) return "Settings"
    return "Admin"
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 sm:h-16 items-center gap-2 border-b bg-white px-3 sm:px-6 shadow-sm">
      {/* Mobile menu button */}
      <Button variant="ghost" size="sm" className="lg:hidden" onClick={onMenuToggle}>
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle menu</span>
      </Button>

      {/* Page title */}
      <h1 className="text-base font-semibold sm:text-lg md:text-xl truncate">{getPageTitle()}</h1>

      <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="h-8 w-8 sm:h-9 sm:w-9">
              <User className="h-4 w-4" />
              <span className="sr-only">Toggle user menu</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled className="text-xs sm:text-sm truncate max-w-[200px]">
              {user?.email}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut}>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
