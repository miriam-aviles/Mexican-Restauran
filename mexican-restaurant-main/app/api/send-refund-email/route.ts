import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { getRefundEmailTemplate } from "@/lib/email-templates"

export async function POST(req: NextRequest) {
  try {
    // Check if email configuration is available
    if (
      !process.env.EMAIL_SERVER_HOST ||
      !process.env.EMAIL_SERVER_PORT ||
      !process.env.EMAIL_SERVER_USER ||
      !process.env.EMAIL_SERVER_PASSWORD ||
      !process.env.EMAIL_FROM
    ) {
      console.error("Email configuration is incomplete")
      return NextResponse.json({ error: "Email configuration is incomplete" }, { status: 500 })
    }

    const { customerEmail, customerName, orderId, orderNumber, refundAmount, isFullRefund, orderTotal } =
      await req.json()

    if (!customerEmail || !orderId || !refundAmount) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Create email transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_SERVER_HOST,
      port: Number.parseInt(process.env.EMAIL_SERVER_PORT),
      secure: process.env.EMAIL_SERVER_SECURE === "true",
      auth: {
        user: process.env.EMAIL_SERVER_USER,
        pass: process.env.EMAIL_SERVER_PASSWORD,
      },
    })

    // Create email content
    const emailSubject = `Your Refund for ${orderNumber || `Order #${orderId.substring(0, 8).toUpperCase()}`} - El Fogón Veracruzano`

    // Get the email HTML template
    const emailHtml = getRefundEmailTemplate(
      customerName || "Valued Customer",
      orderId,
      refundAmount,
      orderTotal,
      isFullRefund,
      orderNumber,
    )

    // Send the email
    const info = await transporter.sendMail({
      from: `"El Fogón Veracruzano" <${process.env.EMAIL_FROM}>`,
      to: customerEmail,
      subject: emailSubject,
      html: emailHtml,
    })

    console.log("Refund email sent:", info.messageId)
    return NextResponse.json({ success: true, messageId: info.messageId })
  } catch (error: any) {
    console.error("Error sending refund email:", error)
    return NextResponse.json({ error: error.message || "Failed to send email" }, { status: 500 })
  }
}
