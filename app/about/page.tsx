import type { Metadata } from "next"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Clock, Heart } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us | Savory Delights - Fine Dining Restaurant Story",
  description:
    "Learn about Savory Delights' history, our award-winning chef, and our commitment to exceptional fine dining in New York City.",
  keywords:
    "about Savory Delights, restaurant history NYC, fine dining chef, restaurant story New York, culinary team Manhattan",
  alternates: {
    canonical: "/about",
  },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/placeholder.svg?height=800&width=1920"
          alt="Chef at Savory Delights"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6">Our Story</h1>
          <p className="text-xl md:text-2xl font-light">A Legacy of Culinary Excellence</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-6">Welcome to Savory Delights</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Since opening our doors in 2010, Savory Delights has been Manhattan's premier destination for exceptional
              fine dining. Our journey began with a simple vision: to create an unforgettable culinary experience that
              celebrates the artistry of food, the warmth of hospitality, and the joy of sharing extraordinary moments.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h3 className="font-playfair text-3xl font-bold text-gray-900 mb-6">Our Philosophy</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                At Savory Delights, we believe that dining is more than just a meal—it's an experience that engages all
                the senses. Every dish tells a story, crafted with passion, precision, and the finest ingredients
                sourced from local farms and trusted suppliers around the world.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our commitment to excellence extends beyond the kitchen to every aspect of your visit, from our
                carefully curated wine selection to our attentive service that anticipates your every need.
              </p>
            </div>
            <div className="relative h-96">
              <Image
                src="/placeholder.svg?height=600&width=800"
                alt="Savory Delights Dining Room"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 lg:h-[500px]">
              <Image
                src="/placeholder.svg?height=600&width=500"
                alt="Chef Marcus Thompson"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-6">Meet Chef Marcus Thompson</h2>
              <p className="text-xl text-amber-600 mb-6 font-semibold">Executive Chef & Culinary Director</p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                With over 20 years of culinary experience, Chef Marcus Thompson brings a wealth of knowledge and
                creativity to Savory Delights. Trained at the Culinary Institute of America and having worked in
                Michelin-starred restaurants across Europe, Chef Marcus combines classical French techniques with modern
                innovation.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                His philosophy centers on respecting ingredients, honoring traditions while embracing creativity, and
                creating dishes that not only taste exceptional but tell a story. Under his leadership, Savory Delights
                has earned numerous accolades and a loyal following of discerning diners.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <Award className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                  <div className="font-semibold">James Beard</div>
                  <div className="text-sm text-gray-600">Nominee 2023</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <Award className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                  <div className="font-semibold">Michelin Guide</div>
                  <div className="text-sm text-gray-600">Recommended</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-6">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do at Savory Delights, from sourcing ingredients to serving our
              guests.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 border-0 shadow-lg">
              <CardContent className="pt-6">
                <Heart className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-4">Passion</h3>
                <p className="text-gray-600">Every dish is prepared with love and dedication to culinary excellence.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-0 shadow-lg">
              <CardContent className="pt-6">
                <Award className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-4">Quality</h3>
                <p className="text-gray-600">
                  We source only the finest ingredients and maintain the highest standards.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-0 shadow-lg">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-4">Service</h3>
                <p className="text-gray-600">
                  Our team is dedicated to providing exceptional hospitality and attention to detail.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 border-0 shadow-lg">
              <CardContent className="pt-6">
                <Clock className="h-12 w-12 text-amber-600 mx-auto mb-4" />
                <h3 className="font-semibold text-xl mb-4">Tradition</h3>
                <p className="text-gray-600">We honor culinary traditions while embracing innovation and creativity.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-6">Recognition & Awards</h2>
            <p className="text-xl text-gray-600">
              We're honored to be recognized by industry leaders and food critics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8 border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="font-semibold text-xl mb-2">James Beard Foundation</h3>
                <p className="text-gray-600 mb-2">Outstanding Restaurant Nominee</p>
                <p className="text-sm text-gray-500">2023</p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">⭐</div>
                <h3 className="font-semibold text-xl mb-2">Michelin Guide</h3>
                <p className="text-gray-600 mb-2">Recommended Restaurant</p>
                <p className="text-sm text-gray-500">2022-2024</p>
              </CardContent>
            </Card>

            <Card className="text-center p-8 border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="text-4xl mb-4">🍷</div>
                <h3 className="font-semibold text-xl mb-2">Wine Spectator</h3>
                <p className="text-gray-600 mb-2">Award of Excellence</p>
                <p className="text-sm text-gray-500">2021-2024</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
