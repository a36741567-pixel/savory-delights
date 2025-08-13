import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ReservationForm } from "@/components/reservation-form"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Users, Calendar, Phone } from "lucide-react"

export const metadata: Metadata = {
  title: "Reservations | Savory Delights - Book Your Table NYC",
  description:
    "Make a reservation at Savory Delights fine dining restaurant in New York. Book your table online or call us for the ultimate culinary experience.",
  keywords:
    "restaurant reservations NYC, book table Savory Delights, fine dining reservations New York, Manhattan restaurant booking",
  alternates: {
    canonical: "/reservations",
  },
}

export default function ReservationsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-5xl md:text-6xl font-bold text-gray-900 mb-6">Make a Reservation</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Secure your table at New York's premier fine dining destination. We look forward to creating an
              unforgettable experience for you.
            </p>
          </div>
        </div>
      </section>

      {/* Reservation Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Reservation Form */}
            <div>
              <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-8">Book Your Table</h2>
              <ReservationForm />
            </div>

            {/* Restaurant Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-8">Reservation Information</h2>

                <div className="space-y-6">
                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Clock className="h-6 w-6 text-amber-600 mt-1" />
                        <div>
                          <h3 className="font-semibold text-lg mb-2">Operating Hours</h3>
                          <div className="space-y-1 text-gray-600">
                            <div className="flex justify-between">
                              <span>Monday - Thursday</span>
                              <span>5:00 PM - 10:00 PM</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Friday - Saturday</span>
                              <span>5:00 PM - 11:00 PM</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Sunday</span>
                              <span>4:00 PM - 9:00 PM</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Users className="h-6 w-6 text-amber-600 mt-1" />
                        <div>
                          <h3 className="font-semibold text-lg mb-2">Party Size</h3>
                          <p className="text-gray-600">
                            We accommodate parties of 1-8 guests. For larger groups, please call us directly to discuss
                            private dining options.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Calendar className="h-6 w-6 text-amber-600 mt-1" />
                        <div>
                          <h3 className="font-semibold text-lg mb-2">Advance Booking</h3>
                          <p className="text-gray-600">
                            Reservations can be made up to 30 days in advance. We recommend booking early, especially
                            for weekend dining.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Phone className="h-6 w-6 text-amber-600 mt-1" />
                        <div>
                          <h3 className="font-semibold text-lg mb-2">Need Assistance?</h3>
                          <p className="text-gray-600 mb-2">
                            Call us at <strong>(212) 555-0123</strong> for:
                          </p>
                          <ul className="text-gray-600 space-y-1 text-sm">
                            <li>• Special dietary requirements</li>
                            <li>• Private dining inquiries</li>
                            <li>• Large party reservations</li>
                            <li>• Special occasion arrangements</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Policies */}
              <div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-6">Reservation Policies</h3>
                <Card className="border-0 shadow-sm bg-amber-50">
                  <CardContent className="p-6">
                    <div className="space-y-4 text-sm text-gray-700">
                      <div>
                        <strong>Dress Code:</strong> Smart casual to formal attire. Jackets are recommended for
                        gentlemen.
                      </div>
                      <div>
                        <strong>Cancellation:</strong> Please provide at least 24 hours notice for cancellations to
                        avoid a cancellation fee.
                      </div>
                      <div>
                        <strong>Late Arrivals:</strong> Tables are held for 15 minutes past reservation time. Late
                        arrivals may result in reduced dining time.
                      </div>
                      <div>
                        <strong>Special Occasions:</strong> Let us know about birthdays, anniversaries, or other
                        celebrations when booking.
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
