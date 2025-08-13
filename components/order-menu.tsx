"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { OptimizedImage } from "@/components/optimized-image"
import { Plus, Star } from "lucide-react"
import { getMenuByCategory, dietaryLegend } from "@/data/menu-data"

export function OrderMenu() {
  const [activeTab, setActiveTab] = useState("appetizers")
  const router = useRouter()

  const menuItems = useMemo(
    () => ({
      appetizers: getMenuByCategory("appetizers"),
      mains: getMenuByCategory("mains"),
      desserts: getMenuByCategory("desserts"),
    }),
    [],
  )

  const handleAddToCart = (item: any) => {
    sessionStorage.setItem("selectedItem", JSON.stringify(item))
    router.push("/place-order")
  }

  const formatPrice = (price: number) => `$${price.toFixed(2)}`

  const renderMenuItems = useMemo(
    () => (items: any[]) => (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Card key={item.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <OptimizedImage src={item.image} alt={item.name} height={192} className="h-48" fill />
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-playfair text-xl font-bold">{item.name}</h3>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm text-gray-600">{item.rating}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
              <div className="flex items-center gap-2 mb-4">
                {item.dietary.map((diet: string) => (
                  <Badge key={diet} className={`text-xs ${dietaryLegend[diet as keyof typeof dietaryLegend].color}`}>
                    {diet}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-amber-600">{formatPrice(item.price)}</span>
                <Button
                  onClick={() => handleAddToCart(item)}
                  className="bg-amber-600 hover:bg-amber-700 cursor-pointer"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    ),
    [],
  )

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-4">Our Menu</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our carefully curated selection of gourmet dishes, each prepared with the finest ingredients and
            delivered fresh to your door.
          </p>

          {/* Dietary Legend */}
          <div className="flex justify-center gap-4 mt-8">
            {Object.entries(dietaryLegend).map(([key, info]) => (
              <Badge key={key} className={info.color}>
                {key} - {info.label}
              </Badge>
            ))}
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12">
            <TabsTrigger value="appetizers" className="text-lg">
              Appetizers
            </TabsTrigger>
            <TabsTrigger value="mains" className="text-lg">
              Main Courses
            </TabsTrigger>
            <TabsTrigger value="desserts" className="text-lg">
              Desserts
            </TabsTrigger>
          </TabsList>

          <TabsContent value="appetizers" className="space-y-8">
            <div className="text-center">
              <h3 className="font-playfair text-3xl font-bold text-amber-700 mb-4">Appetizers</h3>
              <p className="text-gray-600 mb-8">Start your meal with our exquisite selection of appetizers</p>
            </div>
            {renderMenuItems(menuItems.appetizers)}
          </TabsContent>

          <TabsContent value="mains" className="space-y-8">
            <div className="text-center">
              <h3 className="font-playfair text-3xl font-bold text-amber-700 mb-4">Main Courses</h3>
              <p className="text-gray-600 mb-8">Our signature dishes crafted by our award-winning chefs</p>
            </div>
            {renderMenuItems(menuItems.mains)}
          </TabsContent>

          <TabsContent value="desserts" className="space-y-8">
            <div className="text-center">
              <h3 className="font-playfair text-3xl font-bold text-amber-700 mb-4">Desserts</h3>
              <p className="text-gray-600 mb-8">End your meal on a sweet note with our decadent desserts</p>
            </div>
            {renderMenuItems(menuItems.desserts)}
          </TabsContent>
        </Tabs>

        {/* Delivery Info */}
        <div className="mt-16 bg-amber-50 rounded-lg p-8 text-center">
          <h3 className="font-playfair text-2xl font-bold text-amber-800 mb-4">Delivery Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-amber-700">
            <div>
              <strong>Delivery Area:</strong>
              <br />
              Manhattan & Brooklyn
            </div>
            <div>
              <strong>Delivery Time:</strong>
              <br />
              45-60 minutes
            </div>
            <div>
              <strong>Minimum Order:</strong>
              <br />
              $50.00
            </div>
          </div>
          <p className="text-sm text-amber-600 mt-4">
            * Delivery fee of $8.99 applies. Free delivery on orders over $100.
          </p>
        </div>
      </div>
    </section>
  )
}
