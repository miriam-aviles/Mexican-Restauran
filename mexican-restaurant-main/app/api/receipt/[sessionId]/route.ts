import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { sessionId: string } }) {
  try {
    const sessionId = params.sessionId

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID is required" }, { status: 400 })
    }

    // Generate a simple HTML receipt
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Order Receipt - El Fogón Veracruzano</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
          .receipt { max-width: 800px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; }
          .header { text-align: center; margin-bottom: 20px; }
          .logo { font-size: 24px; font-weight: bold; }
          .info { margin-bottom: 20px; }
          .footer { margin-top: 30px; text-align: center; font-size: 14px; color: #666; }
        </style>
      </head>
      <body>
        <div class="receipt">
          <div class="header">
            <div class="logo">El Fogón Veracruzano</div>
            <div>Authentic Mexican Cuisine</div>
            <div>123 Main Street, Anytown, USA</div>
            <div>(123) 456-7890</div>
          </div>
          
          <div class="info">
            <h2>Order Receipt</h2>
            <p><strong>Order Reference:</strong> ${sessionId.substring(0, 8)}</p>
            <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>Status:</strong> Processing</p>
          </div>
          
          <div class="info">
            <p>Thank you for your order! A detailed receipt has been sent to your email.</p>
            <p>If you have any questions about your order, please contact us at info@elfogonveracruzano.com</p>
          </div>
          
          <div class="footer">
            <p>Thank you for your business!</p>
          </div>
        </div>
      </body>
      </html>
    `

    return new NextResponse(html, {
      headers: {
        "Content-Type": "text/html",
      },
    })
  } catch (error) {
    console.error("Error generating receipt:", error)
    return NextResponse.json({ error: "Error generating receipt" }, { status: 500 })
  }
}
