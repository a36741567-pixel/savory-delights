import Link from "next/link"
import { CheckCircle } from "lucide-react"

export const metadata = {
  title: "Thank You - Savory Delights",
  description: "Thank you for your reservation request at Savory Delights.",
}

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center p-4">
      <div className="text-center max-w-md mx-auto">
        <div className="mb-8">
          <CheckCircle className="w-24 h-24 text-green-500 mx-auto drop-shadow-lg" />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-tight">
          Your reservation request has been sent successfully!
        </h1>

        <p className="text-lg text-gray-600 mb-12">We will contact you soon.</p>

        <Link
          href="/"
          className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-semibold py-4 px-8 rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
