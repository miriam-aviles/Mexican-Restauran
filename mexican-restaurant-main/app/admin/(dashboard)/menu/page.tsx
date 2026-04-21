"use client"

import { useState, useEffect } from "react"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Lock, Unlock, ChefHat, RefreshCw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

// All menu items grouped by category - mirrors the menu page exactly
const MENU_CATEGORIES: Record<string, { name: string; items: { id: string; name: string; price: number }[] }> = {
  breakfast: {
    name: "Breakfast",
    items: [
      { id: "huevos-mexicana", name: "Huevos a la Mexicana", price: 12.99 },
      { id: "huevos-papa", name: "Huevos con Papa", price: 12.99 },
      { id: "huevos-chorizo", name: "Huevos con Chorizo", price: 12.99 },
      { id: "huevos-jamon", name: "Huevos con Jam\u00f3n", price: 12.99 },
      { id: "huevos-divorciados", name: "Huevos Divorciados", price: 12.99 },
      { id: "chilaquiles-bowl", name: "Chilaquiles Bowl", price: 15.50 },
      { id: "chilaquiles-breakfast", name: "Chilaquiles", price: 13.50 },
      { id: "huevos-rancheros", name: "Huevos Rancheros", price: 13.25 },
      { id: "enfrijoladas", name: "Enfrijoladas", price: 10.99 },
      { id: "enfrijoladas-asada", name: "Enfrijoladas con Asada", price: 15.99 },
      { id: "grilled-panela-cheese", name: "Grilled Panela Cheese", price: 13.50 },
      { id: "tostada-especial", name: "Tostada Especial", price: 15.00 },
      { id: "torta-veracruzana", name: "Torta Veracruzana", price: 14.99 },
      { id: "torta-de-jamon-desayuno", name: "Torta de Jam\u00f3n (Breakfast)", price: 12.50 },
      { id: "mollete", name: "Mollete", price: 12.50 },
      { id: "granola-bowl", name: "Granola Bowl", price: 8.50 },
      { id: "pancakes", name: "Pancakes", price: 8.50 },
      { id: "french-toast", name: "French Toast", price: 6.99 },
      { id: "avocado-toast", name: "Avocado Toast", price: 8.99 },
    ],
  },
  tacos: {
    name: "Tacos",
    items: [
      { id: "steak-tacos", name: "Azada Tacos", price: 14.99 },
      { id: "chicken-tacos", name: "Chicken Tacos", price: 14.99 },
      { id: "chorizo-tacos", name: "Chorizo Tacos", price: 14.99 },
      { id: "tacos-pastor", name: "Pastor Tacos", price: 14.99 },
      { id: "barbacoa-tacos", name: "Barbacoa Tacos", price: 14.99 },
      { id: "carnitas-tacos", name: "Carnitas Tacos", price: 14.99 },
      { id: "quesabirria-tacos", name: "Quesabirria Tacos", price: 16.00 },
    ],
  },
  tortas: {
    name: "Tortas",
    items: [
      { id: "torta-de-jamon", name: "Torta de Jam\u00f3n", price: 12.25 },
      { id: "torta-cubana", name: "Torta Cubana", price: 18.50 },
      { id: "torta-birria", name: "Torta Birria", price: 15.50 },
      { id: "mojarra-frita", name: "Mojarra Frita", price: 15.50 },
      { id: "sandwich-cubano", name: "Sandwich Cubano", price: 14.50 },
      { id: "torta-tradicional", name: "Torta Tradicional", price: 15.00 },
    ],
  },
  burritos: {
    name: "Burritos",
    items: [
      { id: "chicken-burrito", name: "Chicken Burrito", price: 14.99 },
      { id: "steak-burrito", name: "Asada Burrito", price: 14.99 },
      { id: "chorizo-burrito", name: "Chorizo Burrito", price: 13.99 },
      { id: "fajita-burrito-steak", name: "Fajita Burrito", price: 14.99 },
      { id: "wet-burrito", name: "Burrito Especial", price: 15.99 },
    ],
  },
  quesadillas: {
    name: "Quesadillas",
    items: [
      { id: "grilled-chicken-quesadilla", name: "Grill Chicken Quesadilla", price: 14.99 },
      { id: "steak-quesadilla", name: "Asada Quesadilla", price: 15.50 },
      { id: "pastor-quesadilla", name: "Pastor Quesadilla", price: 14.50 },
      { id: "birria-quesadilla", name: "Birria Quesadilla", price: 16.99 },
      { id: "mushroom-quesadilla", name: "Mushroom Quesadilla", price: 14.99 },
    ],
  },
  fajitas: {
    name: "Fajitas",
    items: [
      { id: "fajitas-chicken", name: "Chicken Fajitas", price: 14.99 },
      { id: "fajitas-steak", name: "Steak Fajitas", price: 15.99 },
      { id: "steak-&-chicken", name: "Steak & Chicken Fajitas", price: 16.99 },
      { id: "fajitas-shrimp", name: "Shrimp Fajitas", price: 16.99 },
      { id: "fajitas-especial", name: "Fajitas Especial", price: 26.00 },
    ],
  },
  appetizers: {
    name: "Appetizers",
    items: [
      { id: "mango-guacamole", name: "Mango Guacamole", price: 9.99 },
      { id: "guacamole-mexicano", name: "Guacamole Mexicano", price: 12.00 },
      { id: "guacamole", name: "Guacamole", price: 7.00 },
      { id: "chori-queso", name: "Chori Queso", price: 9.99 },
      { id: "cheese-dip", name: "Cheese Dip", price: 7.00 },
    ],
  },
  antojitos: {
    name: "Antojitos",
    items: [
      { id: "empanadas", name: "Empanadas", price: 14.50 },
      { id: "huarache", name: "Huarache", price: 13.99 },
      { id: "enchiladas-verdes", name: "Enchiladas Veracruzanas", price: 14.99 },
      { id: "asada-fries", name: "Asada Fries", price: 15.99 },
      { id: "specialty-fries", name: "Specialty Fries", price: 15.99 },
      { id: "fajita-fries", name: "Fajita Fries", price: 15.99 },
      { id: "nachos-fajita", name: "Nachos Fajita", price: 15.99 },
      { id: "sopes", name: "Sopes", price: 15.50 },
      { id: "tacos-dorados", name: "Tacos Dorados", price: 13.99 },
      { id: "enchiladas-michoacanas", name: "Enchiladas Michoacanas", price: 15.50 },
      { id: "enchiladas-mexicanas", name: "Enchiladas Mexicanas", price: 15.50 },
      { id: "birria-fries", name: "Birria Fries", price: 16.99 },
      { id: "nachos", name: "Nachos", price: 14.99 },
      { id: "pambazo", name: "Pambazo", price: 12.00 },
    ],
  },
  "house-specials": {
    name: "House Specials",
    items: [
      { id: "carne-asada", name: "Carne Asada", price: 18.99 },
      { id: "steak-ranchero", name: "Steak Ranchero", price: 17.99 },
      { id: "pollo-fogon", name: "Pollo Fog\u00f3n", price: 16.99 },
      { id: "pollo-bandido", name: "Pollo Bandido", price: 14.99 },
      { id: "chori-pollo", name: "Chori Pollo", price: 13.99 },
      { id: "pizza-birria", name: "Pizza Birria", price: 16.99 },
      { id: "shrimp-tacos-especial", name: "Shrimp Tacos Especial", price: 15.00 },
      { id: "camarones-a-la-diabla", name: "Camarones a la Diabla", price: 18.00 },
      { id: "mole", name: "Mole", price: 15.50 },
      { id: "milanesa", name: "Milanesa", price: 16.99 },
      { id: "camarones-al-mojo-de-ajo", name: "Camarones al Mojo de Ajo", price: 18.99 },
      { id: "parrillada", name: "Parrillada", price: 22.99 },
      { id: "shrimp-cocktail", name: "Shrimp Cocktail", price: 15.50 },
      { id: "shrimp-tostadas", name: "Shrimp Tostadas", price: 15.50 },
    ],
  },
  "kids-menu": {
    name: "Kids Menu",
    items: [
      { id: "cheese-quesadilla-kids", name: "Cheese Quesadilla with fries-Kids", price: 7.99 },
      { id: "chicken-tenders-kids", name: "Chicken Tenders-Kids", price: 7.50 },
      { id: "hot-dog-kids", name: "Hot Dog with fries-Kids", price: 7.50 },
      { id: "kid-taco-azada", name: "Azada Soft Taco-Kids", price: 7.50 },
      { id: "kid-taco-chicken", name: "Chicken Soft Taco-Kids", price: 7.50 },
      { id: "kid-taco-pastor", name: "Pastor Soft Taco-Kids", price: 7.50 },
      { id: "eggs-and-bacon-kids", name: "Eggs & Bacon (Kids)", price: 5.95 },
      { id: "pancakes-syrup", name: "Pancakes with Syrup", price: 4.99 },
      { id: "pancakes-strawberries", name: "Pancakes with Syrup & Strawberries", price: 6.99 },
      { id: "pancakes-chocolate", name: "Pancakes with Syrup & Chocolate Chips", price: 6.99 },
    ],
  },
  "lunch-special": {
    name: "Lunch Special",
    items: [
      { id: "tamal-lunch", name: "Tamal Lunch", price: 9.99 },
      { id: "soft-tacos-lunch", name: "Soft Tacos Lunch", price: 9.99 },
      { id: "chimichanga-lunch", name: "Chimichanga Lunch", price: 13.50 },
      { id: "enchiladas-lunch", name: "Enchiladas Lunch", price: 9.99 },
      { id: "tacos-dorados-lunch", name: "Tacos Dorados Lunch", price: 9.99 },
      { id: "fajitas-lunch", name: "Fajitas Lunch", price: 13.99 },
    ],
  },
  vegetarian: {
    name: "Vegetarian",
    items: [
      { id: "veggie-nachos", name: "Veggie Nachos", price: 13.50 },
      { id: "veggie-tacos", name: "Veggie Tacos", price: 13.99 },
      { id: "veggie-fries", name: "Veggie Fries", price: 12.00 },
      { id: "veggie-burrito", name: "Veggie Burrito", price: 13.99 },
      { id: "cheese-empanadas", name: "Cheese Empanadas", price: 14.50 },
      { id: "cheese-quesadilla-veg", name: "Cheese Quesadilla (Veg)", price: 12.00 },
      { id: "veggie-quesadilla", name: "Veggie Quesadilla", price: 14.00 },
    ],
  },
  combinations: {
    name: "Combinations",
    items: [
      { id: "combination-one", name: "Combination One", price: 14.50 },
      { id: "combination-two", name: "Combination Two", price: 14.50 },
      { id: "combination-three", name: "Combination Three", price: 14.50 },
      { id: "combination-five", name: "Combination Five", price: 14.50 },
      { id: "combination-six", name: "Combination Six", price: 14.50 },
      { id: "combination-seven", name: "Combination Seven", price: 14.99 },
      { id: "combination-eight", name: "Combination Eight", price: 14.50 },
    ],
  },
  molcajete: {
    name: "Molcajete",
    items: [
      { id: "steak-&-chicken", name: "Steak & Chicken", price: 25.00 },
      { id: "steak-chicken-&-shrimp", name: "Steak, Chicken & Shrimp", price: 28.00 },
    ],
  },
  salads: {
    name: "Salads",
    items: [
      { id: "fajita-taco-salad", name: "Fajita Taco Salad", price: 13.00 },
      { id: "taco-salad", name: "Taco Salad", price: 12.00 },
      { id: "shrimp-salad", name: "Shrimp Salad", price: 15.00 },
    ],
  },
  soups: {
    name: "Soups",
    items: [
      { id: "menudo", name: "Menudo (Only Sundays)", price: 16.00 },
      { id: "caldo-de-camaron", name: "Caldo de Camar\u00f3n", price: 16.99 },
      { id: "birria-ramen", name: "Birria Ramen", price: 15.50 },
      { id: "caldo-de-pollo", name: "Caldo de Pollo", price: 14.99 },
    ],
  },
  desserts: {
    name: "Desserts",
    items: [
      { id: "tres-leches", name: "Tres Leches Cakes", price: 7.99 },
      { id: "bunuelos", name: "Bunuelos", price: 7.99 },
      { id: "chocoflan", name: "Chocoflan", price: 7.99 },
      { id: "churros", name: "Churros", price: 7.99 },
      { id: "esquite-cheetos", name: "Esquite (With Spicy Cheetos)", price: 7.99 },
      { id: "esquite", name: "Esquite (Without Spicy Cheetos)", price: 7.99 },
      { id: "cheese-cake", name: "Cheese Cake", price: 6.50 },
    ],
  },
  beverages: {
    name: "Beverages",
    items: [
      { id: "horchata", name: "Horchata", price: 5.00 },
      { id: "tamarind-water", name: "Tamarind", price: 5.00 },
      { id: "jamaica-water", name: "Hibiscus (Jamaica)", price: 5.00 },
      { id: "watermelon-water", name: "Watermelon", price: 5.00 },
      { id: "pineapple-water", name: "Pineapple", price: 5.00 },
      { id: "machine-soda", name: "Coca-Cola", price: 4.50 },
      { id: "pepsi", name: "Pepsi", price: 4.00 },
      { id: "unsweet-tea", name: "Unsweet Tea", price: 2.50 },
      { id: "sweet-tea", name: "Sweet Tea", price: 2.50 },
      { id: "lemonade", name: "Lemonade", price: 3.50 },
      { id: "jarritos-mandarin", name: "Jarritos Mandarina", price: 4.00 },
      { id: "jarritos-punch", name: "Jarritos Ponche", price: 4.00 },
      { id: "jarritos-pineapple", name: "Jarritos Pi\u00f1a", price: 4.00 },
      { id: "jarritos-mango", name: "Jarritos Mango", price: 4.00 },
      { id: "jarritos-mineral", name: "Jarritos Agua Mineral", price: 4.00 },
      { id: "coffee", name: "Coffee", price: 3.50 },
      { id: "hot-chocolate", name: "Hot Chocolate", price: 4.00 },
      { id: "orange-juice", name: "Orange Juice", price: 4.50 },
    ],
  },
  sides: {
    name: "Sides",
    items: [
      { id: "rice", name: "Rice", price: 3.25 },
      { id: "beans", name: "Beans", price: 3.25 },
      { id: "rice-and-beans", name: "Rice & Beans", price: 6.50 },
      { id: "tamal", name: "Tamal", price: 3.25 },
      { id: "sour-cream", name: "Sour Cream", price: 1.99 },
      { id: "pico-de-gallo", name: "Pico de Gallo", price: 2.50 },
      { id: "tortillas", name: "Tortillas", price: 0.00 },
      { id: "fries", name: "Fries", price: 4.50 },
      { id: "shredded-cheese", name: "Shredded Cheese", price: 1.99 },
      { id: "jalapenos", name: "Jalape\u00f1os", price: 1.50 },
      { id: "eggs-and-bacon", name: "Eggs & Bacon", price: 5.95 },
      { id: "avocado-slices", name: "Avocado Slices", price: 4.00 },
    ],
  },
}

export default function AdminMenuPage() {
  const { toast } = useToast()
  const [unavailableItems, setUnavailableItems] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)
  const [togglingItems, setTogglingItems] = useState<Set<string>>(new Set())
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  useEffect(() => {
    fetchAvailability()
  }, [])

  const fetchAvailability = async () => {
    try {
      const res = await fetch("/api/menu/availability")
      const data = await res.json()
      setUnavailableItems(new Set(data.unavailableItems || []))
    } catch (error) {
      console.error("Failed to fetch availability:", error)
    } finally {
      setLoading(false)
    }
  }

  const toggleAvailability = async (menuItemId: string, currentlyAvailable: boolean) => {
    setTogglingItems((prev) => new Set(prev).add(menuItemId))

    try {
      const res = await fetch("/api/menu/availability/toggle", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ menuItemId, isAvailable: !currentlyAvailable }),
      })

      if (res.ok) {
        setUnavailableItems((prev) => {
          const next = new Set(prev)
          if (!currentlyAvailable) {
            next.delete(menuItemId)
          } else {
            next.add(menuItemId)
          }
          return next
        })

        toast({
          title: !currentlyAvailable ? "Item unlocked" : "Item locked",
          description: !currentlyAvailable
            ? "Customers can now order this item."
            : "This item is now hidden from customers.",
          duration: 2000,
        })
      } else {
        toast({
          title: "Error",
          description: "Failed to update item availability.",
          variant: "destructive",
          duration: 3000,
        })
      }
    } catch {
      toast({
        title: "Error",
        description: "Failed to update item availability.",
        variant: "destructive",
        duration: 3000,
      })
    } finally {
      setTogglingItems((prev) => {
        const next = new Set(prev)
        next.delete(menuItemId)
        return next
      })
    }
  }

  const totalItems = Object.values(MENU_CATEGORIES).reduce((sum, cat) => sum + cat.items.length, 0)
  const lockedCount = unavailableItems.size

  // Filter items based on search and category
  const getFilteredCategories = () => {
    const query = searchQuery.toLowerCase()
    const filtered: typeof MENU_CATEGORIES = {}

    for (const [key, category] of Object.entries(MENU_CATEGORIES)) {
      if (selectedCategory !== "all" && key !== selectedCategory) continue

      const matchingItems = category.items.filter(
        (item) => item.name.toLowerCase().includes(query) || item.id.toLowerCase().includes(query),
      )

      if (matchingItems.length > 0) {
        filtered[key] = { ...category, items: matchingItems }
      }
    }

    return filtered
  }

  const filteredCategories = getFilteredCategories()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="h-8 w-8 animate-spin text-fogon-orange" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
          <p className="text-gray-500 mt-1">Lock or unlock menu items to control what customers can order.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-sm px-3 py-1.5">
            {totalItems} items total
          </Badge>
          {lockedCount > 0 && (
            <Badge variant="destructive" className="text-sm px-3 py-1.5">
              <Lock className="h-3 w-3 mr-1" />
              {lockedCount} locked
            </Badge>
          )}
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search menu items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm bg-white"
        >
          <option value="all">All Categories</option>
          {Object.entries(MENU_CATEGORIES).map(([key, cat]) => (
            <option key={key} value={key}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Menu Categories */}
      {Object.entries(filteredCategories).map(([categoryKey, category]) => (
        <Card key={categoryKey}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <ChefHat className="h-5 w-5 text-fogon-orange" />
              {category.name}
              <Badge variant="secondary" className="ml-auto text-xs">
                {category.items.filter((i) => unavailableItems.has(i.id)).length > 0
                  ? `${category.items.filter((i) => unavailableItems.has(i.id)).length} locked`
                  : "All available"}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-gray-100">
              {category.items.map((item) => {
                const isAvailable = !unavailableItems.has(item.id)
                const isToggling = togglingItems.has(item.id)

                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between py-3 px-2 rounded-md transition-colors ${
                      !isAvailable ? "bg-red-50/50" : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {isAvailable ? (
                        <Unlock className="h-4 w-4 text-green-600 flex-shrink-0" />
                      ) : (
                        <Lock className="h-4 w-4 text-red-500 flex-shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p
                          className={`font-medium truncate ${!isAvailable ? "text-gray-400 line-through" : "text-gray-900"}`}
                        >
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500">${item.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className={`text-xs font-medium ${isAvailable ? "text-green-600" : "text-red-500"}`}>
                        {isAvailable ? "Available" : "Locked"}
                      </span>
                      <Switch
                        checked={isAvailable}
                        onCheckedChange={() => toggleAvailability(item.id, isAvailable)}
                        disabled={isToggling}
                        className="data-[state=checked]:bg-green-600 data-[state=unchecked]:bg-red-400"
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      ))}

      {Object.keys(filteredCategories).length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <Search className="h-12 w-12 mx-auto mb-3 text-gray-300" />
          <p className="text-lg font-medium">No items found</p>
          <p className="text-sm">Try a different search term or category.</p>
        </div>
      )}
    </div>
  )
}
