import { type NextRequest, NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"
import { orderConfirmationTemplate } from "@/lib/email-templates"
import nodemailer from "nodemailer"

export async function POST(req: NextRequest) {
  try {
    // Initialize email server check
    if (!process.env.EMAIL_SERVER_USER || !process.env.EMAIL_SERVER_PASSWORD) {
      console.error("Email server configuration missing")
      return NextResponse.json({ success: false, error: "Email server configuration missing" }, { status: 500 })
    }

    // Initialize Supabase client
    const supabase = createServerSupabaseClient()

    // Get request body
    const body = await req.json()
    const { orderId, customerEmail, sessionId } = body

    console.log("Email request received for:", { orderId, sessionId, customerEmail })

    // If we don't have either orderId or sessionId, return an error
    if (!sessionId && !orderId) {
      return NextResponse.json({ success: false, error: "Missing orderId or sessionId" }, { status: 400 })
    }

    // Check if we've already sent an email for this session or order
    if (sessionId) {
      const { data: emailLog } = await supabase
        .from("email_logs")
        .select("id")
        .eq("session_id", sessionId)
        .maybeSingle()

      if (emailLog) {
        console.log("Email already sent for session:", sessionId)
        return NextResponse.json({ success: true, alreadySent: true, message: "Email already sent" })
      }
    } else if (orderId) {
      const { data: emailLog } = await supabase.from("email_logs").select("id").eq("order_id", orderId).maybeSingle()

      if (emailLog) {
        console.log("Email already sent for order:", orderId)
        return NextResponse.json({ success: true, alreadySent: true, message: "Email already sent" })
      }
    }

    // Fetch the order
    let order
    if (sessionId) {
      const { data, error } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .eq("stripe_session_id", sessionId)
        .single()

      if (error || !data) {
        console.error("Error fetching order by session ID:", error)
        return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 })
      }

      order = data
    } else if (orderId) {
      const { data, error } = await supabase.from("orders").select("*, order_items(*)").eq("id", orderId).single()

      if (error || !data) {
        console.error("Error fetching order:", error)
        return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 })
      }

      order = data
    }

    // Use customer email from request or from order
    const emailTo = customerEmail || order.customer_email

    if (!emailTo) {
      console.error("Customer email not found")
      return NextResponse.json({ success: false, error: "Customer email not found" }, { status: 400 })
    }

    console.log("Preparing to send email to:", emailTo)

    // Format order items for email
    const orderItems = order.order_items.map((item: any) => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      total: (item.price * item.quantity).toFixed(2),
    }))

    // Format order for email template
    const formattedOrder = {
      id: order.id,
      orderNumber: order.order_number || `ORD-${order.id.substring(0, 8).toUpperCase()}`,
      customerName: order.customer_name,
      date: new Date(order.created_at).toLocaleString(),
      status: order.status,
      items: orderItems,
      subtotal: order.subtotal ? order.subtotal.toFixed(2) : "0.00",
      tax: order.tax ? order.tax.toFixed(2) : "0.00",
      deliveryFee: order.delivery_fee ? order.delivery_fee.toFixed(2) : "0.00",
      total: order.total_amount.toFixed(2),
      deliveryMethod: order.delivery_method,
      deliveryAddress: order.delivery_address || "Pickup at restaurant",
    }

    // Send email using nodemailer
    try {
      console.log("Setting up email transport with Zoho")

      // Create a nodemailer transporter specifically for Zoho Mail
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_SERVER_HOST || "smtp.zoho.com",
        port: Number.parseInt(process.env.EMAIL_SERVER_PORT || "465"),
        secure: process.env.EMAIL_SERVER_SECURE === "true" || true, // Use SSL for Zoho
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
        debug: true, // Enable debug output
      })

      // Generate HTML email content
      const htmlContent = orderConfirmationTemplate(formattedOrder)

      const mailOptions = {
        from: process.env.EMAIL_FROM || `"El Fogón Veracruzano" <${process.env.EMAIL_SERVER_USER}>`,
        to: emailTo,
        subject: `Order Confirmation #${formattedOrder.orderNumber}`,
        html: htmlContent,
      }

      console.log("Sending email with options:", {
        from: mailOptions.from,
        to: mailOptions.to,
        subject: mailOptions.subject,
      })

      // Send the email
      const info = await transporter.sendMail(mailOptions)

      console.log("Email sent successfully:", info.messageId)

      // Log the email in the database to prevent duplicates
      await supabase.from("email_logs").insert({
        order_id: order.id,
        session_id: order.stripe_session_id,
        email_type: "order_confirmation",
        recipient: emailTo,
        sent_at: new Date().toISOString(),
        message_id: info.messageId,
      })

      return NextResponse.json({ success: true, messageId: info.messageId })
    } catch (emailError: any) {
      console.error("Error sending email:", emailError)
      return NextResponse.json(
        { success: false, error: `Failed to send email: ${emailError.message}` },
        { status: 500 },
      )
    }
  } catch (error: any) {
    console.error("Error in send-order-email API:", error)
    return NextResponse.json({ success: false, error: error.message }, { status: 500 })
  }
}
