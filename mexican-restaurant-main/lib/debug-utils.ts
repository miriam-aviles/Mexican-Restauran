export function logOrderDetails(order: any) {
  if (!order) {
    console.log("Order is null or undefined")
    return
  }

  try {
    console.log("Order ID:", order.id)
    console.log("Customer:", order.customer_name)
    console.log("Status:", order.status)
    console.log("Created at:", order.created_at)
    console.log("Stripe session ID:", order.stripe_session_id)

    if (order.order_items && Array.isArray(order.order_items)) {
      console.log("Order items:", order.order_items.length)
      order.order_items.forEach((item: any, index: number) => {
        console.log(`Item ${index + 1}:`, item.menu_item?.name || "Unknown", `(${item.quantity})`)
      })
    } else {
      console.log("No order items or invalid format")
    }
  } catch (error) {
    console.error("Error logging order details:", error)
  }
}
