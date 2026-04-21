import { createServerSupabaseClient } from "@/lib/supabase"

// Get the actual table name and ID field for orders
export async function getOrderTableInfo() {
  try {
    // This is a function to determine the actual table structure
    // For now, we'll hardcode the values based on our understanding
    return {
      tableName: "orders",
      idField: "id",
      success: true,
    }
  } catch (error) {
    console.error("Error getting order table info:", error)
    return {
      tableName: "orders", // fallback
      idField: "id", // fallback
      success: false,
    }
  }
}

// Update an order's status
export async function updateOrderStatus(orderId: string, status: string) {
  try {
    const supabase = createServerSupabaseClient()
    const { tableName, idField } = await getOrderTableInfo()

    const { error } = await supabase
      .from(tableName)
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq(idField, orderId)

    if (error) throw error

    return { success: true }
  } catch (error) {
    console.error("Error updating order status:", error)
    return {
      success: false,
      error: error.message || "Failed to update order status",
    }
  }
}

// Get order by session ID
export async function getOrderBySessionId(sessionId: string) {
  try {
    const supabase = createServerSupabaseClient()

    // First try to get the order
    const { data, error } = await supabase.from("orders").select("*").eq("stripe_session_id", sessionId).maybeSingle()

    if (error) throw error

    if (!data) {
      return { success: false, error: "Order not found" }
    }

    // Get order items
    const { data: orderItems, error: itemsError } = await supabase
      .from("order_items")
      .select("*")
      .eq("order_id", data.id)

    if (itemsError) throw itemsError

    return {
      success: true,
      order: {
        ...data,
        order_items: orderItems || [],
      },
    }
  } catch (error) {
    console.error("Error getting order by session ID:", error)
    return {
      success: false,
      error: error.message || "Failed to get order by session ID",
    }
  }
}
