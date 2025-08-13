import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Order Placed Successfully | Savory Delights",
  description: "Your order has been placed successfully at Savory Delights restaurant.",
}

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-4">
      <div className="text-center max-w-md mx-auto">
        {/* Blue Checkmark Icon */}
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        {/* Success Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 leading-tight">
          Your order has been placed successfully!
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">We will process your order and contact you soon.</p>

        {/* Back to Home Button */}
        <Link
          href="/"
          className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          Back to Home
        </Link>

        {/* Additional Info */}
        <div className="mt-8 text-sm text-gray-500">
          <p>Order confirmation details have been sent to your email.</p>
        </div>
      </div>
    </div>
  )
}
