import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { OrderMenu } from "@/components/order-menu"

export const metadata: Metadata = {
  title: "Order Online | Savory Delights - Fine Dining Delivery NYC",
  description:
    "Order online from Savory Delights fine dining restaurant in New York. Enjoy our gourmet dishes delivered to your door with our premium delivery service.",
  keywords:
    "order online NYC, fine dining delivery, Savory Delights delivery, gourmet food delivery New York, luxury restaurant delivery",
  alternates: {
    canonical: "/order",
  },
}

export default function OrderPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-5xl md:text-6xl font-bold text-gray-900 mb-6">Order Online</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience Savory Delights from the comfort of your home. Our gourmet dishes are carefully prepared and
              delivered with the same attention to detail you'd expect from our restaurant.
            </p>
          </div>
        </div>
      </section>

      {/* Order Menu */}
      <div className="container mx-auto px-4">
        <OrderMenu />
      </div>

      <Footer />
    </div>
  )
}
