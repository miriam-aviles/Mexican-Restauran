"use client"

import type React from "react"

import { usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"

export function Footer() {
  const pathname = usePathname()
  const isCheckoutSuccess = pathname?.includes("/checkout/success")

  const FooterLink = ({
    href,
    children,
    className,
  }: { href: string; children: React.ReactNode; className?: string }) => {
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
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="relative h-12 w-12 mr-2">
                <Image src="/images/logo.png" alt="El Fogon Veracruzano Logo" fill className="object-contain" />
              </div>
              <div>
                <h3 className="font-bold text-lg">El Fogón</h3>
                <p className="text-sm">Veracruzano</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              We have all natural aguas frescas, authentic fresh Mexican antojitos, tacos with handmade tortillas,
              delicious tamales and much more.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <FooterLink href="/" className="text-gray-400 hover:text-fogon-orange">
                  Home
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/menu" className="text-gray-400 hover:text-fogon-orange">
                  Menu
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/about" className="text-gray-400 hover:text-fogon-orange">
                  About Us
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/contact" className="text-gray-400 hover:text-fogon-orange">
                  Contact
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/admin/login" className="text-gray-400 hover:text-fogon-orange">
                  Admin Login
                </FooterLink>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Hours</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex justify-between">
                <span>Sunday - Wednesday:</span>
                <span>11am - 9pm</span>
              </li>
              <li className="flex justify-between">
                <span>Thursday - Saturday:</span>
                <span>11am - 10pm</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2 mt-0.5 text-fogon-orange"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <a
                  href="https://www.google.com/maps?q=923+E+Broadway,+Columbia,+MO+65201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-fogon-orange"
                >
                  <span>923 E Broadway, Columbia, MO 65201</span>
                </a>
              </li>
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2 text-fogon-orange"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href="tel:+15735300626" className="text-gray-400 hover:text-fogon-orange">
                  <span>(573) 530-0626</span>
                </a>
              </li>
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2 text-fogon-orange"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>info@elfogonveracruzano.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">
              &copy; {new Date().getFullYear()} El Fogon Veracruzano. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center md:justify-end gap-4 mt-4 md:mt-0">
              <FooterLink href="/privacy-policy" className="text-gray-400 hover:text-fogon-orange text-sm">
                Privacy Policy
              </FooterLink>
              <FooterLink href="/cookies-policy" className="text-gray-400 hover:text-fogon-orange text-sm">
                Cookies Policy
              </FooterLink>
              <FooterLink href="/terms-and-conditions" className="text-gray-400 hover:text-fogon-orange text-sm">
                Terms & Conditions
              </FooterLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
