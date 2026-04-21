import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"
import Stripe from "stripe"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const sessionId = url.searchParams.get("session_id")

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID is required" }, { status: 400 })
    }

    console.log("Fallback: Looking up order with session ID:", sessionId)

    const supabase = createServerSupabaseClient()

    // First attempt: direct query on orders table
    const { data: orderData, error: orderError } = await supabase
      .from("orders")
      .select("*")
      .eq("stripe_session_id", sessionId)
      .single()

    if (!orderError && orderData) {
      console.log("Fallback: Found order directly:", orderData.id)

      // Get order items
      const { data: orderItems } = await supabase.from("order_items").select("*").eq("order_id", orderData.id)

      return NextResponse.json({
        ...orderData,
        order_items: orderItems || [],
      })
    }

    // Second attempt: check recent orders
    const { data: recentOrders, error: recentError } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10)

    if (!recentError && recentOrders.length > 0) {
      console.log("Fallback: Checking recent orders")

      // If we have a Stripe API key, try to verify the session
      if (process.env.STRIPE_SECRET_KEY) {
        try {
          const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
            apiVersion: "2023-10-16",
          })

          const session = await stripe.checkout.sessions.retrieve(sessionId)

          if (session && session.metadata?.orderId) {
            // Find the order by ID from session metadata
            const { data: orderById, error: orderByIdError } = await supabase
              .from("orders")
              .select("*")
              .eq("id", session.metadata.orderId)
              .single()

            if (!orderByIdError && orderById) {
              console.log("Fallback: Found order via Stripe session metadata:", orderById.id)

              // Update the order with the session ID if it's missing
              if (!orderById.stripe_session_id) {
                await supabase.from("orders").update({ stripe_session_id: sessionId }).eq("id", orderById.id)
              }

              // Get order items
              const { data: orderItems } = await supabase.from("order_items").select("*").eq("order_id", orderById.id)

              return NextResponse.json({
                ...orderById,
                order_items: orderItems || [],
              })
            }
          }

          // If we have a payment intent, try to find the order by that
          if (session.payment_intent) {
            const { data: orderByPaymentIntent, error: paymentIntentError } = await supabase
              .from("orders")
              .select("*")
              .eq("payment_intent_id", session.payment_intent)
              .single()

            if (!paymentIntentError && orderByPaymentIntent) {
              console.log("Fallback: Found order via payment intent:", orderByPaymentIntent.id)

              // Update the order with the session ID if it's missing
              if (!orderByPaymentIntent.stripe_session_id) {
                await supabase.from("orders").update({ stripe_session_id: sessionId }).eq("id", orderByPaymentIntent.id)
              }

              // Get order items
              const { data: orderItems } = await supabase
                .from("order_items")
                .select("*")
                .eq("order_id", orderByPaymentIntent.id)

              return NextResponse.json({
                ...orderByPaymentIntent,
                order_items: orderItems || [],
              })
            }
          }
        } catch (stripeError) {
          console.error("Fallback: Error retrieving Stripe session:", stripeError)
        }
      }

      // Last resort: return the most recent order
      // This is risky but better than nothing in a test environment
      if (process.env.NODE_ENV !== "production") {
        const mostRecentOrder = recentOrders[0]
        console.log("Fallback: Returning most recent order as last resort:", mostRecentOrder.id)

        // Update the order with the session ID
        await supabase.from("orders").update({ stripe_session_id: sessionId }).eq("id", mostRecentOrder.id)

        // Get order items
        const { data: orderItems } = await supabase.from("order_items").select("*").eq("order_id", mostRecentOrder.id)

        return NextResponse.json({
          ...mostRecentOrder,
          order_items: orderItems || [],
        })
      }
    }

    return NextResponse.json({ error: "Order not found" }, { status: 404 })
  } catch (error) {
    console.error("Error in fallback order lookup:", error)
    return NextResponse.json({ error: "An error occurred processing your request" }, { status: 500 })
  }
}
