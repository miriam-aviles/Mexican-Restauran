import { type NextRequest, NextResponse } from "next/server"
import Stripe from "stripe"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function POST(req: NextRequest) {
  try {
    // Check if Stripe key is configured
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({ error: "Stripe API key is not configured. Cannot process refunds." }, { status: 500 })
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2025-04-30.basil",
    })

    const supabase = createServerSupabaseClient()
    const { orderId, amount, reason } = await req.json()

    if (!orderId) {
      return NextResponse.json({ error: "Order ID is required" }, { status: 400 })
    }

    console.log("Looking for order with ID:", orderId)

    // First try to get the order from order_details view
    let orderData
    let orderError

    try {
      const { data, error } = await supabase.from("order_details").select("*").eq("id", orderId).single()

      if (!error && data) {
        orderData = data
      } else {
        orderError = error
        console.log("Order not found in order_details, trying orders table...")

        // If not found in order_details, try the orders table directly
        const { data: orderData2, error: orderError2 } = await supabase
          .from("orders")
          .select("*")
          .eq("id", orderId)
          .single()

        if (!orderError2 && orderData2) {
          orderData = orderData2
          orderError = null
        } else {
          orderError = orderError2
        }
      }
    } catch (error) {
      console.error("Error querying database:", error)
      return NextResponse.json({ error: "Database error when looking for order" }, { status: 500 })
    }

    if (orderError || !orderData) {
      console.error("Order not found error:", orderError)
      return NextResponse.json(
        {
          error: `Order not found: ${orderError?.message || "The order could not be found in the database"}`,
        },
        { status: 404 },
      )
    }

    const order = orderData

    // Verify payment intent exists
    if (!order.payment_intent_id) {
      return NextResponse.json(
        {
          error:
            "No payment intent found for this order. Cannot process refund through Stripe. This order may have been created manually or through a different payment method.",
        },
        { status: 400 },
      )
    }

    // Check if order is already fully refunded
    if (order.refund_status === "full_refund" || order.status === "refunded") {
      return NextResponse.json(
        {
          error: "This order has already been fully refunded and cannot be refunded again.",
        },
        { status: 400 },
      )
    }

    // Calculate refund amount
    const refundAmount = amount ? Number(amount) : order.total_amount
    const totalRefunded = (order.refunded_amount || 0) + refundAmount
    const isFullRefund = totalRefunded >= order.total_amount

    // Check if this would exceed the original payment
    if (refundAmount + (order.refunded_amount || 0) > order.total_amount) {
      return NextResponse.json(
        {
          error: "Refund amount exceeds the original payment",
        },
        { status: 400 },
      )
    }

    // Validate the reason for Stripe
    // Stripe only accepts 'duplicate', 'fraudulent', or 'requested_by_customer'
    let stripeReason = "requested_by_customer"
    if (reason && ["duplicate", "fraudulent"].includes(reason)) {
      stripeReason = reason
    }

    // Process the refund through Stripe
    let refund
    try {
      refund = await stripe.refunds.create({
        payment_intent: order.payment_intent_id,
        amount: Math.round(refundAmount * 100), // Convert to cents for Stripe
        reason: stripeReason,
      })

      console.log("Stripe refund processed successfully:", refund.id)
    } catch (stripeError) {
      console.error("Stripe refund error:", stripeError)
      return NextResponse.json(
        {
          error: `Stripe error: ${stripeError.message || "Failed to process refund through Stripe"}`,
        },
        { status: 400 },
      )
    }

    // Create or update metadata object to store refund information
    let metadata = {}
    if (order.metadata) {
      try {
        metadata = typeof order.metadata === "object" ? order.metadata : JSON.parse(order.metadata)
      } catch (e) {
        console.warn("Could not parse existing metadata, creating new object")
        metadata = {}
      }
    }

    // Add refund information to metadata
    if (!metadata.refunds) {
      metadata.refunds = []
    }

    metadata.refunds.push({
      id: refund.id,
      amount: refundAmount,
      date: new Date().toISOString(),
      reason: reason || "other",
      status: refund.status,
    })

    // Store the refund ID in notes as well for backward compatibility
    const refundNote = `Stripe Refund ID: ${refund.id} | Amount: $${refundAmount.toFixed(2)} | Date: ${new Date().toISOString()}`
    const updatedNotes = order.notes ? `${order.notes}\n\n${refundNote}` : refundNote

    // Check if the orders table has a metadata column
    const { data: tableInfo, error: tableError } = await supabase
      .from("information_schema.columns")
      .select("column_name")
      .eq("table_name", "orders")
      .eq("column_name", "metadata")

    const hasMetadataColumn = tableInfo && tableInfo.length > 0

    // Create update object without metadata if the column doesn't exist
    const updateObject = {
      refunded_amount: totalRefunded,
      refund_status: isFullRefund ? "full_refund" : "partial_refund",
      status: isFullRefund ? "refunded" : "partially_refunded",
      updated_at: new Date().toISOString(),
      notes: updatedNotes,
    }

    // Only add metadata if the column exists
    if (hasMetadataColumn) {
      updateObject.metadata = metadata
    }

    // Update the order in the database
    const { error: updateError } = await supabase.from("orders").update(updateObject).eq("id", orderId)

    if (updateError) {
      console.error("Error updating order refund status:", updateError)
      // We still return success since the Stripe refund was processed
      return NextResponse.json({
        success: true,
        warning: "Refund processed but order update failed",
        refund: {
          id: refund.id,
          amount: refundAmount,
          status: refund.status,
        },
      })
    }

    // Send email notification to customer if we have their email
    if (order.customer_email) {
      try {
        const emailResponse = await fetch(new URL("/api/send-refund-email", req.url).toString(), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            customerEmail: order.customer_email,
            customerName: order.customer_name,
            orderId: orderId,
            orderNumber: order.order_number || `ORD-${orderId.substring(0, 8).toUpperCase()}`,
            refundAmount: refundAmount,
            isFullRefund: isFullRefund,
            orderTotal: order.total_amount,
            refundId: refund.id,
          }),
        })

        if (!emailResponse.ok) {
          console.error("Failed to send refund email:", await emailResponse.text())
        }
      } catch (emailError) {
        console.error("Error sending refund email notification:", emailError)
        // Don't fail the refund process if email sending fails
      }
    }

    // Also send notification to admin
    try {
      await fetch(new URL("/api/admin/notify", req.url).toString(), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "refund_processed",
          orderId: orderId,
          orderNumber: order.order_number || `ORD-${orderId.substring(0, 8).toUpperCase()}`,
          customerEmail: order.customer_email,
          customerName: order.customer_name,
          amount: refundAmount,
          isFullRefund: isFullRefund,
          totalAmount: order.total_amount,
          stripeRefundId: refund.id,
        }),
      })
    } catch (notifyError) {
      console.error("Error sending admin notification:", notifyError)
      // Don't fail the refund process if notification fails
    }

    return NextResponse.json({
      success: true,
      refund: {
        id: refund.id,
        amount: refundAmount,
        status: refund.status,
      },
    })
  } catch (error: any) {
    console.error("Error processing refund:", error)
    return NextResponse.json(
      {
        error: error.message || "Error processing refund",
      },
      { status: 500 },
    )
  }
}
