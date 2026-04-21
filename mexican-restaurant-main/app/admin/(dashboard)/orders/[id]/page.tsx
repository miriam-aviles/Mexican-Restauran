"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { createClientSupabaseClient } from "@/lib/supabase"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/use-toast"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Printer, RefreshCcw, AlertTriangle, Info } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function OrderDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState("")
  const [saving, setSaving] = useState(false)
  const supabase = createClientSupabaseClient()
  const orderId = params.id
  const [refundAmount, setRefundAmount] = useState("")
  const [processingRefund, setProcessingRefund] = useState(false)
  const [refundReason, setRefundReason] = useState("requested_by_customer")
  const [orderSource, setOrderSource] = useState("order_details")

  useEffect(() => {
    fetchOrderDetails()
  }, [orderId])

  const fetchOrderDetails = async () => {
    try {
      setLoading(true)

      // First try to get from order_details view
      const { data, error } = await supabase.from("order_details").select("*").eq("id", orderId).single()

      if (error) {
        console.log("Order not found in order_details, trying orders table...")

        // If not found in order_details, try the orders table directly
        const { data: orderData, error: orderError } = await supabase
          .from("orders")
          .select("*")
          .eq("id", orderId)
          .single()

        if (orderError) {
          throw new Error("Order not found in either table")
        }

        setOrder(orderData)
        setStatus(orderData.status || "")
        setOrderSource("orders")

        // Fetch items separately from order_items table
        await fetchOrderItems(orderData.id)
      } else {
        setOrder(data)
        setStatus(data.status || "")
        setOrderSource("order_details")

        // If items field exists but is empty or can't be parsed, fetch from order_items
        if (!data.items || data.items === "" || !parseItems(data.items).length) {
          await fetchOrderItems(data.id)
        }
      }
    } catch (error) {
      console.error("Error fetching order details:", error)
      toast({
        title: "Error",
        description: "Failed to load order details: " + error.message,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  // Add a new function to fetch order items
  const fetchOrderItems = async (orderId) => {
    try {
      const { data: itemsData, error: itemsError } = await supabase
        .from("order_items")
        .select("*")
        .eq("order_id", orderId)

      if (itemsError) {
        console.error("Error fetching order items:", itemsError)
        return
      }

      if (itemsData && itemsData.length > 0) {
        // Update the order with the fetched items
        setOrder((prevOrder) => ({
          ...prevOrder,
          items: JSON.stringify(
            itemsData.map((item) => ({
              name: item.name,
              price: item.price,
              quantity: item.quantity,
              notes: item.notes || undefined,
            })),
          ),
        }))
      }
    } catch (error) {
      console.error("Error in fetchOrderItems:", error)
    }
  }

  // Modify the parseItems function to better handle different data formats
  // Replace the existing parseItems function with this one
  const parseItems = (items) => {
    if (!items) return []

    // If items is already an object/array, return it
    if (typeof items === "object" && Array.isArray(items)) return items

    // Try to parse the JSON string
    try {
      const parsed = JSON.parse(items)
      return Array.isArray(parsed) ? parsed : []
    } catch (error) {
      console.error("Error parsing items:", error, "Raw items:", items)

      // If parsing fails, check if it's a string that might contain item information
      if (typeof items === "string" && items.length > 0) {
        // Try to extract meaningful information from the string
        if (items.includes(",") || items.includes(":")) {
          return [{ name: items, quantity: 1, price: 0 }]
        }
      }

      return []
    }
  }

  const updateOrderStatus = async () => {
    try {
      setSaving(true)

      // Use the server API route to update the order status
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

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to update order status")
      }

      toast({
        title: "Status Updated",
        description: `Order status has been updated to ${status.replace("_", " ")}`,
      })

      // Refresh the order details
      fetchOrderDetails()
    } catch (error) {
      console.error("Error updating order status:", error)
      toast({
        title: "Error",
        description: error.message || "Failed to update order status",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  // Helper function to safely parse metadata
  const parseMetadata = (metadata) => {
    if (!metadata) return {}

    // If metadata is already an object, return it
    if (typeof metadata === "object") return metadata

    // Try to parse the JSON string
    try {
      return JSON.parse(metadata)
    } catch (error) {
      console.error("Error parsing metadata:", error)
      return {}
    }
  }

  const printOrder = () => {
    window.print()
  }

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
      case "new":
      case "in_kitchen":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100"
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
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    }).format(date)
  }

  // Extract Stripe refund ID from notes if present
  const extractRefundId = (notes) => {
    if (!notes) return null
    const match = notes.match(/Stripe Refund ID: (re_[a-zA-Z0-9]+)/)
    return match ? match[1] : null
  }

  // Get refund information from metadata
  const getRefundInfo = (order) => {
    if (!order) return []

    // First try to get refunds from metadata if it exists
    if (order.metadata) {
      const metadata = parseMetadata(order.metadata)
      if (metadata.refunds && Array.isArray(metadata.refunds) && metadata.refunds.length > 0) {
        return metadata.refunds
      }
    }

    // If no metadata or no refunds in metadata, try to extract from notes
    if (order.notes) {
      const refundId = extractRefundId(order.notes)
      if (refundId) {
        // Create a basic refund object from the notes
        return [
          {
            id: refundId,
            amount: order.refunded_amount || 0,
            date: order.updated_at,
            reason: "requested_by_customer",
            status: "succeeded",
          },
        ]
      }
    }

    return []
  }

  const processRefund = async (fullRefund = false) => {
    try {
      setProcessingRefund(true)

      // Calculate amount to refund
      const amountToRefund = fullRefund ? Number(order.total_amount) : Number(refundAmount.trim())

      // Validate amount
      if (!fullRefund && (isNaN(amountToRefund) || amountToRefund <= 0)) {
        toast({
          title: "Invalid Amount",
          description: "Please enter a valid refund amount",
          variant: "destructive",
        })
        setProcessingRefund(false)
        return
      }

      // Process the refund
      const response = await fetch("/api/orders/refund", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId,
          amount: fullRefund ? null : amountToRefund, // null means full refund
          reason: refundReason,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to process refund")
      }

      toast({
        title: "Refund Processed",
        description: `Refund of $${
          fullRefund ? Number(order.total_amount).toFixed(2) : amountToRefund.toFixed(2)
        } has been processed through Stripe (ID: ${result.refund.id})`,
      })

      // Refresh order details
      fetchOrderDetails()
      setRefundAmount("")
    } catch (error) {
      console.error("Error processing refund:", error)
      toast({
        title: "Refund Failed",
        description: error.message || "Failed to process refund",
        variant: "destructive",
      })
    } finally {
      setProcessingRefund(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-fogon-orange"></div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-2xl font-bold mb-4">Order Not Found</h2>
        <p className="text-muted-foreground mb-6">The order you're looking for doesn't exist or has been deleted.</p>
        <Button asChild>
          <Link href="/admin/orders">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Orders
          </Link>
        </Button>
      </div>
    )
  }

  const canProcessRefund =
    order.payment_status === "paid" &&
    order.payment_intent_id &&
    order.refund_status !== "full_refund" &&
    order.status !== "refunded"

  const missingPaymentIntent = order.payment_status === "paid" && !order.payment_intent_id
  const stripeRefundId = extractRefundId(order.notes)
  const refunds = getRefundInfo(order)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" asChild>
            <Link href="/admin/orders">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h2 className="text-xl font-bold tracking-tight md:text-2xl lg:text-3xl">
            {order.order_number || `Order #${orderId.substring(0, 8)}`}
          </h2>
          <Badge variant="outline" className={getStatusBadgeColor(order.status)}>
            {order.status?.replace("_", " ")}
          </Badge>
          {orderSource !== "order_details" && (
            <Badge variant="outline" className="bg-blue-100 text-blue-800">
              Direct DB
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={printOrder}>
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
              <CardDescription>Items included in this order</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items && parseItems(order.items).length > 0 ? (
                  parseItems(order.items).map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b last:border-0">
                      <div className="flex-1">
                        <div className="font-medium">{item.name}</div>
                        {item.notes && <div className="text-sm text-muted-foreground">{item.notes}</div>}
                        {item.options && item.options.length > 0 && (
                          <div className="text-sm text-muted-foreground mt-1">
                            Options: {item.options.map((opt) => `${opt.name}: ${opt.value}`).join(", ")}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-sm text-muted-foreground">x{item.quantity}</div>
                        <div className="font-medium">${Number(item.price).toFixed(2)}</div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-4 text-center text-muted-foreground">
                    No items found in this order. The order data might be in an unexpected format.
                  </div>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-4">
              <div className="text-muted-foreground">Total</div>
              <div className="text-xl font-bold">${Number(order.total_amount).toFixed(2)}</div>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Order Notes</CardTitle>
              <CardDescription>Add notes or special instructions for this order</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.delivery_notes && (
                  <div className="bg-gray-50 p-4 rounded-md">
                    <div className="text-sm text-muted-foreground mb-1">Customer Notes:</div>
                    <div>{order.delivery_notes}</div>
                  </div>
                )}
                {order.notes && (
                  <div className="bg-gray-50 p-4 rounded-md">
                    <div className="text-sm text-muted-foreground mb-1">Order Notes:</div>
                    <div className="text-sm whitespace-pre-line">{order.notes}</div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Details</CardTitle>
              <CardDescription>Information about this order</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">Order ID</div>
                  <div className="font-medium text-xs truncate">{orderId}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Order Date</div>
                  <div className="font-medium">{formatDate(order.created_at)}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Payment Method</div>
                  <div className="font-medium">{order.payment_method || "Credit Card"}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Payment Status</div>
                  <div className="font-medium">{order.payment_status || "Paid"}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Delivery Method</div>
                  <div className="font-medium">{order.delivery_method || "Pickup"}</div>
                </div>
                {order.delivery_address && (
                  <div>
                    <div className="text-sm text-muted-foreground">Delivery Address</div>
                    <div className="font-medium">{order.delivery_address}</div>
                  </div>
                )}
                {order.payment_intent_id && (
                  <div>
                    <div className="text-sm text-muted-foreground">Payment Intent ID</div>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="font-medium text-xs truncate flex items-center">
                            {order.payment_intent_id}
                            <Info className="h-3 w-3 ml-1 text-muted-foreground" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="max-w-xs break-all">{order.payment_intent_id}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Customer Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">Name</div>
                  <div className="font-medium">{order.customer_name}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <div className="font-medium">{order.customer_email}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Phone</div>
                  <div className="font-medium">{order.customer_phone}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Update Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="in_kitchen">In Kitchen</SelectItem>
                    <SelectItem value="ready">Ready</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  className="w-full bg-fogon-orange hover:bg-fogon-orangeDark text-white"
                  onClick={updateOrderStatus}
                  disabled={saving || status === order.status}
                >
                  {saving ? "Updating..." : "Update Status"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {canProcessRefund && (
            <Card>
              <CardHeader>
                <CardTitle>Process Refund</CardTitle>
                <CardDescription>Refund this order partially or in full</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="refund-amount">Refund Amount ($)</Label>
                    <Input
                      id="refund-amount"
                      type="number"
                      step="0.01"
                      min="0.01"
                      max={order.total_amount - (order.refunded_amount || 0)}
                      value={refundAmount}
                      onChange={(e) => setRefundAmount(e.target.value)}
                      placeholder={`Up to $${(Number(order.total_amount) - (Number(order.refunded_amount) || 0)).toFixed(2)}`}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="refund-reason">Reason</Label>
                    <Select value={refundReason} onValueChange={setRefundReason}>
                      <SelectTrigger id="refund-reason">
                        <SelectValue placeholder="Select reason" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="requested_by_customer">Customer Request</SelectItem>
                        <SelectItem value="duplicate">Duplicate</SelectItem>
                        <SelectItem value="fraudulent">Fraudulent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Improved responsive button layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => processRefund(false)}
                      disabled={processingRefund || !refundAmount}
                    >
                      {processingRefund ? "Processing..." : "Partial R."}
                    </Button>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" className="w-full">
                          <RefreshCcw className="h-4 w-4 mr-2" />
                          Full R.
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent className="max-w-[90vw] md:max-w-lg">
                        <AlertDialogHeader>
                          <AlertDialogTitle>Process Full Refund?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will refund the entire amount of $
                            {(Number(order.total_amount) - (Number(order.refunded_amount) || 0)).toFixed(2)} to the
                            customer. This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter className="flex-col md:flex-row gap-2 md:gap-0">
                          <AlertDialogCancel className="mt-0">Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => processRefund(true)}
                            disabled={processingRefund}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            {processingRefund ? "Processing..." : "Process Full Refund"}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {missingPaymentIntent && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Refund Unavailable
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  <p className="mb-2">
                    This order cannot be refunded through Stripe because it does not have a payment intent ID.
                  </p>
                  <p>
                    This typically happens when an order was created manually or processed through a different payment
                    method.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {(order.refund_status === "full_refund" || order.status === "refunded") && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Fully Refunded
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-muted-foreground">
                  <p>This order has been fully refunded and cannot be refunded again.</p>
                </div>
              </CardContent>
            </Card>
          )}

          {order.refund_status && (
            <Card>
              <CardHeader>
                <CardTitle>Refund Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Refund Status</div>
                    <div className="font-medium">
                      <Badge variant="outline" className="bg-red-100 text-red-800 hover:bg-red-100">
                        {order.refund_status === "full_refund" ? "Fully Refunded" : "Partially Refunded"}
                      </Badge>
                    </div>
                  </div>
                  {order.refunded_amount && (
                    <div>
                      <div className="text-sm text-muted-foreground">Refunded Amount</div>
                      <div className="font-medium">${Number(order.refunded_amount).toFixed(2)}</div>
                    </div>
                  )}

                  {refunds.length > 0 ? (
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Refund Transactions</div>
                      <div className="space-y-2">
                        {refunds.map((refund, index) => (
                          <div key={index} className="bg-gray-50 p-3 rounded-md text-sm">
                            <div className="flex justify-between">
                              <span className="font-medium">Amount:</span>
                              <span>${Number(refund.amount).toFixed(2)}</span>
                            </div>
                            {refund.date && (
                              <div className="flex justify-between">
                                <span className="font-medium">Date:</span>
                                <span>{formatDate(refund.date)}</span>
                              </div>
                            )}
                            <div className="flex justify-between">
                              <span className="font-medium">Reason:</span>
                              <span>
                                {refund.reason === "requested_by_customer"
                                  ? "Customer Request"
                                  : refund.reason === "duplicate"
                                    ? "Duplicate"
                                    : refund.reason === "fraudulent"
                                      ? "Fraudulent"
                                      : "Other"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-medium">Stripe ID:</span>
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <span className="truncate max-w-[120px] inline-block cursor-help">{refund.id}</span>
                                  </TooltipTrigger>
                                  <TooltipContent>
                                    <p>{refund.id}</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : stripeRefundId ? (
                    <div>
                      <div className="text-sm text-muted-foreground">Stripe Refund ID</div>
                      <div className="font-medium text-xs truncate">{stripeRefundId}</div>
                    </div>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
