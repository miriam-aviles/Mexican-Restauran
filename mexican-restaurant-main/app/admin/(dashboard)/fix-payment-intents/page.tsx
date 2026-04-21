"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, CheckCircle2, RefreshCw } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

export default function FixPaymentIntentsPage() {
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const { toast } = useToast()

  const fixPaymentIntents = async () => {
    try {
      setLoading(true)
      setResults(null)

      const response = await fetch("/api/fix-payment-intents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to fix payment intents")
      }

      setResults(data)

      const successCount = data.results.filter((r) => r.success).length
      toast({
        title: "Process Complete",
        description: `Processed ${data.processed} orders. Fixed ${successCount} payment intent IDs.`,
        variant: successCount > 0 ? "default" : "destructive",
      })
    } catch (error) {
      console.error("Error fixing payment intents:", error)
      toast({
        title: "Error",
        description: error.message || "Failed to fix payment intents",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto py-6">
      <h1 className="text-2xl font-bold mb-6">Fix Missing Payment Intent IDs</h1>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Repair Tool</CardTitle>
          <CardDescription>
            This tool will attempt to retrieve missing payment intent IDs for orders that have Stripe session IDs but no
            payment intent IDs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Use this tool if you have orders that cannot be refunded due to missing payment intent IDs. This will query
            Stripe for the payment intent associated with each checkout session.
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={fixPaymentIntents} disabled={loading} className="w-full">
            {loading ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              "Fix Missing Payment Intent IDs"
            )}
          </Button>
        </CardFooter>
      </Card>

      {results && (
        <Card>
          <CardHeader>
            <CardTitle>Results</CardTitle>
            <CardDescription>
              Processed {results.processed} orders. Fixed {results.results.filter((r) => r.success).length} payment
              intent IDs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {results.results.map((result, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-md ${
                    result.success ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
                  }`}
                >
                  <div className="flex items-start">
                    {result.success ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5" />
                    )}
                    <div>
                      <p className="font-medium">Order ID: {result.id}</p>
                      {result.success ? (
                        <p className="text-sm text-muted-foreground">Payment Intent ID: {result.payment_intent_id}</p>
                      ) : (
                        <p className="text-sm text-red-600">Error: {result.error}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
