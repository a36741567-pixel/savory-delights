import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CheckCircle, Clock, Phone, Mail } from "lucide-react"

export const metadata: Metadata = {
  title: "Order Confirmed | Savory Delights - Thank You for Your Order",
  description:
    "Your order from Savory Delights has been confirmed. We're preparing your gourmet meal with care and will deliver it fresh to your door.",
  keywords: "order confirmed, Savory Delights confirmation, fine dining order status",
  alternates: {
    canonical: "/order-confirmation",
  },
}

export default function OrderConfirmationPage() {
  // Generate a random order number for demo purposes
  const orderNumber = `SD${Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0")}`

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="py-20">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <CheckCircle className="h-16 w-16 text-green-600" />
            </div>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 mb-4">Order Confirmed!</h1>
            <p className="text-xl text-gray-600">
              Thank you for choosing Savory Delights. Your order has been received and is being prepared with care.
            </p>
          </div>

          <Card className="shadow-lg mb-8">
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-2">Order #{orderNumber}</h2>
                <p className="text-gray-600">
                  We've sent a confirmation email with your order details and tracking information.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-center space-x-4 p-6 bg-amber-50 rounded-lg">
                  <Clock className="h-6 w-6 text-amber-600" />
                  <div className="text-center">
                    <div className="font-semibold text-amber-800">Estimated Delivery Time</div>
                    <div className="text-amber-700">45-60 minutes</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center p-6 border rounded-lg">
                    <Phone className="h-6 w-6 text-amber-600 mx-auto mb-2" />
                    <div className="font-semibold mb-1">Questions about your order?</div>
                    <div className="text-sm text-gray-600 mb-2">Call us at</div>
                    <a href="tel:+12125550123" className="text-amber-600 font-medium">
                      (212) 555-0123
                    </a>
                  </div>

                  <div className="text-center p-6 border rounded-lg">
                    <Mail className="h-6 w-6 text-amber-600 mx-auto mb-2" />
                    <div className="font-semibold mb-1">Order updates</div>
                    <div className="text-sm text-gray-600 mb-2">We'll send updates to</div>
                    <div className="text-amber-600 font-medium">your email</div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-lg mb-4">What happens next?</h3>
                  <div className="space-y-3 text-sm text-gray-700">
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-amber-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        1
                      </div>
                      <div>
                        <strong>Order Preparation:</strong> Our chefs are now preparing your meal with the finest
                        ingredients and attention to detail.
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-amber-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        2
                      </div>
                      <div>
                        <strong>Quality Check:</strong> Each dish is carefully inspected to ensure it meets our high
                        standards before packaging.
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-amber-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        3
                      </div>
                      <div>
                        <strong>On the Way:</strong> Your order will be carefully packaged and delivered fresh to your
                        door by our professional delivery team.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="outline">
                <Link href="/order">Order Again</Link>
              </Button>
              <Button asChild>
                <Link href="/">Return Home</Link>
              </Button>
            </div>
            <p className="text-sm text-gray-600">
              Thank you for choosing Savory Delights. We hope you enjoy your meal!
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
