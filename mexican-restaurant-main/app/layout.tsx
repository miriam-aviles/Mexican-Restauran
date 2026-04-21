import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { CartProvider } from "@/components/cart-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "El Fogon Veracruzano - Authentic Mexican Restaurant",
  description: "Authentic fresh Mexican antojitos, tacos with handmade tortillas, delicious tamales and much more.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://elfogonveracruzano.com"),
  openGraph: {
    title: "El Fogon Veracruzano - Authentic Mexican Restaurant",
    description: "Authentic fresh Mexican antojitos, tacos with handmade tortillas, delicious tamales and much more.",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "El Fogon Veracruzano Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "El Fogon Veracruzano - Authentic Mexican Restaurant",
    description: "Authentic fresh Mexican antojitos, tacos with handmade tortillas, delicious tamales and much more.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light">
          <CartProvider>{children}</CartProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
