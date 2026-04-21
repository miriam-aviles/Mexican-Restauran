"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { RefreshCw, CheckCircle } from "lucide-react"
import { createClientSupabaseClient } from "@/lib/supabase"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function KitchenPage() {
  const [refreshing, setRefreshing] = useState(false)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const supabase = createClientSupabaseClient()

  const fetchOrders = async () => {
    setRefreshing(true)
    try {
      // Fetch orders that are new or in_kitchen status
      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .in("status", ["new", "in_kitchen"])
        .order("created_at", { ascending: false })

      if (error) throw error
      setOrders(data || [])
    } catch (error) {
      console.error("Error fetching kitchen orders:", error)
    } finally {
      setRefreshing(false)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()

    // Set up real-time subscription for new orders
    const subscription = supabase
      .channel("orders_channel")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "orders",
          filter: "status=in:new,in_kitchen",
        },
        () => {
          fetchOrders()
        },
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const updateOrderStatus = async (orderId, status) => {
    try {
      const response = await fetch("/api/orders/update-status", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId,
          status,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to update order status")
      }

      // Refresh orders after status update
      fetchOrders()
    } catch (error) {
      console.error("Error updating order status:", error)
    }
  }

  // Helper function to parse items
  const parseItems = (items) => {
    if (!items) return []
    if (typeof items === "object") return items
    try {
      return JSON.parse(items)
    } catch (error) {
      console.error("Error parsing items:", error)
      return []
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Kitchen View</h2>
        <Button variant="outline" onClick={fetchOrders} disabled={refreshing} className="flex items-center gap-2">
          <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
          {refreshing ? "Refreshing..." : "Refresh Orders"}
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-fogon-orange"></div>
        </div>
      ) : orders.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {orders.map((order) => (
            <Card key={order.id} className="overflow-hidden">
              <CardHeader className="bg-fogon-orange text-white">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg">
                    {order.order_number || `Order #${order.id.substring(0, 8)}`}
                  </CardTitle>
                  <Badge variant="outline" className="bg-white text-fogon-orange">
                    {order.status === "new" ? "New" : "In Kitchen"}
                  </Badge>
                </div>
                <div className="text-sm opacity-90">
                  {new Date(order.created_at).toLocaleTimeString()} - {order.delivery_method}
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="font-medium">Items:</div>
                  <ul className="space-y-2">
                    {parseItems(order.items).map((item, index) => (
                      <li key={index} className="flex justify-between">
                        <span>
                          {item.quantity}x {item.name}
                        </span>
                        <span>${Number(item.price).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t pt-2 mt-4">
                    <div className="flex justify-between font-medium">
                      <span>Total:</span>
                      <span>${Number(order.total_amount).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    {order.status === "new" && (
                      <Button
                        className="flex-1 bg-fogon-orange hover:bg-fogon-orangeDark text-white"
                        onClick={() => updateOrderStatus(order.id, "in_kitchen")}
                      >
                        Start Preparing
                      </Button>
                    )}
                    {order.status === "in_kitchen" && (
                      <Button
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => updateOrderStatus(order.id, "ready")}
                      >
                        Mark as Ready
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="col-span-full flex flex-col items-center justify-center h-[400px]">
          <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
          <h3 className="text-xl font-bold">All caught up!</h3>
          <p className="text-muted-foreground">No pending orders in the kitchen.</p>
          <p className="text-sm text-muted-foreground mt-2">New orders will appear here when customers place them.</p>
        </div>
      )}
    </div>
  )
}
