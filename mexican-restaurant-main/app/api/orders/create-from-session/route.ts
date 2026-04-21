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

    console.log("Creating order for session ID:", sessionId)

    const supabase = createServerSupabaseClient()

    // Check if an order with this session ID already exists
    const { data: existingOrder, error: checkError } = await supabase
      .from("orders")
      .select("id")
      .eq("stripe_session_id", sessionId)
      .maybeSingle()

    if (!checkError && existingOrder) {
      console.log("Order already exists for session:", sessionId)
      return NextResponse.json({ id: existingOrder.id, message: "Order already exists" })
    }

    // Initialize Stripe
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2023-10-16",
    })

    // Retrieve the session from Stripe
    let session
    try {
      session = await stripe.checkout.sessions.retrieve(sessionId)
    } catch (stripeError) {
      console.error("Error retrieving Stripe session:", stripeError)
      return NextResponse.json({ error: "Invalid session ID" }, { status: 400 })
    }

    // Create a basic order record
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        customer_name: "Customer",
        customer_email: "",
        delivery_method: "pickup",
        status: "new",
        payment_status: "paid",
        payment_method: "stripe",
        total_amount: session.amount_total ? session.amount_total / 100 : 0,
        stripe_session_id: sessionId,
        payment_intent_id: session.payment_intent as string,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (orderError) {
      console.error("Error creating order:", orderError)
      return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
    }

    console.log("Order created successfully:", order.id)
    return NextResponse.json({ id: order.id, message: "Order created successfully" })
  } catch (error) {
    console.error("Error in create-from-session:", error)
    return NextResponse.json({ error: "An error occurred" }, { status: 500 })
  }
}
