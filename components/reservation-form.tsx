"use client"

import type React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"
import { toast } from "@/hooks/use-toast"
import { Calendar, Clock, Sparkles, CheckCircle2, Loader2 } from "lucide-react"

export function ReservationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      // Try Formspree first
      const response = await fetch("https://formspree.io/f/myzpowvo", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })

      if (response.ok) {
        // Success - redirect to thank you page
        window.location.href = "/thankyou"
      } else {
        throw new Error("Formspree submission failed")
      }
    } catch (error) {
      // Fallback - send to our internal API and show notification
      try {
        const reservationData = {
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          date: formData.get("date"),
          time: formData.get("time"),
          partySize: formData.get("partySize"),
          occasion: formData.get("occasion"),
          requests: formData.get("requests"),
        }

        await fetch("/api/send-reservation-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(reservationData),
        })

        toast({
          title: "Reservation Request Sent!",
          description: "Message Sent Successfully! We'll Get Back To You Within 24 Hours.",
          duration: 5000,
        })

        form.reset()
      } catch (fallbackError) {
        toast({
          title: "Error",
          description: "There was an issue sending your reservation. Please try again or call us directly.",
          variant: "destructive",
          duration: 5000,
        })
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="border-0 shadow-2xl bg-gradient-to-br from-white to-amber-50/30 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600"></div>
      <CardContent className="p-8 sm:p-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full mb-6 shadow-lg">
              <Calendar className="h-8 w-8 text-white" />
            </div>
            <h2 className="font-cormorant text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Reserve Your Table</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Experience culinary excellence in Manhattan's most prestigious dining destination. Let us create an
              unforgettable evening for you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-amber-100">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <CheckCircle2 className="h-5 w-5 text-amber-600 mr-2" />
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700">
                    First Name *
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 hover:border-amber-300 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900 placeholder-gray-500"
                    placeholder="Enter your first name"
                  />
                </div>

                <div className="space-y-3">
                  <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700">
                    Last Name *
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 hover:border-amber-300 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900 placeholder-gray-500"
                    placeholder="Enter your last name"
                  />
                </div>

                <div className="space-y-3">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 hover:border-amber-300 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900 placeholder-gray-500"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="space-y-3">
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 hover:border-amber-300 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900 placeholder-gray-500"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>
            </div>

            {/* Reservation Details */}
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-amber-100">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Clock className="h-5 w-5 text-amber-600 mr-2" />
                Reservation Details
              </h3>
              <div className="space-y-6">
                {/* First row: Date and Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label htmlFor="date" className="block text-sm font-semibold text-gray-700">
                      Preferred Date *
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 hover:border-amber-300 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900 text-base font-medium min-h-[56px] min-w-[200px]"
                      style={{
                        colorScheme: "light",
                        fontSize: "16px",
                      }}
                    />
                  </div>

                  <div className="space-y-3">
                    <label htmlFor="time" className="block text-sm font-semibold text-gray-700">
                      Preferred Time *
                    </label>
                    <select
                      id="time"
                      name="time"
                      required
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 hover:border-amber-300 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900 text-base font-medium min-h-[56px]"
                    >
                      <option value="">Select time</option>
                      <option value="5:00 PM">5:00 PM</option>
                      <option value="5:30 PM">5:30 PM</option>
                      <option value="6:00 PM">6:00 PM</option>
                      <option value="6:30 PM">6:30 PM</option>
                      <option value="7:00 PM">7:00 PM</option>
                      <option value="7:30 PM">7:30 PM</option>
                      <option value="8:00 PM">8:00 PM</option>
                      <option value="8:30 PM">8:30 PM</option>
                      <option value="9:00 PM">9:00 PM</option>
                      <option value="9:30 PM">9:30 PM</option>
                    </select>
                  </div>
                </div>

                {/* Second row: Party Size */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label htmlFor="partySize" className="block text-sm font-semibold text-gray-700">
                      Party Size *
                    </label>
                    <select
                      id="partySize"
                      name="partySize"
                      required
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 hover:border-amber-300 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900 text-base font-medium min-h-[56px]"
                    >
                      <option value="">Select guests</option>
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="7">7 Guests</option>
                      <option value="8">8 Guests</option>
                      <option value="8+">8+ Guests (Private Dining)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Special Occasion & Requests */}
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 border border-amber-100">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Sparkles className="h-5 w-5 text-amber-600 mr-2" />
                Special Details
              </h3>
              <div className="space-y-6">
                <div className="space-y-3">
                  <label htmlFor="occasion" className="block text-sm font-semibold text-gray-700">
                    Special Occasion
                  </label>
                  <select
                    id="occasion"
                    name="occasion"
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 hover:border-amber-300 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900"
                  >
                    <option value="">Select occasion (optional)</option>
                    <option value="birthday">Birthday Celebration</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="business">Business Dinner</option>
                    <option value="date">Romantic Date</option>
                    <option value="engagement">Engagement</option>
                    <option value="celebration">Special Celebration</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label htmlFor="requests" className="block text-sm font-semibold text-gray-700">
                    Special Requests & Dietary Requirements
                  </label>
                  <textarea
                    id="requests"
                    name="requests"
                    rows={4}
                    placeholder="Please let us know about any allergies, dietary restrictions, seating preferences, or special requests to make your evening perfect..."
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 hover:border-amber-300 transition-all duration-300 resize-vertical bg-white/80 backdrop-blur-sm text-gray-900 placeholder-gray-500"
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 disabled:from-amber-300 disabled:to-amber-400 disabled:cursor-not-allowed text-white font-bold py-5 px-8 rounded-xl transition-all duration-300 cursor-pointer focus:outline-none focus:ring-4 focus:ring-amber-500/50 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 disabled:transform-none flex items-center justify-center space-x-3 text-lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-6 w-6 animate-spin" />
                    <span>Securing Your Table...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="h-6 w-6" />
                    <span>Reserve Your Table</span>
                  </>
                )}
              </button>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-sm text-amber-800 text-center leading-relaxed">
                <strong>Reservation Policy:</strong> All reservations are subject to availability and confirmation.
                We'll contact you within 2 hours to confirm your booking. For parties of 8 or more, please call us
                directly at
                <a href="tel:+12125550123" className="font-semibold hover:underline ml-1">
                  (212) 555-0123
                </a>
                .
              </p>
            </div>
          </form>
        </div>
      </CardContent>
    </Card>
  )
}
