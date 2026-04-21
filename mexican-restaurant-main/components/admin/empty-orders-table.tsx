"use client"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingCart } from "lucide-react"

export function EmptyOrdersTable() {
  return (
    <Card className="border-dashed border-2">
      <CardHeader>
        <CardTitle>No Orders Yet</CardTitle>
        <CardDescription>Your restaurant hasn't received any orders yet.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center py-8">
        <div className="rounded-full bg-muted p-6 mb-4">
          <ShoppingCart className="h-12 w-12 text-muted-foreground" />
        </div>
        <p className="text-center text-muted-foreground max-w-md">
          When customers place orders through your website, they will appear here. You can view, manage, and update
          order status from this dashboard.
        </p>
      </CardContent>
      <CardFooter className="flex justify-center border-t pt-6">
        <p className="text-sm text-muted-foreground">Orders will appear here when customers place them.</p>
      </CardFooter>
    </Card>
  )
}
