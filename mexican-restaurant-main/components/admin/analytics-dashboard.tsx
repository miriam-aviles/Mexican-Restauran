"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { createClientSupabaseClient } from "@/lib/supabase"
import { Skeleton } from "@/components/ui/skeleton"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function AnalyticsDashboard() {
  const [loading, setLoading] = useState(true)
  const [timeframe, setTimeframe] = useState("month")
  const [chartType, setChartType] = useState("revenue")
  const supabase = createClientSupabaseClient()

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [timeframe, chartType])

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold">Analytics Dashboard</h3>
          <p className="text-muted-foreground">Visualize your restaurant's performance metrics</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Select value={chartType} onValueChange={setChartType}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select metric" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="revenue">Revenue</SelectItem>
              <SelectItem value="orders">Orders</SelectItem>
              <SelectItem value="customers">Customers</SelectItem>
              <SelectItem value="items">Popular Items</SelectItem>
            </SelectContent>
          </Select>
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
              <SelectItem value="custom">Custom Range</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="charts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="charts">Charts</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="comparison">Comparison</TabsTrigger>
        </TabsList>
        <TabsContent value="charts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>
                {chartType === "revenue"
                  ? "Revenue Over Time"
                  : chartType === "orders"
                    ? "Orders Over Time"
                    : chartType === "customers"
                      ? "Customer Growth"
                      : "Popular Menu Items"}
              </CardTitle>
              <CardDescription>
                {chartType === "revenue"
                  ? "Track your revenue performance over time"
                  : chartType === "orders"
                    ? "Monitor order volume trends"
                    : chartType === "customers"
                      ? "Analyze customer acquisition and retention"
                      : "See which menu items are selling best"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="w-full aspect-[3/2] bg-gray-100 rounded-lg animate-pulse flex items-center justify-center">
                  <p className="text-muted-foreground">Loading chart data...</p>
                </div>
              ) : (
                <div className="w-full aspect-[3/2] bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-muted-foreground mb-2">Chart visualization will appear here</p>
                    <p className="text-sm text-muted-foreground">
                      Showing {chartType} data for the selected {timeframe}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
                <CardDescription>Important metrics and trends</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[90%]" />
                    <Skeleton className="h-4 w-[80%]" />
                    <Skeleton className="h-4 w-[85%]" />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Peak Hours</span>
                      <span>5:00 PM - 7:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Busiest Day</span>
                      <span>Friday</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Growth Rate</span>
                      <span className="text-green-600">+12.5%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Conversion Rate</span>
                      <span>68%</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
                <CardDescription>Actions based on your data</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-[90%]" />
                    <Skeleton className="h-4 w-[95%]" />
                    <Skeleton className="h-4 w-[85%]" />
                  </div>
                ) : (
                  <ul className="space-y-2 list-disc pl-5">
                    <li>Consider extending hours on Friday evenings</li>
                    <li>Promote your most popular items: Tacos al Pastor</li>
                    <li>Run a special promotion on Mondays to increase traffic</li>
                    <li>Focus on customer retention strategies</li>
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Trend Analysis</CardTitle>
              <CardDescription>Long-term performance trends</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px] flex items-center justify-center">
              <p className="text-muted-foreground">Trend analysis coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Period Comparison</CardTitle>
              <CardDescription>Compare performance across different time periods</CardDescription>
            </CardHeader>
            <CardContent className="h-[400px] flex items-center justify-center">
              <p className="text-muted-foreground">Period comparison coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
