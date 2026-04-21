import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Generate a user-friendly order number (e.g., ORD-1234)
export function generateOrderNumber(): string {
  const prefix = "ORD-"
  const randomPart = Math.floor(10000 + Math.random() * 90000) // 5-digit number
  const timestamp = Date.now().toString().slice(-4) // Last 4 digits of timestamp
  return `${prefix}${randomPart}${timestamp}`
}

// Format currency for display
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}
