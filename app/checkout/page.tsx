import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CheckoutForm } from "@/components/checkout-form"

export const metadata: Metadata = {
  title: "Checkout | Savory Delights - Complete Your Order",
  description:
    "Complete your order from Savory Delights fine dining restaurant. Secure checkout with multiple payment options for delivery in New York.",
  keywords: "checkout Savory Delights, complete order NYC, fine dining delivery checkout, secure payment restaurant",
  alternates: {
    canonical: "/checkout",
  },
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">Checkout</h1>
            <p className="text-xl text-gray-600">Complete your order and enjoy fine dining at home</p>
          </div>
        </div>
      </section>

      {/* Checkout Form */}
      <CheckoutForm />

      <Footer />
    </div>
  )
}
