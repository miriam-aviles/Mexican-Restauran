"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Eye, Download } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { Card, CardContent } from "@/components/ui/card"

interface RefundedOrdersTableProps {
  refundType: "all" | "full" | "partial"
  limit?: number
}

export function RefundedOrdersTable({ refundType = "all", limit = 50 }: RefundedOrdersTableProps) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchRefundedOrders()
  }, [refundType])

  const fetchRefundedOrders = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/orders/refunded?type=${refundType}&limit=${limit}`)

      if (!response.ok) {
        throw new Error("Failed to fetch refunded orders")
      }

      const data = await response.json()
      setOrders(data.orders || [])
    } catch (error) {
      console.error("Error fetching refunded orders:", error)
      toast({
        title: "Error",
        description: "Failed to load refunded orders",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    }).format(date)
  }

  const getRefundStatusBadge = (status) => {
    if (status === "full" || status === "full_refund") {
      return (
        <Badge variant="outline" className="bg-red-100 text-red-800 hover:bg-red-100">
          Full Refund
        </Badge>
      )
    } else if (status === "partial" || status === "partial_refund") {
      return (
        <Badge variant="outline" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          Partial Refund
        </Badge>
      )
    }
    return <Badge variant="outline">Unknown</Badge>
  }

  // Mobile card view for refunded orders
  const renderMobileOrderCard = (order) => (
    <div key={order.id} className="mb-4 p-4 border rounded-lg bg-white shadow-sm">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-medium">#{order.id.substring(0, 8)}</h3>
          <p className="text-sm text-gray-500">{formatDate(order.created_at)}</p>
        </div>
        {getRefundStatusBadge(
          order.refund_status ||
            (Number(order.refunded_amount) >= Number(order.total_amount) ? "full_refund" : "partial_refund"),
        )}
      </div>

      <div className="py-2 border-t border-b my-2">
        <p className="font-medium">{order.customer_name}</p>
        <div className="flex justify-between mt-1">
          <span className="text-sm text-gray-500">Original: ${Number(order.total_amount).toFixed(2)}</span>
          <span className="text-sm font-medium text-red-600">
            Refunded: ${Number(order.refunded_amount).toFixed(2)}
          </span>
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
      <div className="w-full">
        <div className="rounded-md border">
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Original Amount</TableHead>
                  <TableHead>Refunded Amount</TableHead>
                  <TableHead>Refund Type</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array(5)
                  .fill(0)
                  .map((_, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <Skeleton className="h-4 w-[80px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[120px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[100px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[80px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[80px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[80px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[60px]" />
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile loading skeleton */}
          <div className="md:hidden">
            {Array(3)
              .fill(0)
              .map((_, index) => (
                <div key={index} className="p-4 border-b last:border-b-0">
                  <div className="flex justify-between mb-2">
                    <Skeleton className="h-5 w-[100px]" />
                    <Skeleton className="h-5 w-[80px]" />
                  </div>
                  <Skeleton className="h-4 w-full my-2" />
                  <div className="flex justify-between mt-2">
                    <Skeleton className="h-8 w-[80px]" />
                    <Skeleton className="h-8 w-[100px]" />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center p-6">
          <div className="rounded-full bg-gray-100 p-3 mb-4">
            <Download className="h-6 w-6 text-gray-500" />
          </div>
          <h3 className="text-lg font-medium">No refunded orders found</h3>
          <p className="text-sm text-gray-500 text-center mt-1">
            {refundType === "all"
              ? "There are no refunded orders yet."
              : refundType === "full"
                ? "There are no fully refunded orders yet."
                : "There are no partially refunded orders yet."}
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="w-full">
      {/* Desktop view */}
      <div className="hidden md:block rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Original Amount</TableHead>
              <TableHead>Refunded Amount</TableHead>
              <TableHead>Refund Type</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">#{order.id.substring(0, 8)}</TableCell>
                <TableCell>{order.customer_name}</TableCell>
                <TableCell>{formatDate(order.created_at)}</TableCell>
                <TableCell>${Number(order.total_amount).toFixed(2)}</TableCell>
                <TableCell className="text-red-600 font-medium">${Number(order.refunded_amount).toFixed(2)}</TableCell>
                <TableCell>
                  {getRefundStatusBadge(
                    order.refund_status ||
                      (Number(order.refunded_amount) >= Number(order.total_amount) ? "full_refund" : "partial_refund"),
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Link href={`/admin/orders/${order.id}`}>
                    <Button variant="ghost" size="sm" className="flex items-center ml-auto">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile view */}
      <div className="md:hidden">
        <div className="space-y-4">{orders.map(renderMobileOrderCard)}</div>
      </div>
    </div>
  )
}
