"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { LayoutDashboard, ShoppingBag, Settings, LogOut, X, ReceiptIcon as RefundIcon, UtensilsCrossed } from "lucide-react"
import { useAdminAuth } from "./admin-auth-provider"
import { Button } from "@/components/ui/button"

export function AdminSidebar({ onClose = () => {} }) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const { signOut } = useAdminAuth()

  const toggleSidebar = () => {
    setCollapsed(!collapsed)
  }

  const handleSignOut = async (e) => {
    e.preventDefault()
    await signOut()
  }

  const navItems = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
      active: pathname === "/admin",
    },
    {
      name: "Orders",
      href: "/admin/orders",
      icon: ShoppingBag,
      active: pathname.startsWith("/admin/orders"),
    },
    {
      name: "Menu",
      href: "/admin/menu",
      icon: UtensilsCrossed,
      active: pathname.startsWith("/admin/menu"),
    },
    {
      name: "Refunds",
      href: "/admin/refunds",
      icon: RefundIcon,
    },
    {
      name: "Settings",
      href: "/admin/settings",
      icon: Settings,
      active: pathname === "/admin/settings",
    },
  ]

  return (
    <aside className="bg-white border-r border-gray-200 h-full flex flex-col w-64 max-w-full">
      <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-200">
        <Link href="/admin" className="flex items-center">
          <div className="relative h-7 w-7 sm:h-8 sm:w-8 mr-2">
            <Image src="/images/logo.png" alt="El Fogon Veracruzano Logo" fill className="object-contain" />
          </div>
          <span className="font-bold text-base sm:text-lg text-fogon-orangeDark">El Fogón</span>
        </Link>

        {/* Close button - visible only on mobile */}
        <Button variant="ghost" size="sm" className="lg:hidden" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </div>

      <nav className="flex-1 py-2 sm:py-4 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center px-3 sm:px-4 py-2 sm:py-3 text-gray-700 hover:bg-gray-100 hover:text-fogon-orange transition-colors text-sm sm:text-base",
                  item.active && "bg-orange-50 text-fogon-orange font-medium border-r-4 border-fogon-orange",
                )}
                onClick={onClose}
              >
                <item.icon size={18} className="flex-shrink-0 mr-3" />
                <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-3 sm:p-4 border-t border-gray-200">
        <button
          onClick={handleSignOut}
          className="flex items-center px-3 sm:px-4 py-2 sm:py-3 text-gray-700 hover:bg-gray-100 hover:text-fogon-orange rounded-md transition-colors w-full text-sm sm:text-base"
        >
          <LogOut size={18} className="flex-shrink-0 mr-3" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}
