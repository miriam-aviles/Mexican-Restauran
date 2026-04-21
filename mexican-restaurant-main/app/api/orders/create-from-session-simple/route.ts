import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"
import Stripe from "stripe"

export async function POST(request: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({ error: "Stripe is not configured" }, { status: 500 })
    }

    const { sessionId } = await request.json()

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID is required" }, { status: 400 })
    }

    console.log("Simple creation: Processing session ID:", sessionId)

    const supabase = createServerSupabaseClient()

    // Check if an order with this session ID already exists
    const { data: existingOrder, error: checkError } = await supabase
      .from("orders")
      .select("id, delivery_method")
      .eq("stripe_session_id", sessionId)
      .maybeSingle()

    if (!checkError && existingOrder) {
      console.log("Simple creation: Order already exists:", existingOrder.id)
      return NextResponse.json(existingOrder)
    }

    // Initialize Stripe
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2023-10-16",
    })

    // Retrieve the session from Stripe with minimal information
    let session
    try {
      session = await stripe.checkout.sessions.retrieve(sessionId)
    } catch (stripeError) {
      console.error("Error retrieving Stripe session:", stripeError)
      return NextResponse.json({ error: "Invalid session ID" }, { status: 400 })
    }

    // Determine delivery method from session
    const deliveryMethod = session.shipping_cost ? "delivery" : "pickup"

    // Create a minimal order record
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        customer_name: "Customer",
        customer_email: "",
        delivery_method: deliveryMethod,
        status: "new",
        payment_status: "paid",
        payment_method: "stripe",
        total_amount: session.amount_total ? session.amount_total / 100 : 0,
        stripe_session_id: sessionId,
        payment_intent_id: session.payment_intent as string,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select("id, delivery_method")
      .single()

    if (orderError) {
      console.error("Simple creation: Error creating order:", orderError)
      return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
    }

    console.log("Simple creation: Order created successfully:", order.id)
    return NextResponse.json(order)
  } catch (error) {
    console.error("Error in simple create-from-session:", error)
    return NextResponse.json({ error: "An error occurred" }, { status: 500 })
  }
}
