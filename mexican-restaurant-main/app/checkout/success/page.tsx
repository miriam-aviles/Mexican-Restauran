"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ScrollReveal } from "@/components/scroll-reveal"
import { CheckCircle2, Mail, Loader2, AlertTriangle } from "lucide-react"
import { useCart } from "@/components/cart-provider"

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const { clearCart } = useCart()
  const sessionId = searchParams.get("session_id")
  const [orderDetails, setOrderDetails] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [emailSent, setEmailSent] = useState(false)
  const [emailError, setEmailError] = useState("")

  // Clear cart on page load
  useEffect(() => {
    clearCart()
  }, [clearCart])

  // Fetch order details once
  useEffect(() => {
    if (!sessionId) {
      setLoading(false)
      setError("No session ID found. Unable to retrieve order details.")
      return
    }

    // Set a flag in sessionStorage to prevent duplicate processing
    const hasProcessed = sessionStorage.getItem(`processed_${sessionId}`)

    if (hasProcessed) {
      // If we've already processed this session, just fetch the order details
      fetchOrderDetails(sessionId)
      return
    }

    // Mark this session as processed
    sessionStorage.setItem(`processed_${sessionId}`, "true")

    // Process the order and send email
    processOrder(sessionId)
  }, [sessionId])

  const processOrder = async (sessionId) => {
    try {
      setLoading(true)

      // First, fetch order details
      const orderResponse = await fetch(`/api/orders/session/${sessionId}`)
      const orderData = await orderResponse.json()

      if (orderData.success && orderData.order) {
        setOrderDetails(orderData.order)

        // Then send the email notification
        try {
          const emailResponse = await fetch("/api/send-order-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sessionId }),
          })

          if (!emailResponse.ok) {
            const errorText = await emailResponse.text()
            console.error("Email API error:", errorText)
            setEmailError(`Unable to send confirmation email. Please contact support.`)
            setEmailSent(false)
          } else {
            const emailResult = await emailResponse.json()
            setEmailSent(emailResult.success || emailResult.alreadySent)
            if (!emailResult.success && !emailResult.alreadySent) {
              setEmailError(emailResult.error || "Unknown error sending email")
            }
          }
        } catch (emailErr) {
          console.error("Error sending email:", emailErr)
          setEmailError("Failed to send confirmation email. Please contact support.")
          setEmailSent(false)
        }
      } else {
        setError("Order not found or still processing. Please check your email for confirmation.")
      }
    } catch (err) {
      console.error("Error processing order:", err)
      setError("Unable to process order details. Please contact customer support.")
    } finally {
      setLoading(false)
    }
  }

  const fetchOrderDetails = async (sessionId) => {
    try {
      setLoading(true)
      const response = await fetch(`/api/orders/session/${sessionId}`)
      const data = await response.json()

      if (data.success && data.order) {
        setOrderDetails(data.order)
      } else {
        setError("Order not found or still processing. Please check your email for confirmation.")
      }
    } catch (err) {
      console.error("Error fetching order details:", err)
      setError("Unable to retrieve order details. Please check your email for confirmation.")
    } finally {
      setLoading(false)
    }
  }

  const handleReturnHome = () => {
    window.location.href = "/"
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
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">Order Confirmation</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8 text-center">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-8">
                <Loader2 className="h-12 w-12 text-fogon-orange animate-spin mb-4" />
                <p className="text-lg">Retrieving your order details...</p>
              </div>
            ) : error ? (
              <div className="py-6">
                <div className="flex justify-center mb-6">
                  <div className="h-24 w-24 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="h-12 w-12 text-green-600" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-4">Thank you for your order!</h2>
                <p className="text-gray-600 mb-6">{error}</p>
              </div>
            ) : (
              <>
                <div className="flex justify-center mb-6">
                  <div className="h-24 w-24 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle2 className="h-12 w-12 text-green-600" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-4">Thank you for your order!</h2>

                {orderDetails && (
                  <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
                    <h3 className="font-bold text-xl mb-4 text-center">Order Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Order Number</p>
                        <p className="font-medium">
                          {orderDetails.order_number || `ORD-${orderDetails.id.substring(0, 8).toUpperCase()}`}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Date</p>
                        <p className="font-medium">{new Date(orderDetails.created_at).toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Total Amount</p>
                        <p className="font-medium">${Number(orderDetails.total_amount).toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Status</p>
                        <p className="font-medium capitalize">{orderDetails.status?.replace(/_/g, " ")}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-center mb-4">
                    {emailSent ? (
                      <Mail className="h-6 w-6 text-fogon-orange mr-2" />
                    ) : (
                      <AlertTriangle className="h-6 w-6 text-amber-500 mr-2" />
                    )}
                    <h3 className="font-bold">
                      {emailSent ? "Order Details Sent to Your Email" : "Order Confirmation"}
                    </h3>
                  </div>

                  {emailError ? (
                    <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-md text-amber-800">
                      <p>{emailError}</p>
                      <p className="mt-2 text-sm">Don't worry, your order has been received and is being processed.</p>
                    </div>
                  ) : (
                    <p className="text-gray-700 mb-4">
                      {emailSent
                        ? "We've sent your order confirmation and receipt to your email address. Please check your inbox (and spam folder) for all the details about your order."
                        : "Your order has been received and is being processed. You will receive an email confirmation shortly."}
                    </p>
                  )}

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-gray-600">
                      Your order has been received and is being prepared. If you don't receive an email within 5
                      minutes, please contact our customer support.
                    </p>
                    <p className="text-gray-600 mt-2">Estimated Pickup Time: 30-45 minutes</p>
                  </div>
                </div>
              </>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-fogon-orange hover:bg-fogon-orangeDark text-white" onClick={handleReturnHome}>
                Return to Home
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
      <Footer />
    </main>
  )
}
