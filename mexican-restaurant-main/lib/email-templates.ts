import { formatCurrency } from "./utils"

// Refund email template
export function getRefundEmailTemplate(
  customerName: string,
  orderId: string,
  refundAmount: number,
  orderTotal: number,
  isFullRefund: boolean,
  orderNumber?: string,
): string {
  const formattedRefundAmount = formatCurrency(refundAmount)
  const formattedOrderTotal = formatCurrency(orderTotal)
  const displayOrderId = orderNumber || `ORD-${orderId.substring(0, 8).toUpperCase()}`

  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #FF4D00; padding: 20px; text-align: center;">
        <h1 style="color: #FFFFFF; margin: 0;">El Fogón Veracruzano</h1>
      </div>
      
      <div style="padding: 20px; border: 1px solid #ddd; border-top: none;">
        <h2>Refund Confirmation</h2>
        
        <p>Dear ${customerName || "Valued Customer"},</p>
        
        <p>We're writing to confirm that we have processed a refund for your order.</p>
        
        <div style="background-color: #f9f9f9; padding: 15px; margin: 15px 0; border-left: 4px solid #FF4D00;">
          <p><strong>Order Number:</strong> ${displayOrderId}</p>
          <p><strong>Refund Amount:</strong> ${formattedRefundAmount}</p>
          <p><strong>Original Order Total:</strong> ${formattedOrderTotal}</p>
          <p><strong>Refund Type:</strong> ${isFullRefund ? "Full Refund" : "Partial Refund"}</p>
        </div>
        
        <p>The refund has been processed through your original payment method. Please note that it may take 5–10 business days for the refund to appear in your account.</p>
        
        <p>If you have any questions about this refund, please don't hesitate to contact us.</p>
        
        <p>Thank you for your understanding.</p>
        
        <p>Warm regards,<br>
        The Team at El Fogón Veracruzano</p>
      </div>
      
      <div style="background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px;">
        <p>© ${new Date().getFullYear()} El Fogón Veracruzano. All rights reserved.</p>
        <p>This is an automated email, please do not reply.</p>
      </div>
    </div>
  `
}

// Order confirmation template
export function orderConfirmationTemplate(order: any): string {
  const orderItems = order.items.map(
    (item) => `
    <tr>
      <td style="padding: 8px; border: 1px solid #ddd;">${item.name}</td>
      <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${item.quantity}</td>
      <td style="padding: 8px; border: 1px solid #ddd; text-align: right;">${item.price}</td>
      <td style="padding: 8px; border: 1px solid #ddd; text-align: right;">${item.total}</td>
    </tr>
  `,
  )

  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background-color: #FF4D00; padding: 20px; text-align: center;">
        <h1 style="color: #FFFFFF; margin: 0;">El Fogón Veracruzano</h1>
      </div>
      
      <div style="padding: 20px; border: 1px solid #ddd; border-top: none;">
        <h2>Order Confirmation</h2>
        
        <p>Dear ${order.customerName || "Valued Customer"},</p>
        
        <p>Thank you for your order! Here are the details:</p>
        
        <div style="background-color: #f9f9f9; padding: 15px; margin: 15px 0; border-left: 4px solid #FF4D00;">
          <p><strong>Order Number:</strong> ${order.orderNumber}</p>
          <p><strong>Order Date:</strong> ${order.date}</p>
          <p><strong>Delivery Method:</strong> ${order.deliveryMethod}</p>
          ${order.deliveryMethod === "delivery" ? `<p><strong>Delivery Address:</strong> ${order.deliveryAddress}</p>` : ""}
        </div>
        
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <thead>
            <tr>
              <th style="padding: 8px; border: 1px solid #ddd; text-align: left;">Item</th>
              <th style="padding: 8px; border: 1px solid #ddd; text-align: center;">Quantity</th>
              <th style="padding: 8px; border: 1px solid #ddd; text-align: right;">Price</th>
              <th style="padding: 8px; border: 1px solid #ddd; text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${orderItems.join("")}
          </tbody>
        </table>
        
        <div style="text-align: right;">
          <p><strong>Subtotal:</strong> ${formatCurrency(Number(order.subtotal))}</p>
          <p><strong>Tax:</strong> ${formatCurrency(Number(order.tax))}</p>
          ${order.deliveryFee !== "0.00" ? `<p><strong>Processing Fee:</strong> ${formatCurrency(Number(order.deliveryFee))}</p>` : ""}
          <p style="font-size: 16px;"><strong>Total:</strong> ${formatCurrency(Number(order.total))}</p>
        </div>
        
        <p>We're now preparing your order and will let you know when it's on its way!</p>
        
        <p>If you have any questions, please don't hesitate to contact us.</p>
        
        <p>Warm regards,<br>
        The Team at El Fogón Veracruzano</p>
      </div>
      
      <div style="background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px;">
        <p>© ${new Date().getFullYear()} El Fogón Veracruzano. All rights reserved.</p>
        <p>This is an automated email, please do not reply.</p>
      </div>
    </div>
  `
}
