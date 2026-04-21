"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/components/cart-provider"
import { ScrollReveal } from "@/components/scroll-reveal"
import { CreditCard, Info } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

const checkoutFormSchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  email: z.string().email({ message: "Valid email is required" }),
  phone: z.string().min(10, { message: "Valid phone number is required" }),
  notes: z.string().optional(),
})

type CheckoutFormValues = z.infer<typeof checkoutFormSchema>

export default function CheckoutPage() {
  const router = useRouter()
  const { items, totalPrice } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {},
  })

  const taxRate = 0.0848 // 8.48% tax
  const processingFeeRate = 0.029 // 2.9% processing fee
  const processingFeeFixed = 0.3 // $0.30 fixed processing fee
  const tax = totalPrice * taxRate
  const processingFee = totalPrice * processingFeeRate + processingFeeFixed
  const taxesAndFees = tax + processingFee
  const orderTotal = totalPrice + taxesAndFees

  const onSubmit = async (data: CheckoutFormValues) => {
    if (!items || items.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Your cart is empty. Please add items before checking out.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Calculate all values here to ensure consistency
      const subtotal = totalPrice
      const tax = subtotal * taxRate
      const processingFee = subtotal * processingFeeRate + processingFeeFixed
      const taxesAndFees = tax + processingFee
      const orderTotal = subtotal + taxesAndFees

      console.log("Creating checkout session with:", {
        subtotal,
        tax,
        processingFee,
        taxesAndFees,
        orderTotal,
      })

      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cartItems: items,
          customerInfo: {
            name: data.name,
            email: data.email,
            phone: data.phone,
            notes: data.notes,
            deliveryMethod: "pickup",
          },
          taxDetails: {
            taxRate,
            processingFeeRate,
            processingFeeFixed,
            tax,
            processingFee, // This will be mapped to delivery_fee in the backend
            taxesAndFees,
            orderTotal,
          },
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error("Checkout API error:", errorData)
        throw new Error(errorData.error || "Failed to create checkout session")
      }

      const result = await response.json()

      if (!result.url) {
        console.error("No checkout URL returned:", result)
        throw new Error("No checkout URL returned from server")
      }

      console.log("Redirecting to Stripe:", result.url)

      // Use router.push for client-side navigation within the app
      // But for external URLs like Stripe checkout, use window.location
      window.location.href = result.url
    } catch (error) {
      console.error("Checkout error:", error)
      toast({
        title: "Checkout Failed",
        description:
          error instanceof Error ? error.message : "There was a problem processing your order. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!items || items.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="relative h-[20vh] min-h-[200px]">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30 z-10" />
          <div className="absolute inset-0 bg-black">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1653855449682-d3efe1e83049?q=80&w=1200&auto=format&fit=crop')",
              }}
            />
          </div>
          <Navbar />
          <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">Checkout</h1>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8 text-center">
            <h2 className="text-xl font-bold mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some delicious items to your cart before checking out.</p>
            <Button
              className="bg-fogon-orange hover:bg-fogon-orangeDark text-white"
              onClick={() => router.push("/menu")}
            >
              Browse Menu
            </Button>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="relative h-[20vh] min-h-[200px]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30 z-10" />
        <div className="absolute inset-0 bg-black">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1653855449682-d3efe1e83049?q=80&w=1200&auto=format&fit=crop')",
            }}
          />
        </div>
        <Navbar />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">Checkout</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal className="md:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-6">Contact Information</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" {...register("name")} />
                      {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" {...register("email")} />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" {...register("phone")} />
                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div>
                      <Label>Pickup Time</Label>
                      <div className="mt-2 p-3 bg-amber-50 rounded-md border border-amber-200">
                        <p className="font-medium text-amber-800">Pickup (30-45 min)</p>
                        <p className="text-sm text-amber-700 mt-1">
                          Your order will be ready for pickup at our restaurant.
                        </p>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="notes">Special Instructions (Optional)</Label>
                      <Textarea
                        id="notes"
                        {...register("notes")}
                        placeholder="Any food preferences, allergies, or special requests"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-fogon-orange hover:bg-fogon-orangeDark text-white font-medium py-3"
                      disabled={isSubmitting}
                      aria-label="Proceed to payment"
                      onClick={() => {
                        if (items.length === 0) {
                          toast({
                            title: "Empty Cart",
                            description: "Your cart is empty. Please add items before checking out.",
                            variant: "destructive",
                          })
                        }
                      }}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center">
                          <svg
                            className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            ></circle>
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            ></path>
                          </svg>
                          Processing...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center">
                          <CreditCard className="mr-2 h-5 w-5" />
                          Proceed to Payment
                        </span>
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <div>
                        <p className="font-medium">
                          {item.quantity}x {item.name}
                        </p>
                      </div>
                      <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <p>Subtotal</p>
                    <p>${totalPrice.toFixed(2)}</p>
                  </div>
                  <div className="flex justify-between">
                    <div className="flex items-center">
                      <p>Taxes and Fees</p>
                      <div className="relative group ml-1">
                        <Info className="h-4 w-4 text-gray-400" />
                        <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 hidden group-hover:block bg-black text-white text-xs rounded p-2 w-48">
                          Includes sales tax and processing fees. Fees are non-refundable.
                        </div>
                      </div>
                    </div>
                    <p>${taxesAndFees.toFixed(2)}</p>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-2 border-t">
                    <p>Total</p>
                    <p>${orderTotal.toFixed(2)}</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 italic">* Fees are non-refundable</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
