"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Users, ShoppingBag, TrendingUp } from "lucide-react"
import { createClientSupabaseClient } from "@/lib/supabase"
import { Skeleton } from "@/components/ui/skeleton"

export function CleanDashboardStats() {
  const [stats, setStats] = useState({
    revenue: 0,
    customers: 0,
    orders: 0,
    averageOrder: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    setLoading(true)
    try {
      const supabase = createClientSupabaseClient()

      // Obtener todas las órdenes
      const { data: ordersData, error } = await supabase
        .from("orders")
        .select("total_amount, customer_email, id, status")

      if (error) throw error

      // Filtrar en el cliente las órdenes válidas
      const validOrders = ordersData.filter(
        (order) => !["pending", "refunded", "partially_refunded"].includes(order.status)
      )

      const totalRevenue = validOrders.reduce((sum, order) => sum + Number(order.total_amount), 0)
      const uniqueCustomers = new Set(validOrders.map((order) => order.customer_email)).size
      const ordersCount = validOrders.length
      const averageOrderValue = ordersCount > 0 ? totalRevenue / ordersCount : 0

      setStats({
        revenue: totalRevenue,
        customers: uniqueCustomers,
        orders: ordersCount,
        averageOrder: averageOrderValue,
      })
    } catch (error) {
      console.error("Error fetching dashboard stats:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-8 w-[100px]" />
          ) : (
            <div className="text-2xl font-bold">${stats.revenue.toFixed(2)}</div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">New Customers</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-8 w-[60px]" />
          ) : (
            <div className="text-2xl font-bold">{stats.customers}</div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
          <ShoppingBag className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {loading ? <Skeleton className="h-8 w-[60px]" /> : <div className="text-2xl font-bold">{stats.orders}</div>}
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Average Order Value</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-8 w-[80px]" />
          ) : (
            <div className="text-2xl font-bold">
              {stats.averageOrder > 0 ? `$${stats.averageOrder.toFixed(2)}` : "$0.00"}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
