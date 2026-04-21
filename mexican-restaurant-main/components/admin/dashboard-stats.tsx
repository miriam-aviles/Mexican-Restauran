"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { OrdersTable } from "@/components/admin/orders-table"
import { TrendingUp, Users, DollarSign, ShoppingBag, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { createClientSupabaseClient } from "@/lib/supabase"
import { Skeleton } from "@/components/ui/skeleton"

export function DashboardStats() {
  const [stats, setStats] = useState({
    revenue: 0,
    customers: 0,
    orders: 0,
    averageOrder: 0,
  })
  const [loading, setLoading] = useState(true)
  const [timeframe, setTimeframe] = useState("month")
  const supabase = createClientSupabaseClient()

  useEffect(() => {
    fetchDashboardStats()
  }, [timeframe])

  const fetchDashboardStats = async () => {
    setLoading(true)
    try {
      // Get date range based on timeframe
      const now = new Date()
      const startDate = new Date()

      switch (timeframe) {
        case "week":
          startDate.setDate(now.getDate() - 7)
          break
        case "month":
          startDate.setMonth(now.getMonth() - 1)
          break
        case "year":
          startDate.setFullYear(now.getFullYear() - 1)
          break
        default: // day
          startDate.setDate(now.getDate() - 1)
      }

      // Format dates for Supabase query
      const startDateStr = startDate.toISOString()
      const endDateStr = now.toISOString()

      // Get total revenue
      const { data: revenueData, error: revenueError } = await supabase
        .from("orders")
        .select("total_amount")
        .gte("created_at", startDateStr)
        .lte("created_at", endDateStr)

      if (revenueError) throw revenueError

      // Get unique customers
      const { data: customersData, error: customersError } = await supabase
        .from("orders")
        .select("customer_email")
        .gte("created_at", startDateStr)
        .lte("created_at", endDateStr)

      if (customersError) throw customersError

      // Get total orders
      const { count: ordersCount, error: ordersError } = await supabase
        .from("orders")
        .select("id", { count: "exact" })
        .gte("created_at", startDateStr)
        .lte("created_at", endDateStr)

      if (ordersError) throw ordersError

      // Calculate stats
      const totalRevenue = revenueData?.reduce((sum, order) => sum + Number(order.total_amount), 0) || 0
      const uniqueCustomers = new Set(customersData?.map((order) => order.customer_email) || []).size
      const averageOrderValue = ordersCount > 0 ? totalRevenue / ordersCount : 0

      setStats({
        revenue: totalRevenue,
        customers: uniqueCustomers,
        orders: ordersCount || 0,
        averageOrder: averageOrderValue,
      })
    } catch (error) {
      console.error("Error fetching dashboard stats:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-6">
          <div className="flex justify-end mb-4">
            <Tabs value={timeframe} onValueChange={setTimeframe} className="w-auto">
              <TabsList>
                <TabsTrigger value="day">Today</TabsTrigger>
                <TabsTrigger value="week">This Week</TabsTrigger>
                <TabsTrigger value="month">This Month</TabsTrigger>
                <TabsTrigger value="year">This Year</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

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
                  <>
                    <div className="text-2xl font-bold">${stats.revenue.toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-500 flex items-center">
                        +20.1% <ArrowUpRight className="ml-1 h-3 w-3" />
                      </span>{" "}
                      from previous period
                    </p>
                  </>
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
                  <>
                    <div className="text-2xl font-bold">+{stats.customers}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-500 flex items-center">
                        +12.4% <ArrowUpRight className="ml-1 h-3 w-3" />
                      </span>{" "}
                      from previous period
                    </p>
                  </>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                <ShoppingBag className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {loading ? (
                  <Skeleton className="h-8 w-[60px]" />
                ) : (
                  <>
                    <div className="text-2xl font-bold">{stats.orders}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-green-500 flex items-center">
                        +8.2% <ArrowUpRight className="ml-1 h-3 w-3" />
                      </span>{" "}
                      from previous period
                    </p>
                  </>
                )}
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
                  <>
                    <div className="text-2xl font-bold">${stats.averageOrder.toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className="text-red-500 flex items-center">
                        -3.1% <ArrowDownRight className="ml-1 h-3 w-3" />
                      </span>{" "}
                      from previous period
                    </p>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-1">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Manage your restaurant orders and update their status.</CardDescription>
              </CardHeader>
              <CardContent>
                <OrdersTable limit={5} />
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Analytics</CardTitle>
              <CardDescription>View detailed analytics about your restaurant performance.</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px] flex items-center justify-center">
              <p className="text-muted-foreground">Analytics dashboard coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Reports</CardTitle>
              <CardDescription>Generate and download reports about your restaurant.</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px] flex items-center justify-center">
              <p className="text-muted-foreground">Reports dashboard coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
