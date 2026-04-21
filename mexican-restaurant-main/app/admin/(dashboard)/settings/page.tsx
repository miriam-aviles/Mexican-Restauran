"use client"

import { useState, useEffect } from "react"
import { useToast } from "@/components/ui/use-toast"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function SettingsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [restaurantInfo, setRestaurantInfo] = useState({
    name: "El Fogon Veracruzano",
    phone: "(123) 456-7890",
    email: "info@elfogonveracruzano.com",
    website: "www.elfogonveracruzano.com",
    address: "123 Main Street",
    city: "Anytown",
    state: "CA",
    zip: "12345",
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      setLoading(true)
      setError(null)

      // First, create the table if it doesn't exist
      await createSettingsTable()

      // Then fetch settings
      const response = await fetch("/api/settings/get", {
        method: "GET",
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to fetch settings")
      }

      const { data } = await response.json()

      if (data) {
        setRestaurantInfo({
          name: data.name || restaurantInfo.name,
          phone: data.phone || restaurantInfo.phone,
          email: data.email || restaurantInfo.email,
          website: data.website || restaurantInfo.website,
          address: data.address || restaurantInfo.address,
          city: data.city || restaurantInfo.city,
          state: data.state || restaurantInfo.state,
          zip: data.zip || restaurantInfo.zip,
        })
      }
    } catch (error) {
      console.error("Error fetching settings:", error)
      setError("Failed to load settings. Please try again later.")
      toast({
        title: "Error",
        description: "Failed to load settings. Please try again later.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const createSettingsTable = async () => {
    try {
      // Use the API route to create the table
      const response = await fetch("/api/settings/create-table", {
        method: "POST",
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to create settings table")
      }

      return await response.json()
    } catch (error) {
      console.error("Error creating settings table:", error)
      throw error
    }
  }

  const handleInputChange = (e) => {
    const { id, value } = e.target
    setRestaurantInfo((prev) => ({
      ...prev,
      [id.replace("restaurant-", "")]: value,
    }))
  }

  const saveRestaurantInfo = async () => {
    setSaving(true)
    setError(null)
    setSuccess(null)
    try {
      const response = await fetch("/api/settings/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "restaurant_info",
          data: {
            name: restaurantInfo.name,
            phone: restaurantInfo.phone,
            email: restaurantInfo.email,
            website: restaurantInfo.website,
            address: restaurantInfo.address,
            city: restaurantInfo.city,
            state: restaurantInfo.state,
            zip: restaurantInfo.zip,
          },
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to save restaurant information")
      }

      setSuccess("Restaurant information saved successfully!")
      toast({
        title: "Settings saved",
        description: "Your restaurant information has been updated successfully.",
      })
    } catch (error) {
      console.error("Error saving settings:", error)
      setError("There was a problem saving your settings. Please try again.")
      toast({
        title: "Error",
        description: "There was a problem saving your settings. Please try again.",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Settings</h2>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert variant="success" className="bg-green-50 border-green-200">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-800">Success</AlertTitle>
          <AlertDescription className="text-green-700">{success}</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="w-full overflow-x-auto flex-nowrap justify-start sm:justify-center">
          <TabsTrigger value="general">General</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Restaurant Information</CardTitle>
              <CardDescription>Update your restaurant details and contact information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Array(4)
                      .fill(0)
                      .map((_, i) => (
                        <div key={i} className="space-y-2">
                          <Skeleton className="h-4 w-[100px]" />
                          <Skeleton className="h-10 w-full" />
                        </div>
                      ))}
                  </div>
                  <Skeleton className="h-4 w-[100px]" />
                  <Skeleton className="h-10 w-full" />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Array(3)
                      .fill(0)
                      .map((_, i) => (
                        <div key={i} className="space-y-2">
                          <Skeleton className="h-4 w-[100px]" />
                          <Skeleton className="h-10 w-full" />
                        </div>
                      ))}
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="restaurant-name">Restaurant Name</Label>
                      <Input id="restaurant-name" value={restaurantInfo.name} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" value={restaurantInfo.phone} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" value={restaurantInfo.email} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="website">Website</Label>
                      <Input id="website" value={restaurantInfo.website} onChange={handleInputChange} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" value={restaurantInfo.address} onChange={handleInputChange} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" value={restaurantInfo.city} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Input id="state" value={restaurantInfo.state} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="zip">ZIP Code</Label>
                      <Input id="zip" value={restaurantInfo.zip} onChange={handleInputChange} />
                    </div>
                  </div>
                </>
              )}
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button
                className="bg-fogon-orange hover:bg-fogon-orangeDark text-white"
                onClick={saveRestaurantInfo}
                disabled={loading || saving}
              >
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
