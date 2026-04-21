import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function GET(req: NextRequest) {
  try {
    // Check if email configuration exists
    if (!process.env.EMAIL_SERVER_USER || !process.env.EMAIL_SERVER_PASSWORD) {
      return NextResponse.json({ success: false, error: "Email server configuration missing" }, { status: 500 })
    }

    // Create a test account if we're in development
    let testAccount
    let transporter

    console.log("Setting up email transport")

    // Create a nodemailer transporter for Zoho
    transporter = nodemailer.createTransport({
      host: process.env.EMAIL_SERVER_HOST || "smtp.zoho.com",
      port: Number.parseInt(process.env.EMAIL_SERVER_PORT || "465"),
      secure: process.env.EMAIL_SERVER_SECURE === "true" || true, // Use SSL for Zoho
      auth: {
        user: process.env.EMAIL_SERVER_USER,
        pass: process.env.EMAIL_SERVER_PASSWORD,
      },
      debug: true, // Enable debug output
    })

    // Verify the connection
    await transporter.verify()
    console.log("SMTP connection verified successfully")

    // Send a test email
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || `"Test" <${process.env.EMAIL_SERVER_USER}>`,
      to: process.env.EMAIL_SERVER_USER, // Send to yourself for testing
      subject: "Test Email from El Fogón Veracruzano",
      text: "This is a test email to verify the email configuration.",
      html: "<b>This is a test email to verify the email configuration.</b>",
    })

    console.log("Test email sent:", info.messageId)

    return NextResponse.json({
      success: true,
      message: "Test email sent successfully",
      messageId: info.messageId,
      previewURL: nodemailer.getTestMessageUrl(info),
    })
  } catch (error: any) {
    console.error("Error sending test email:", error)
    return NextResponse.json({ success: false, error: error.message, stack: error.stack }, { status: 500 })
  }
}
