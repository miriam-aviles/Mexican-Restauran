import { OrdersTable } from "@/components/admin/orders-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function OrdersPage() {
  return (
    <div className="space-y-4 w-full max-w-full">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <h2 className="text-xl font-bold tracking-tight md:text-2xl">Orders</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs md:text-sm text-muted-foreground">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="w-full md:w-auto grid grid-cols-1 md:flex">
          <TabsTrigger value="all" className="text-sm">
            All Orders
          </TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-4">
          <Card className="w-full max-w-full overflow-hidden border-0 md:border shadow-none md:shadow-sm">
            <CardHeader className="px-3 py-4 sm:px-6 bg-white">
              <CardTitle className="text-lg">All Orders</CardTitle>
              <CardDescription>View and manage all customer orders.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 bg-gray-50 md:bg-white">
              <OrdersTable />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
