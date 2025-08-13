import type { Metadata } from "next"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Car, Train } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Us | Savory Delights - Fine Dining Restaurant NYC",
  description:
    "Contact Savory Delights restaurant in New York. Find our location, hours, phone number, and get directions to our Manhattan fine dining establishment.",
  keywords:
    "contact Savory Delights, restaurant location NYC, Manhattan restaurant address, fine dining contact New York",
  alternates: {
    canonical: "/contact",
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="font-playfair text-5xl md:text-6xl font-bold text-gray-900 mb-6">Contact Us</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We'd love to hear from you. Get in touch with us for reservations, inquiries, or to learn more about our
              private dining options.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-8">Get in Touch</h2>

                <div className="space-y-6">
                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <MapPin className="h-6 w-6 text-amber-600 mt-1" />
                        <div>
                          <h3 className="font-semibold text-lg mb-2">Address</h3>
                          <p className="text-gray-600">
                            123 Fine Dining Avenue
                            <br />
                            Manhattan, NY 10001
                            <br />
                            United States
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
                          <h3 className="font-semibold text-lg mb-2">Phone</h3>
                          <p className="text-gray-600">
                            <a href="tel:+12125550123" className="hover:text-amber-600 transition-colors">
                              (212) 555-0123
                            </a>
                          </p>
                          <p className="text-sm text-gray-500 mt-1">Available during business hours</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Mail className="h-6 w-6 text-amber-600 mt-1" />
                        <div>
                          <h3 className="font-semibold text-lg mb-2">Email</h3>
                          <p className="text-gray-600">
                            <a href="mailto:info@savorydelights.com" className="hover:text-amber-600 transition-colors">
                              info@savorydelights.com
                            </a>
                          </p>
                          <p className="text-sm text-gray-500 mt-1">We'll respond within 24 hours</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Clock className="h-6 w-6 text-amber-600 mt-1" />
                        <div>
                          <h3 className="font-semibold text-lg mb-2">Hours</h3>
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
                </div>
              </div>

              {/* Transportation */}
              <div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-6">Getting Here</h3>
                <div className="space-y-4">
                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <Train className="h-5 w-5 text-amber-600" />
                        <div>
                          <strong>Subway:</strong>
                          <span className="text-gray-600 ml-2">N, Q, R, W to Times Square (5 min walk)</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <Car className="h-5 w-5 text-amber-600" />
                        <div>
                          <strong>Parking:</strong>
                          <span className="text-gray-600 ml-2">Valet service available ($25)</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-8">Send us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-4">Find Us</h2>
            <p className="text-xl text-gray-600">
              Located in the heart of Manhattan, easily accessible by subway and car.
            </p>
          </div>

          <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/placeholder.svg?height=600&width=1200"
              alt="Map showing Savory Delights location in Manhattan"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-amber-600 text-white px-4 py-2 rounded-lg shadow-lg">
                <MapPin className="h-5 w-5 inline mr-2" />
                Savory Delights
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
