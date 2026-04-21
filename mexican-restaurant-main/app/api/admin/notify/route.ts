import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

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

    const data = await req.json()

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

    // Prepare email content based on notification type
    let subject = "El Fogón Veracruzano - Notification"
    let htmlContent = ""

    switch (data.type) {
      case "new_order":
        subject = `New Order Received: ${data.orderNumber}`
        const htmlNewOrder = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background-color: #FF4D00; padding: 20px; text-align: center;">
              <h1 style="color: #FFFFFF; margin: 0;">El Fogón Veracruzano</h1>
            </div>
            
            <div style="padding: 20px; border: 1px solid #ddd; border-top: none;">
              <h2 style="color: #FF4D00;">${subject}</h2>
              
              <div style="background-color: #f9f9f9; padding: 15px; margin: 15px 0; border-left: 4px solid #FF4D00;">
                <p><strong>Order Number:</strong> ${data.orderNumber || `ORD-${data.orderId?.substring(0, 8).toUpperCase()}` || "N/A"}</p>
                ${data.customerName ? `<p><strong>Customer:</strong> ${data.customerName}</p>` : ""}
                ${data.customerEmail ? `<p><strong>Email:</strong> ${data.customerEmail}</p>` : ""}
                ${data.total ? `<p><strong>Total Amount:</strong> $${data.total.toFixed(2)}</p>` : ""}
                ${data.items ? `<p><strong>Items:</strong> ${data.items}</p>` : ""}
              </div>
              
              <div style="text-align: center; margin-top: 20px;">
                <a href="${process.env.NEXT_PUBLIC_BASE_URL || "https://www.elfogonveracruzano.com"}/admin/orders/${data.orderId}" 
                   style="background-color: #FF4D00; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">
                  View Order Details
                </a>
              </div>
            </div>
            
            <div style="background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px;">
              <p>© ${new Date().getFullYear()} El Fogón Veracruzano. All rights reserved.</p>
              <p>This is an automated email, please do not reply.</p>
            </div>
          </div>
        `
        htmlContent = htmlNewOrder
        break

      case "payment_completed":
        subject = `Payment Completed: ${data.orderNumber}`
        const htmlPaymentCompleted = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <div style="background-color: #FF4D00; padding: 20px; text-align: center;">
    <h1 style="color: #FFFFFF; margin: 0;">El Fogón Veracruzano</h1>
  </div>
  
  <div style="padding: 20px; border: 1px solid #ddd; border-top: none;">
    <h2 style="color: #FF4D00;">${subject}</h2>
    
    <div style="background-color: #f9f9f9; padding: 15px; margin: 15px 0; border-left: 4px solid #FF4D00;">
      <p><strong>Order Number:</strong> ${data.orderNumber || `ORD-${data.orderId?.substring(0, 8).toUpperCase()}` || "N/A"}</p>
      ${data.paymentIntentId ? `<p><strong>Payment ID:</strong> ${data.paymentIntentId}</p>` : ""}
      ${data.sessionId ? `<p><strong>Session ID:</strong> ${data.sessionId}</p>` : ""}
      ${data.customerName ? `<p><strong>Customer:</strong> ${data.customerName}</p>` : ""}
      ${data.customerEmail ? `<p><strong>Email:</strong> ${data.customerEmail}</p>` : ""}
      ${data.total ? `<p><strong>Total Amount:</strong> $${data.total.toFixed(2)}</p>` : ""}
      ${data.items ? `<p><strong>Items:</strong> ${data.items}</p>` : ""}
      ${data.amount ? `<p><strong>Refund Amount:</strong> $${data.amount.toFixed(2)}</p>` : ""}
    </div>
    
    <div style="text-align: center; margin-top: 20px;">
      <a href="${process.env.NEXT_PUBLIC_BASE_URL || "https://www.elfogonveracruzano.com"}/admin/orders/${data.orderId}" 
         style="background-color: #FF4D00; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">
        View Order Details
      </a>
    </div>
  </div>
  
  <div style="background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px;">
    <p>© ${new Date().getFullYear()} El Fogón Veracruzano. All rights reserved.</p>
    <p>This is an automated email, please do not reply.</p>
  </div>
</div>
`
        htmlContent = htmlPaymentCompleted
        break

      case "payment_failed":
        subject = `Payment Failed: ${data.orderNumber}`
        const htmlPaymentFailed = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <div style="background-color: #FF4D00; padding: 20px; text-align: center;">
    <h1 style="color: #FFFFFF; margin: 0;">El Fogón Veracruzano</h1>
  </div>
  
  <div style="padding: 20px; border: 1px solid #ddd; border-top: none;">
    <h2 style="color: #FF4D00;">${subject}</h2>
    
    <div style="background-color: #f9f9f9; padding: 15px; margin: 15px 0; border-left: 4px solid #FF4D00;">
      <p><strong>Order Number:</strong> ${data.orderNumber || `ORD-${data.orderId?.substring(0, 8).toUpperCase()}` || "N/A"}</p>
      ${data.paymentIntentId ? `<p><strong>Payment ID:</strong> ${data.paymentIntentId}</p>` : ""}
      ${data.customerName ? `<p><strong>Customer:</strong> ${data.customerName}</p>` : ""}
      ${data.customerEmail ? `<p><strong>Email:</strong> ${data.customerEmail}</p>` : ""}
    </div>
    
    <div style="text-align: center; margin-top: 20px;">
      <a href="${process.env.NEXT_PUBLIC_BASE_URL || "https://www.elfogonveracruzano.com"}/admin/orders/${data.orderId}" 
         style="background-color: #FF4D00; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">
        View Order Details
      </a>
    </div>
  </div>
  
  <div style="background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px;">
    <p>© ${new Date().getFullYear()} El Fogón Veracruzano. All rights reserved.</p>
    <p>This is an automated email, please do not reply.</p>
  </div>
</div>
`
        htmlContent = htmlPaymentFailed
        break

      case "refund_processed":
        subject = `Refund Processed: ${data.orderNumber}`
        const htmlRefundProcessed = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <div style="background-color: #FF4D00; padding: 20px; text-align: center;">
    <h1 style="color: #FFFFFF; margin: 0;">El Fogón Veracruzano</h1>
  </div>
  
  <div style="padding: 20px; border: 1px solid #ddd; border-top: none;">
    <h2 style="color: #FF4D00;">${subject}</h2>
    
    <div style="background-color: #f9f9f9; padding: 15px; margin: 15px 0; border-left: 4px solid #FF4D00;">
      <p><strong>Order Number:</strong> ${data.orderNumber || `ORD-${data.orderId?.substring(0, 8).toUpperCase()}` || "N/A"}</p>
      ${data.customerName ? `<p><strong>Customer:</strong> ${data.customerName}</p>` : ""}
      ${data.customerEmail ? `<p><strong>Email:</strong> ${data.customerEmail}</p>` : ""}
      ${data.amount ? `<p><strong>Refund Amount:</strong> $${data.amount.toFixed(2)}</p>` : ""}
      ${data.isFullRefund ? `<p><strong>Refund Type:</strong> Full Refund</p>` : `<p><strong>Refund Type:</strong> Partial Refund</p>`}
    </div>
    
    <div style="text-align: center; margin-top: 20px;">
      <a href="${process.env.NEXT_PUBLIC_BASE_URL || "https://www.elfogonveracruzano.com"}/admin/orders/${data.orderId}" 
         style="background-color: #FF4D00; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">
        View Order Details
      </a>
    </div>
  </div>
  
  <div style="background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px;">
    <p>© ${new Date().getFullYear()} El Fogón Veracruzano. All rights reserved.</p>
    <p>This is an automated email, please do not reply.</p>
  </div>
</div>
`
        htmlContent = htmlRefundProcessed
        break

      default:
        const htmlDefault = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <div style="background-color: #FF4D00; padding: 20px; text-align: center;">
    <h1 style="color: #FFFFFF; margin: 0;">El Fogón Veracruzano</h1>
  </div>
  
  <div style="padding: 20px; border: 1px solid #ddd; border-top: none;">
    <h2 style="color: #FF4D00;">Notification</h2>
    
    <div style="background-color: #f9f9f9; padding: 15px; margin: 15px 0; border-left: 4px solid #FF4D00;">
      <pre>${JSON.stringify(data, null, 2)}</pre>
    </div>
  </div>
  
  <div style="background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px;">
    <p>© ${new Date().getFullYear()} El Fogón Veracruzano. All rights reserved.</p>
    <p>This is an automated email, please do not reply.</p>
  </div>
</div>
`
        htmlContent = htmlDefault
    }

    // Send the email to admin
    const info = await transporter.sendMail({
      from: `"El Fogón Veracruzano" <${process.env.EMAIL_FROM}>`,
      to: "info@elfogonveracruzano.com",
      subject: subject,
      html: htmlContent,
    })

    console.log("Admin notification email sent:", info.messageId)
    return NextResponse.json({ success: true, messageId: info.messageId })
  } catch (error: any) {
    console.error("Error sending admin notification:", error)
    return NextResponse.json({ error: error.message || "Failed to send notification" }, { status: 500 })
  }
}
