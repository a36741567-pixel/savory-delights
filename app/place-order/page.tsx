import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PlaceOrderForm } from "@/components/place-order-form"

export const metadata: Metadata = {
  title: "Place Order | Savory Delights - Fine Dining Restaurant NYC",
  description:
    "Complete your order at Savory Delights. Enter your details and enjoy our gourmet cuisine delivered to your door.",
  keywords: "place order, food delivery NYC, Savory Delights order, fine dining delivery",
  alternates: {
    canonical: "/place-order",
  },
}

export default function PlaceOrderPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <PlaceOrderForm />
      <Footer />
    </div>
  )
}
