import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { createServerSupabaseClient } from "@/lib/supabase"
import { generateOrderNumber } from "@/lib/utils"

export async function POST(req: NextRequest) {
  try {
    // Check if Stripe key is configured
    if (!process.env.STRIPE_SECRET_KEY) {
      console.error("Missing STRIPE_SECRET_KEY environment variable")
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 })
    }

    // Initialize Stripe inside the handler function
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2025-04-30.basil",
    })

    const supabase = createServerSupabaseClient()
    const body = await req.text()
    const signature = req.headers.get("stripe-signature") || ""

    // Get the webhook secret from environment variables
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || ""

    // Verify the webhook signature
    let event
    try {
      if (!endpointSecret) {
        throw new Error("Missing STRIPE_WEBHOOK_SECRET environment variable")
      }

      event = stripe.webhooks.constructEvent(body, signature, endpointSecret)
    } catch (err: any) {
      console.error(`Webhook signature verification failed: ${err.message}`)
      return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
    }

    // Log the event type for debugging (no sensitive data)
    console.log(`Webhook received: ${event.type}`)

    // Handle the event
    try {
      switch (event.type) {
        case "checkout.session.completed": {
          const session = event.data.object as Stripe.Checkout.Session
          // Log only non-sensitive data
          console.log("Webhook: Checkout session completed:", session.id)

          // Check if an order with this session ID already exists
          const { data: existingOrder, error: checkError } = await supabase
            .from("orders")
            .select("id, payment_status, order_number, payment_intent_id")
            .eq("stripe_session_id", session.id)
            .maybeSingle()

          if (!checkError && existingOrder) {
            console.log(`Webhook: Order already exists for session ${session.id}:`, existingOrder.id)

            // Update payment intent ID if it's missing
            if (!existingOrder.payment_intent_id && session.payment_intent) {
              await supabase
                .from("orders")
                .update({
                  payment_intent_id: session.payment_intent as string,
                  payment_status: "paid",
                  status: "new",
                  updated_at: new Date().toISOString(),
                })
                .eq("id", existingOrder.id)

              console.log(`Webhook: Updated existing order ${existingOrder.id} with payment intent ID`)
            }
            // Update payment status to paid if needed
            else if (existingOrder.payment_status !== "paid") {
              await supabase
                .from("orders")
                .update({
                  payment_status: "paid",
                  status: "new",
                  updated_at: new Date().toISOString(),
                })
                .eq("id", existingOrder.id)

              console.log(`Webhook: Updated existing order ${existingOrder.id} payment status to paid`)
            }

            // Send notification to admin
            await notifyAdmin({
              type: "payment_completed",
              orderId: existingOrder.id,
              orderNumber: existingOrder.order_number,
              sessionId: session.id,
            })
          } else {
            // No existing order, create a new one with full details
            try {
              // Get full session details
              const fullSession = await stripe.checkout.sessions.retrieve(session.id, {
                expand: ["line_items", "customer_details", "payment_intent"],
              })

              // Extract customer information
              const customerName = fullSession.customer_details?.name || "Customer"
              const customerEmail = fullSession.customer_details?.email || ""
              const customerPhone = fullSession.customer_details?.phone || ""

              // Extract shipping information
              const deliveryAddress = fullSession.customer_details?.address
                ? `${fullSession.customer_details.address.line1 || ""}, ${fullSession.customer_details.address.city || ""}, ${
                    fullSession.customer_details.address.state || ""
                  } ${fullSession.customer_details.address.postal_code || ""}`
                : ""

              // Determine delivery method
              const deliveryMethod = fullSession.shipping_cost ? "delivery" : "pickup"

              // Calculate totals
              const subtotal = fullSession.amount_subtotal ? fullSession.amount_subtotal / 100 : 0
              const total = fullSession.amount_total ? fullSession.amount_total / 100 : 0
              const tax = fullSession.total_details?.amount_tax ? fullSession.total_details.amount_tax / 100 : 0
              const deliveryFee = fullSession.shipping_cost ? fullSession.shipping_cost.amount_total / 100 : 0

              // Generate a user-friendly order number
              const orderNumber = generateOrderNumber()

              // Get payment intent ID directly from the expanded payment_intent
              const paymentIntentId = fullSession.payment_intent
                ? typeof fullSession.payment_intent === "string"
                  ? fullSession.payment_intent
                  : fullSession.payment_intent.id
                : null

              // Create the order
              const { data: newOrder, error: orderError } = await supabase
                .from("orders")
                .insert({
                  customer_name: customerName,
                  customer_email: customerEmail,
                  customer_phone: customerPhone,
                  delivery_address: deliveryAddress,
                  delivery_method: deliveryMethod,
                  status: "new",
                  payment_status: "paid",
                  payment_method: "stripe",
                  total_amount: total,
                  subtotal: subtotal,
                  tax: tax,
                  delivery_fee: deliveryFee,
                  stripe_session_id: session.id,
                  payment_intent_id: paymentIntentId,
                  order_number: orderNumber,
                  created_at: new Date().toISOString(),
                  updated_at: new Date().toISOString(),
                })
                .select()
                .single()

              if (orderError) {
                console.error("Webhook: Error creating order:", orderError)
              } else {
                console.log("Webhook: Created new order:", newOrder.id, "with order number:", orderNumber)
                console.log("Webhook: Payment intent ID:", paymentIntentId)

                // Create order items from line items
                if (fullSession.line_items?.data && fullSession.line_items.data.length > 0) {
                  try {
                    const orderItems = fullSession.line_items.data.map((item) => ({
                      order_id: newOrder.id,
                      name: item.description || "Menu item",
                      price: (item.amount_total || 0) / 100 / (item.quantity || 1),
                      quantity: item.quantity || 1,
                      menu_item_id: item.price?.product as string,
                    }))

                    await supabase.from("order_items").insert(orderItems)
                    console.log(`Webhook: Added ${orderItems.length} items to order ${newOrder.id}`)

                    // Send notification to admin
                    await notifyAdmin({
                      type: "new_order",
                      orderId: newOrder.id,
                      orderNumber: orderNumber,
                      customerName,
                      customerEmail,
                      total,
                      items: orderItems.length,
                    })
                  } catch (itemsError) {
                    console.error("Webhook: Error creating order items:", itemsError)
                  }
                }
              }
            } catch (createError) {
              console.error("Webhook: Error creating order:", createError)
            }
          }
          break
        }

        case "payment_intent.succeeded": {
          const paymentIntent = event.data.object as Stripe.PaymentIntent
          // Log only non-sensitive data
          console.log(`Webhook: PaymentIntent ${paymentIntent.id} was successful!`)

          // Find the order by payment intent ID
          const { data: orderByIntent, error: intentError } = await supabase
            .from("orders")
            .select("id, payment_status, order_number")
            .eq("payment_intent_id", paymentIntent.id)
            .maybeSingle()

          if (!intentError && orderByIntent) {
            console.log(`Webhook: Found order ${orderByIntent.id} by payment intent ${paymentIntent.id}`)

            // Update the order status if needed
            if (orderByIntent.payment_status !== "paid") {
              await supabase
                .from("orders")
                .update({
                  payment_status: "paid",
                  status: "new",
                  updated_at: new Date().toISOString(),
                })
                .eq("id", orderByIntent.id)

              console.log(`Webhook: Updated order ${orderByIntent.id} status to paid`)

              // Send notification to admin
              await notifyAdmin({
                type: "payment_completed",
                orderId: orderByIntent.id,
                orderNumber: orderByIntent.order_number,
                paymentIntentId: paymentIntent.id,
              })
            }
          } else {
            // Try to find the order by session ID if available
            const sessionId = paymentIntent.metadata?.session_id || null

            if (sessionId) {
              const { data: orderBySession, error: sessionError } = await supabase
                .from("orders")
                .select("id, payment_status, order_number")
                .eq("stripe_session_id", sessionId)
                .maybeSingle()

              if (!sessionError && orderBySession) {
                // Update the order with the payment intent ID
                await supabase
                  .from("orders")
                  .update({
                    payment_intent_id: paymentIntent.id,
                    payment_status: "paid",
                    status: "new",
                    updated_at: new Date().toISOString(),
                  })
                  .eq("id", orderBySession.id)

                console.log(`Webhook: Updated order ${orderBySession.id} with payment intent ${paymentIntent.id}`)
              }
            }
          }
          break
        }

        case "payment_intent.payment_failed": {
          const paymentIntent = event.data.object as Stripe.PaymentIntent
          console.log(`Webhook: PaymentIntent ${paymentIntent.id} failed`)

          // Find the order by payment intent ID
          const { data: order } = await supabase
            .from("orders")
            .select("id, order_number, customer_email, customer_name")
            .eq("payment_intent_id", paymentIntent.id)
            .maybeSingle()

          if (order) {
            await supabase
              .from("orders")
              .update({
                payment_status: "failed",
                status: "payment_failed",
                updated_at: new Date().toISOString(),
              })
              .eq("id", order.id)

            console.log(`Webhook: Updated order ${order.id} status to payment failed`)

            // Send notification to admin
            await notifyAdmin({
              type: "payment_failed",
              orderId: order.id,
              orderNumber: order.order_number,
              customerEmail: order.customer_email,
              customerName: order.customer_name,
              paymentIntentId: paymentIntent.id,
            })
          }
          break
        }

        case "charge.refunded": {
          const charge = event.data.object as Stripe.Charge
          console.log(`Webhook: Charge ${charge.id} was refunded`)

          // Find the order by payment intent ID
          if (charge.payment_intent) {
            const { data: order } = await supabase
              .from("orders")
              .select("id, order_number, customer_email, customer_name, total_amount")
              .eq("payment_intent_id", charge.payment_intent)
              .maybeSingle()

            if (order) {
              // Check if it's a full or partial refund
              const isFullRefund = charge.amount_refunded === charge.amount

              await supabase
                .from("orders")
                .update({
                  payment_status: isFullRefund ? "refunded" : "partially_refunded",
                  status: isFullRefund ? "refunded" : "partially_refunded",
                  refund_status: isFullRefund ? "full_refund" : "partial_refund",
                  refunded_amount: charge.amount_refunded / 100,
                  updated_at: new Date().toISOString(),
                })
                .eq("id", order.id)

              console.log(
                `Webhook: Updated order ${order.id} status to ${isFullRefund ? "refunded" : "partially_refunded"}`,
              )

              // Send notification to admin
              await notifyAdmin({
                type: "refund_processed",
                orderId: order.id,
                orderNumber: order.order_number,
                customerEmail: order.customer_email,
                customerName: order.customer_name,
                amount: charge.amount_refunded / 100,
                isFullRefund,
                totalAmount: order.total_amount,
              })
            }
          }
          break
        }

        default:
          console.log(`Webhook: Unhandled event type ${event.type}`)
      }

      return NextResponse.json({ received: true }, { status: 200 })
    } catch (error: any) {
      console.error(`Error processing webhook: ${error.message}`)
      return NextResponse.json({ error: `Error processing webhook: ${error.message}` }, { status: 500 })
    }
  } catch (error: any) {
    console.error(`Webhook processing error: ${error.message}`)
    return NextResponse.json({ error: `Webhook processing error: ${error.message}` }, { status: 500 })
  }
}

// Helper function to send notifications to admin
async function notifyAdmin(data: any) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL || "https://www.elfogonveracruzano.com"}/api/admin/notify`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    )

    if (!response.ok) {
      console.error("Failed to send admin notification:", await response.text())
    }
  } catch (error) {
    console.error("Error sending admin notification:", error)
    // Don't throw - this is a non-critical operation
  }
}
