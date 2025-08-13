"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Star, Plus, Minus, ShoppingCart } from "lucide-react"
import { toast } from "@/hooks/use-toast"

const dietaryLegend = {
  V: { label: "Vegetarian", color: "bg-green-100 text-green-800" },
  GF: { label: "Gluten Free", color: "bg-blue-100 text-blue-800" },
}

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  dietary: string[]
  image: string
  rating: number
}

interface IndividualOrderPageProps {
  item: MenuItem
}

export function IndividualOrderPage({ item }: IndividualOrderPageProps) {
  const [quantity, setQuantity] = useState(1)
  const [specialInstructions, setSpecialInstructions] = useState("")
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
  })
  const [orderType, setOrderType] = useState("delivery")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const subtotal = item.price * quantity
  const tax = subtotal * 0.08875 // NYC tax rate
  const deliveryFee = orderType === "delivery" ? 8.99 : 0
  const total = subtotal + tax + deliveryFee

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity)
    }
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    toast({
      title: "Order Placed Successfully!",
      description: "Your order has been confirmed. You'll receive a confirmation email shortly.",
    })

    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <Link href="/order" className="inline-flex items-center text-amber-600 hover:text-amber-700 cursor-pointer">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Menu
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Item Details */}
          <div>
            <Card className="overflow-hidden">
              <div className="relative h-80">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h1 className="font-playfair text-3xl font-bold text-gray-900">{item.name}</h1>
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                    <span className="text-lg font-semibold">{item.rating}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-lg mb-6">{item.description}</p>

                <div className="flex items-center gap-2 mb-6">
                  {item.dietary.map((diet: string) => (
                    <Badge key={diet} className={`${dietaryLegend[diet as keyof typeof dietaryLegend].color}`}>
                      {diet} - {dietaryLegend[diet as keyof typeof dietaryLegend].label}
                    </Badge>
                  ))}
                </div>

                <div className="text-3xl font-bold text-amber-600 mb-6">${item.price.toFixed(2)}</div>

                {/* Quantity Selector */}
                <div className="flex items-center gap-4 mb-6">
                  <Label className="text-lg font-semibold">Quantity:</Label>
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
                    <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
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

                {/* Special Instructions */}
                <div className="mb-6">
                  <Label htmlFor="instructions" className="text-lg font-semibold mb-2 block">
                    Special Instructions (Optional)
                  </Label>
                  <Textarea
                    id="instructions"
                    placeholder="Any special requests or dietary modifications..."
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="bg-white border-gray-300 text-black"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Form */}
          <div>
            <Card>
              <CardContent className="p-6">
                <h2 className="font-playfair text-2xl font-bold mb-6">Complete Your Order</h2>

                <form onSubmit={handleSubmitOrder} className="space-y-6">
                  {/* Order Type */}
                  <div>
                    <Label className="text-lg font-semibold mb-2 block">Order Type</Label>
                    <Select value={orderType} onValueChange={setOrderType}>
                      <SelectTrigger className="bg-white border-gray-300 text-black">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-gray-300">
                        <SelectItem value="delivery">Delivery</SelectItem>
                        <SelectItem value="pickup">Pickup</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Customer Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                  {orderType === "delivery" && (
                    <>
                      <div>
                        <Label htmlFor="address" className="font-semibold">
                          Delivery Address *
                        </Label>
                        <Input
                          id="address"
                          required
                          value={customerInfo.address}
                          onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                          className="bg-white border-gray-300 text-black"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="city" className="font-semibold">
                            City *
                          </Label>
                          <Input
                            id="city"
                            required
                            value={customerInfo.city}
                            onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                            className="bg-white border-gray-300 text-black"
                          />
                        </div>
                        <div>
                          <Label htmlFor="zipCode" className="font-semibold">
                            ZIP Code *
                          </Label>
                          <Input
                            id="zipCode"
                            required
                            value={customerInfo.zipCode}
                            onChange={(e) => setCustomerInfo({ ...customerInfo, zipCode: e.target.value })}
                            className="bg-white border-gray-300 text-black"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Order Summary */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>
                          {item.name} × {quantity}
                        </span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax (8.875%)</span>
                        <span>${tax.toFixed(2)}</span>
                      </div>
                      {orderType === "delivery" && (
                        <div className="flex justify-between">
                          <span>Delivery Fee</span>
                          <span>${deliveryFee.toFixed(2)}</span>
                        </div>
                      )}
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
                    {isSubmitting ? (
                      "Processing Order..."
                    ) : (
                      <>
                        <ShoppingCart className="h-5 w-5 mr-2" />
                        Place Order - ${total.toFixed(2)}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
