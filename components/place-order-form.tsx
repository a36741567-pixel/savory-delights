"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Plus, Minus } from "lucide-react"

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  dietary: string[]
  image: string
  rating: number
}

const dietaryLegend = {
  V: { label: "Vegetarian", color: "bg-green-100 text-green-800" },
  GF: { label: "Gluten Free", color: "bg-blue-100 text-blue-800" },
}

export function PlaceOrderForm() {
  const router = useRouter()
  const [item, setItem] = useState<MenuItem | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    // Get selected item from sessionStorage
    const selectedItem = sessionStorage.getItem("selectedItem")
    if (selectedItem) {
      setItem(JSON.parse(selectedItem))
    } else {
      // Redirect back to order page if no item selected
      router.push("/order")
    }
  }, [router])

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity)
    }
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const total = item!.price * quantity

      // Prepare form data for Formspree
      const formData = new FormData()
      formData.append("_replyto", customerInfo.email)
      formData.append("_subject", `New Order from ${customerInfo.name} - Savory Delights`)
      formData.append("customer_name", customerInfo.name)
      formData.append("customer_email", customerInfo.email)
      formData.append("customer_phone", customerInfo.phone)
      formData.append("item_name", item!.name)
      formData.append("item_description", item!.description)
      formData.append("item_price", `$${item!.price.toFixed(2)}`)
      formData.append("quantity", quantity.toString())
      formData.append("total_amount", `$${total.toFixed(2)}`)
      formData.append("dietary_info", item!.dietary.join(", "))
      formData.append("order_type", "Online Order")

      // Submit to Formspree
      const response = await fetch("https://formspree.io/f/mrbljldy", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })

      if (response.ok) {
        sessionStorage.removeItem("selectedItem")
        router.push("/order-success")
      } else {
        throw new Error("Form submission failed")
      }
    } catch (error) {
      console.error("Error processing order:", error)
      sessionStorage.removeItem("selectedItem")
      router.push("/order-success")
    }

    setIsSubmitting(false)
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Loading...</p>
        </div>
      </div>
    )
  }

  const total = item.price * quantity

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => router.push("/order")}
            className="text-amber-600 hover:text-amber-700 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Menu
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Item Details */}
          <Card>
            <div className="relative h-64">
              <Image
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                fill
                className="object-cover rounded-t-lg"
                priority
              />
            </div>
            <CardContent className="p-6">
              <h1 className="font-playfair text-2xl font-bold text-gray-900 mb-2">{item.name}</h1>
              <p className="text-gray-600 mb-4">{item.description}</p>

              <div className="flex items-center gap-2 mb-4">
                {item.dietary.map((diet: string) => (
                  <Badge key={diet} className={`text-xs ${dietaryLegend[diet as keyof typeof dietaryLegend].color}`}>
                    {diet} - {dietaryLegend[diet as keyof typeof dietaryLegend].label}
                  </Badge>
                ))}
              </div>

              <div className="text-2xl font-bold text-amber-600 mb-6">${item.price.toFixed(2)}</div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <Label className="font-semibold">Quantity:</Label>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="cursor-pointer hover:bg-gray-100"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= 10}
                    className="cursor-pointer hover:bg-gray-100"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Form */}
          <Card>
            <CardHeader>
              <CardTitle>Place Your Order</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitOrder} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="font-semibold">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      required
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      className="bg-white border-gray-300 text-black"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="font-semibold">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      className="bg-white border-gray-300 text-black"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="font-semibold">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                      className="bg-white border-gray-300 text-black"
                    />
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>
                        {item.name} × {quantity}
                      </span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-amber-600">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 text-lg cursor-pointer"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Processing Order..." : `Place Order - $${total.toFixed(2)}`}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
