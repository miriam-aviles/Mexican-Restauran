import { NextResponse } from "next/server"
import Stripe from "stripe"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function POST(request: Request) {
  try {
    // Check if Stripe key is configured
    if (!process.env.STRIPE_SECRET_KEY) {
      console.error("Missing STRIPE_SECRET_KEY environment variable")
      return NextResponse.json({ error: "Payment service is not configured" }, { status: 500 })
    }

    // Initialize Stripe
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2025-04-30.basil",
    })

    const supabase = createServerSupabaseClient()

    // Get orders with session IDs but no payment intent IDs
    const { data: orders, error } = await supabase
      .from("orders")
      .select("id, stripe_session_id, payment_intent_id")
      .is("payment_intent_id", null)
      .not("stripe_session_id", "is", null)
      .limit(50)

    if (error) {
      console.error("Error fetching orders:", error)
      return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
    }

    console.log(`Found ${orders.length} orders with missing payment intent IDs`)

    const results = []

    // Process each order
    for (const order of orders) {
      try {
        // Retrieve the session from Stripe
        const session = await stripe.checkout.sessions.retrieve(order.stripe_session_id, {
          expand: ["payment_intent"],
        })

        // Extract payment intent ID
        const paymentIntentId = session.payment_intent
          ? typeof session.payment_intent === "string"
            ? session.payment_intent
            : session.payment_intent.id
          : null

        if (paymentIntentId) {
          // Update the order with the payment intent ID
          const { error: updateError } = await supabase
            .from("orders")
            .update({
              payment_intent_id: paymentIntentId,
              updated_at: new Date().toISOString(),
            })
            .eq("id", order.id)

          if (updateError) {
            console.error(`Error updating order ${order.id}:`, updateError)
            results.push({
              id: order.id,
              success: false,
              error: updateError.message,
            })
          } else {
            console.log(`Updated order ${order.id} with payment intent ${paymentIntentId}`)
            results.push({
              id: order.id,
              success: true,
              payment_intent_id: paymentIntentId,
            })
          }
        } else {
          console.log(`No payment intent found for session ${order.stripe_session_id}`)
          results.push({
            id: order.id,
            success: false,
            error: "No payment intent found for session",
          })
        }
      } catch (error) {
        console.error(`Error processing order ${order.id}:`, error)
        results.push({
          id: order.id,
          success: false,
          error: error.message,
        })
      }
    }

    return NextResponse.json({
      processed: orders.length,
      results,
    })
  } catch (error) {
    console.error("Error fixing payment intents:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Error fixing payment intents",
      },
      { status: 500 },
    )
  }
}
