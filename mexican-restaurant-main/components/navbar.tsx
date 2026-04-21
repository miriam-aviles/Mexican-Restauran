"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "./cart-provider"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { totalItems } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  // Use direct navigation for checkout success page
  const isCheckoutSuccess = pathname?.includes("/checkout/success")

  const NavLink = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => {
    if (isCheckoutSuccess) {
      return (
        <a href={href} className={className}>
          {children}
        </a>
      )
    }
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-sm shadow-md py-2" : "bg-transparent py-4",
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <NavLink href="/" className="flex items-center">
          <div className="relative h-14 w-14 mr-2">
            <Image src="/images/logo.png" alt="El Fogon Veracruzano Logo" fill className="object-contain" priority />
          </div>
          <div className={cn("flex flex-col transition-colors", scrolled ? "text-fogon-orangeDark" : "text-white")}>
            <span className="font-bold text-lg leading-tight">El Fogón</span>
            <span className="text-sm leading-tight">Veracruzano</span>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <NavLink
            href="/"
            className={cn(
              "font-medium transition-colors hover:text-fogon-orange",
              pathname === "/" ? "text-fogon-orange" : scrolled ? "text-gray-800" : "text-white",
            )}
          >
            Home
          </NavLink>
          <NavLink
            href="/menu"
            className={cn(
              "font-medium transition-colors hover:text-fogon-orange",
              pathname === "/menu" ? "text-fogon-orange" : scrolled ? "text-gray-800" : "text-white",
            )}
          >
            Menu
          </NavLink>
          <NavLink
            href="/about"
            className={cn(
              "font-medium transition-colors hover:text-fogon-orange",
              pathname === "/about" ? "text-fogon-orange" : scrolled ? "text-gray-800" : "text-white",
            )}
          >
            About Us
          </NavLink>
          <NavLink
            href="/contact"
            className={cn(
              "font-medium transition-colors hover:text-fogon-orange",
              pathname === "/contact" ? "text-fogon-orange" : scrolled ? "text-gray-800" : "text-white",
            )}
          >
            Contact
          </NavLink>
          <NavLink
            href="https://www.doordash.com/store/el-fogon-veracruzano-columbia-26274560/80181346/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-[#EB1700] hover:bg-[#C21300] text-white font-medium">DoorDash</Button>
          </NavLink>
          <NavLink href="/menu">
            <Button className="bg-fogon-orange hover:bg-fogon-orangeDark text-white font-medium">View Menu</Button>
          </NavLink>
          <NavLink href="/cart" className="relative">
            <Button variant="ghost" className="p-2">
              <ShoppingCart className={cn("h-6 w-6 transition-colors", scrolled ? "text-gray-800" : "text-white")} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-fogon-orange text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </NavLink>
        </nav>

        {/* Mobile Navigation Toggle */}
        <div className="flex items-center md:hidden">
          <NavLink href="/cart" className="relative mr-2">
            <Button variant="ghost" className="p-2">
              <ShoppingCart className={cn("h-6 w-6", scrolled ? "text-gray-800" : "text-white")} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-fogon-orange text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Button>
          </NavLink>
          <Button variant="ghost" className="p-2" onClick={toggleMenu} aria-label="Toggle menu">
            {isOpen ? (
              <X className={cn("h-6 w-6", scrolled ? "text-gray-800" : "text-white")} />
            ) : (
              <Menu className={cn("h-6 w-6", scrolled ? "text-gray-800" : "text-white")} />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg animate-fade-in">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <NavLink
              href="/"
              className={cn("py-2 font-medium", pathname === "/" ? "text-fogon-orange" : "text-gray-800")}
              onClick={closeMenu}
            >
              Home
            </NavLink>
            <NavLink
              href="/menu"
              className={cn("py-2 font-medium", pathname === "/menu" ? "text-fogon-orange" : "text-gray-800")}
              onClick={closeMenu}
            >
              Menu
            </NavLink>
            <NavLink
              href="/about"
              className={cn("py-2 font-medium", pathname === "/about" ? "text-fogon-orange" : "text-gray-800")}
              onClick={closeMenu}
            >
              About Us
            </NavLink>
            <NavLink
              href="/contact"
              className={cn("py-2 font-medium", pathname === "/contact" ? "text-fogon-orange" : "text-gray-800")}
              onClick={closeMenu}
            >
              Contact
            </NavLink>
            <NavLink href="/menu" onClick={closeMenu}>
              <Button className="w-full bg-fogon-orange hover:bg-fogon-orangeDark text-white">View Menu</Button>
            </NavLink>
          </div>
        </div>
      )}
    </header>
  )
}
