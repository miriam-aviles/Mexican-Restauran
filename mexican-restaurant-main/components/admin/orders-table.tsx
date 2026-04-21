"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { createClientSupabaseClient } from "@/lib/supabase"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Eye, Search, RefreshCw, Filter } from "lucide-react"

export function OrdersTable() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [refreshing, setRefreshing] = useState(false)
  const supabase = createClientSupabaseClient()

  const fetchOrders = async () => {
    setRefreshing(true)
    try {
      let query = supabase
        .from("orders")
        .select("*")
        .not("status", "eq", "pending")
        .order("created_at", { ascending: false })

      if (statusFilter !== "all") {
        query = query.eq("status", statusFilter)
      }

      const { data, error } = await query

      if (error) throw error
      setOrders(data || [])
    } catch (error) {
      console.error("Error fetching orders:", error)
    } finally {
      setRefreshing(false)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()

    // Set up an interval to refresh orders every 30 seconds
    const intervalId = setInterval(() => {
      fetchOrders()
    }, 30000)

    return () => {
      clearInterval(intervalId)
    }
  }, [statusFilter])

  // Remove this code that's causing the error:
  // const channel = supabase
  //   .channel("orders_changes")
  //   .on(
  //     "postgres_changes",
  //     {
  //       event: "*",
  //       schema: "public",
  //       table: "orders",
  //     },
  //     () => {
  //       fetchOrders()
  //     },
  //   )
  //   .subscribe()

  // return () => {
  //   supabase.removeChannel(channel)
  // }

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
      case "new":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100"
      case "in_kitchen":
        return "bg-purple-100 text-purple-800 hover:bg-purple-100"
      case "ready":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "delivered":
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
      case "cancelled":
        return "bg-red-100 text-red-800 hover:bg-red-100"
      case "refunded":
        return "bg-red-100 text-red-800 hover:bg-red-100"
      case "partially_refunded":
        return "bg-orange-100 text-orange-800 hover:bg-orange-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    }).format(date)
  }

  const filteredOrders = orders.filter((order) => {
    const searchLower = searchTerm.toLowerCase()
    return (
      (order.order_number && order.order_number.toLowerCase().includes(searchLower)) ||
      (order.customer_name && order.customer_name.toLowerCase().includes(searchLower)) ||
      (order.customer_email && order.customer_email.toLowerCase().includes(searchLower)) ||
      (order.id && order.id.toLowerCase().includes(searchLower))
    )
  })

  // Mobile card view for orders
  const renderMobileOrderCard = (order) => (
    <div key={order.id} className="mb-4 p-4 border rounded-lg bg-white shadow-sm">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-medium">{order.order_number || `#${order.id.substring(0, 8)}`}</h3>
          <p className="text-sm text-gray-500">{formatDate(order.created_at)}</p>
        </div>
        <Badge variant="outline" className={getStatusBadgeColor(order.status)}>
          {order.status?.replace("_", " ")}
        </Badge>
      </div>

      <div className="py-2 border-t border-b my-2">
        <p className="font-medium">{order.customer_name || "Guest"}</p>
        <div className="flex justify-between mt-1">
          <span className="text-sm text-gray-500">Total:</span>
          <span className="text-sm font-medium">${Number(order.total_amount).toFixed(2)}</span>
        </div>
      </div>

      <div className="flex justify-end items-center mt-2">
        <Link href={`/admin/orders/${order.id}`}>
          <Button variant="outline" size="sm" className="flex items-center">
            <Eye className="h-4 w-4 mr-1" />
            View Details
          </Button>
        </Link>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-fogon-orange"></div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-full">
      {/* Search and filters */}
      <div className="p-3 sm:p-4 space-y-3">
        <div className="relative w-full">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search orders..."
            className="pl-8 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter} className="flex-1">
            <SelectTrigger>
              <div className="flex items-center">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Orders</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="in_kitchen">In Kitchen</SelectItem>
              <SelectItem value="ready">Ready</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
              <SelectItem value="refunded">Refunded</SelectItem>
              <SelectItem value="partially_refunded">Partially Refunded</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            onClick={fetchOrders}
            disabled={refreshing}
            className="flex items-center justify-center gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            <span className="sr-only">Refresh</span>
          </Button>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200"></div>

      {filteredOrders.length > 0 ? (
        <>
          {/* Desktop view - Table */}
          <div className="hidden md:block">
            <div className="w-full overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="whitespace-nowrap">Order #</TableHead>
                    <TableHead className="whitespace-nowrap">Date</TableHead>
                    <TableHead className="whitespace-nowrap">Customer</TableHead>
                    <TableHead className="whitespace-nowrap">Total</TableHead>
                    <TableHead className="whitespace-nowrap">Status</TableHead>
                    <TableHead className="text-right whitespace-nowrap">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">
                        {order.order_number || `#${order.id.substring(0, 8)}`}
                      </TableCell>
                      <TableCell className="whitespace-nowrap">{formatDate(order.created_at)}</TableCell>
                      <TableCell>{order.customer_name || "Guest"}</TableCell>
                      <TableCell>${Number(order.total_amount).toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusBadgeColor(order.status)}>
                          {order.status?.replace("_", " ")}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" asChild>
                          <Link href={`/admin/orders/${order.id}`}>
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">View order</span>
                          </Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Mobile view - Cards */}
          <div className="md:hidden p-3">
            <div className="space-y-4">{filteredOrders.map(renderMobileOrderCard)}</div>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-8 text-center px-4">
          <div className="rounded-full bg-muted p-3 mb-4">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <h3 className="text-base font-semibold">No orders found</h3>
          <p className="text-muted-foreground mt-2 text-sm">
            {searchTerm || statusFilter !== "all"
              ? "Try adjusting your search or filter to find what you're looking for."
              : "Orders will appear here when customers place them."}
          </p>
        </div>
      )}
    </div>
  )
}
