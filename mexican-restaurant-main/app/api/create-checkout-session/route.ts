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

    // Parse request body
    const body = await request.json()
    const { cartItems, customerInfo, taxDetails } = body

    if (!cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: "No items in cart" }, { status: 400 })
    }

    // Use tax details from the client or calculate if not provided
    const taxRate = taxDetails?.taxRate || 0.0848 // 8.48% tax
    const processingFeeRate = taxDetails?.processingFeeRate || 0.029 // 2.9% processing fee
    const processingFeeFixed = taxDetails?.processingFeeFixed || 0.3 // $0.30 fixed processing fee

    // Calculate totals
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const tax = taxDetails?.tax || subtotal * taxRate
    const processingFee = taxDetails?.processingFee || subtotal * processingFeeRate + processingFeeFixed
    const taxesAndFees = taxDetails?.taxesAndFees || tax + processingFee
    const total = taxDetails?.orderTotal || subtotal + taxesAndFees

    console.log("Creating order with totals:", { subtotal, tax, processingFee, taxesAndFees, total })

    // Create order in Supabase
    const supabase = createServerSupabaseClient()

    const { data: order, error: orderError } = await supabase
      .from("order_details")
      .insert({
        customer_name: customerInfo.name,
        customer_email: customerInfo.email,
        customer_phone: customerInfo.phone,
        delivery_notes: customerInfo.notes || "",
        delivery_method: customerInfo.deliveryMethod || "pickup",
        status: "pending",
        payment_status: "pending",
        payment_method: "stripe",
        total_amount: total,
        subtotal: subtotal,
        tax: tax,
        delivery_fee: processingFee, // Changed from processing_fee to delivery_fee
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .select()
      .single()

    if (orderError) {
      console.error("Error creating order:", orderError)
      return NextResponse.json({ error: "Failed to create order: " + orderError.message }, { status: 500 })
    }

    // Insert order items
    const orderItems = cartItems.map((item) => ({
      order_id: order.id,
      menu_item_id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image || null, // Now we have the image column
      created_at: new Date().toISOString(),
    }))

    const { error: itemsError } = await supabase.from("order_items").insert(orderItems)

    if (itemsError) {
      console.error("Error creating order items:", itemsError)
      return NextResponse.json({ error: "Failed to create order items: " + itemsError.message }, { status: 500 })
    }

    // Get base URL from environment or use a fallback
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")

    // Create Stripe checkout session with the TOTAL amount (including taxes and fees)
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        // Add the food items
        ...cartItems.map((item) => ({
          price_data: {
            currency: "usd",
            product_data: {
              name: item.name,
              images: item.image && item.image.startsWith("http") ? [item.image] : [],
            },
            unit_amount: Math.round(item.price * 100), // Convert to cents
          },
          quantity: item.quantity,
        })),
        // Add taxes and fees as a separate line item
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Taxes and Fees (Non-refundable)",
              description: "Includes sales tax and processing fees",
            },
            unit_amount: Math.round(taxesAndFees * 100), // Convert to cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/cart`,
      customer_email: customerInfo.email,
      metadata: {
        orderId: order.id,
        customerName: customerInfo.name,
        customerPhone: customerInfo.phone,
        deliveryMethod: customerInfo.deliveryMethod || "pickup",
        subtotal: subtotal.toFixed(2),
        tax: tax.toFixed(2),
        processingFee: processingFee.toFixed(2),
        taxesAndFees: taxesAndFees.toFixed(2),
        total: total.toFixed(2),
      },
      // Add automatic tax calculation
      automatic_tax: {
        enabled: false,
      },
    })

    // Update order with session ID immediately
    const { error: updateError } = await supabase
      .from("order_details")
      .update({
        stripe_session_id: session.id,
        payment_intent_id: (session.payment_intent as string) || null,
      })
      .eq("id", order.id)

    if (updateError) {
      console.error("Error updating order with session ID:", updateError)
    }

    console.log(`Created order ${order.id} with session ID ${session.id}`)

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error("Checkout error:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Error creating checkout session",
      },
      { status: 500 },
    )
  }
}
