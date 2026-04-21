import { type NextRequest, NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"
import { PDFDocument, StandardFonts, rgb } from "pdf-lib"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url)
    const orderId = url.searchParams.get("orderId")

    if (!orderId) {
      return NextResponse.json({ error: "Order ID is required" }, { status: 400 })
    }

    // Create a Supabase client with admin privileges for this specific endpoint
    const supabase = createServerSupabaseClient()

    // Fetch order details
    const { data: order, error } = await supabase.from("orders").select("*").eq("id", orderId).single()

    if (error || !order) {
      console.error("Error fetching order:", error)
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    // Fetch order items
    const { data: items, error: itemsError } = await supabase.from("order_items").select("*").eq("order_id", orderId)

    if (itemsError) {
      console.error("Error fetching order items:", itemsError)
      return NextResponse.json({ error: "Error fetching order items" }, { status: 500 })
    }

    // Create a PDF document
    const pdfDoc = await PDFDocument.create()
    const page = pdfDoc.addPage([612, 792]) // Letter size
    const { height } = page.getSize()

    // Load fonts
    const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
    const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica)

    // Format currency
    const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount)
    }

    // Format date
    const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    }

    let yPosition = height - 50

    // Header
    page.drawText("El Fogon Veracruzano", {
      x: 50,
      y: yPosition,
      size: 24,
      font: helveticaBold,
      color: rgb(0.85, 0.25, 0),
    })
    yPosition -= 20

    page.drawText("123 Main Street, Anytown, CA 12345", {
      x: 50,
      y: yPosition,
      size: 10,
      font: helvetica,
      color: rgb(0.3, 0.3, 0.3),
    })
    yPosition -= 14

    page.drawText("Phone: (123) 456-7890 | Email: info@elfogonveracruzano.com", {
      x: 50,
      y: yPosition,
      size: 10,
      font: helvetica,
      color: rgb(0.3, 0.3, 0.3),
    })
    yPosition -= 40

    // Receipt title
    page.drawText("ORDER RECEIPT", {
      x: 50,
      y: yPosition,
      size: 18,
      font: helveticaBold,
      color: rgb(0, 0, 0),
    })
    yPosition -= 30

    // Order details
    const orderDetails = [
      `Order ID: ${order.id}`,
      `Date: ${formatDate(order.created_at)}`,
      `Customer: ${order.customer_name}`,
      `Email: ${order.customer_email}`,
      `Phone: ${order.customer_phone || "N/A"}`,
      order.delivery_method === "delivery" ? `Delivery Address: ${order.delivery_address}` : "Pickup Order",
    ]

    for (const detail of orderDetails) {
      page.drawText(detail, {
        x: 50,
        y: yPosition,
        size: 11,
        font: helvetica,
        color: rgb(0, 0, 0),
      })
      yPosition -= 16
    }
    yPosition -= 20

    // Items header
    page.drawText("Order Items", {
      x: 50,
      y: yPosition,
      size: 14,
      font: helveticaBold,
      color: rgb(0, 0, 0),
    })
    yPosition -= 20

    // Table header
    page.drawText("Item", { x: 50, y: yPosition, size: 10, font: helveticaBold, color: rgb(0.3, 0.3, 0.3) })
    page.drawText("Qty", { x: 350, y: yPosition, size: 10, font: helveticaBold, color: rgb(0.3, 0.3, 0.3) })
    page.drawText("Price", { x: 400, y: yPosition, size: 10, font: helveticaBold, color: rgb(0.3, 0.3, 0.3) })
    page.drawText("Total", { x: 480, y: yPosition, size: 10, font: helveticaBold, color: rgb(0.3, 0.3, 0.3) })
    yPosition -= 5

    // Draw line
    page.drawLine({
      start: { x: 50, y: yPosition },
      end: { x: 550, y: yPosition },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    })
    yPosition -= 15

    // Table rows
    for (const item of items || []) {
      const itemName = item.name.length > 40 ? item.name.substring(0, 40) + "..." : item.name
      page.drawText(itemName, { x: 50, y: yPosition, size: 10, font: helvetica, color: rgb(0, 0, 0) })
      page.drawText(item.quantity.toString(), { x: 350, y: yPosition, size: 10, font: helvetica, color: rgb(0, 0, 0) })
      page.drawText(formatCurrency(item.price / item.quantity), {
        x: 400,
        y: yPosition,
        size: 10,
        font: helvetica,
        color: rgb(0, 0, 0),
      })
      page.drawText(formatCurrency(item.price), { x: 480, y: yPosition, size: 10, font: helvetica, color: rgb(0, 0, 0) })
      yPosition -= 18
    }

    // Draw line
    yPosition -= 5
    page.drawLine({
      start: { x: 50, y: yPosition },
      end: { x: 550, y: yPosition },
      thickness: 1,
      color: rgb(0.8, 0.8, 0.8),
    })
    yPosition -= 20

    // Totals
    page.drawText("Subtotal:", { x: 400, y: yPosition, size: 11, font: helvetica, color: rgb(0, 0, 0) })
    page.drawText(formatCurrency(order.subtotal), { x: 480, y: yPosition, size: 11, font: helvetica, color: rgb(0, 0, 0) })
    yPosition -= 16

    page.drawText("Tax:", { x: 400, y: yPosition, size: 11, font: helvetica, color: rgb(0, 0, 0) })
    page.drawText(formatCurrency(order.tax), { x: 480, y: yPosition, size: 11, font: helvetica, color: rgb(0, 0, 0) })
    yPosition -= 16

    if (order.delivery_fee > 0) {
      page.drawText("Delivery Fee:", { x: 400, y: yPosition, size: 11, font: helvetica, color: rgb(0, 0, 0) })
      page.drawText(formatCurrency(order.delivery_fee), {
        x: 480,
        y: yPosition,
        size: 11,
        font: helvetica,
        color: rgb(0, 0, 0),
      })
      yPosition -= 16
    }

    yPosition -= 5
    page.drawText("Total:", { x: 400, y: yPosition, size: 14, font: helveticaBold, color: rgb(0.85, 0.25, 0) })
    page.drawText(formatCurrency(order.total_amount), {
      x: 480,
      y: yPosition,
      size: 14,
      font: helveticaBold,
      color: rgb(0.85, 0.25, 0),
    })
    yPosition -= 40

    // Footer
    page.drawText("Thank you for your order!", {
      x: 50,
      y: yPosition,
      size: 12,
      font: helveticaBold,
      color: rgb(0.3, 0.3, 0.3),
    })
    yPosition -= 16
    page.drawText("We appreciate your business.", {
      x: 50,
      y: yPosition,
      size: 10,
      font: helvetica,
      color: rgb(0.5, 0.5, 0.5),
    })

    // Generate PDF bytes
    const pdfBytes = await pdfDoc.save()

    // Return the PDF
    return new NextResponse(pdfBytes, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="receipt-${orderId}.pdf"`,
      },
    })
  } catch (error: any) {
    console.error("Error generating receipt:", error)
    return NextResponse.json({ error: "Error generating receipt" }, { status: 500 })
  }
}
