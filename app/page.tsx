import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative h-[75vh] sm:h-[85vh] lg:h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/90 via-amber-800/80 to-amber-900/90">
          <Image
            src="/luxurious-restaurant-hero.jpg"
            alt="Luxurious fine dining restaurant interior with crystal chandeliers and elegant seating"
            fill
            className="object-cover"
            priority
            quality={95}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/20" />
        </div>
        <div className="relative z-10 text-center text-white max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
          <h1 className="font-cormorant text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 sm:mb-8 text-shadow-luxury tracking-tight">
            Savory Delights
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl mb-6 sm:mb-8 font-light text-shadow-gold font-cormorant italic">
            Where Culinary Art Meets Unforgettable Experience
          </p>
          <p className="text-base sm:text-lg lg:text-xl mb-10 sm:mb-14 max-w-3xl mx-auto opacity-95 text-shadow-luxury leading-relaxed">
            Indulge in our Michelin-trained chef's masterfully crafted dishes, featuring the finest seasonal ingredients
            and innovative techniques in the heart of Manhattan's most prestigious dining district.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center animate-slide-up">
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 sm:px-10 py-4 text-lg font-semibold cursor-pointer hover-lift shadow-2xl border-0 rounded-xl"
            >
              <Link href="/reservations">Reserve Your Table</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-white/80 text-white hover:bg-white hover:text-amber-900 px-8 sm:px-10 py-4 text-lg font-semibold bg-white/10 backdrop-blur-sm cursor-pointer hover-lift rounded-xl"
            >
              <Link href="/menu">Explore Our Menu</Link>
            </Button>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="py-20 sm:py-28 bg-gradient-champagne">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20 animate-fade-in">
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 text-shadow-luxury">
              Signature Masterpieces
            </h2>
            <div className="w-24 h-1 bg-gradient-gold mx-auto mb-6"></div>
            <p className="text-xl sm:text-2xl text-gray-700 max-w-3xl mx-auto font-light leading-relaxed">
              Experience our chef's most celebrated creations, each dish a symphony of flavors crafted with passion,
              precision, and the finest ingredients
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            <Card className="overflow-hidden hover-lift hover-glow bg-white/90 backdrop-blur-sm border-0 shadow-xl animate-scale-in">
              <div className="relative h-72 overflow-hidden">
                <Image
                  src="/gourmet-beef-wellington.png"
                  alt="Beef Wellington"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <CardContent className="p-8">
                <h3 className="font-cormorant text-2xl font-bold mb-3 text-gray-900">Beef Wellington</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Prime beef tenderloin wrapped in pâté and golden puff pastry, served with seasonal root vegetables and
                  red wine jus
                </p>
                <div className="flex justify-between items-center">
                  <p className="text-amber-600 font-bold text-xl">£48</p>
                  <div className="flex text-amber-400 text-sm">{"★".repeat(5)}</div>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover-lift hover-glow bg-white/90 backdrop-blur-sm border-0 shadow-xl animate-scale-in [animation-delay:200ms]">
              <div className="relative h-72 overflow-hidden">
                <Image
                  src="/pan-seared-lobster.png"
                  alt="Lobster Thermidor"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <CardContent className="p-8">
                <h3 className="font-cormorant text-2xl font-bold mb-3 text-gray-900">Lobster Thermidor</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Fresh Maine lobster in a rich cognac cream sauce, gratinéed to perfection with aged Gruyère
                </p>
                <div className="flex justify-between items-center">
                  <p className="text-amber-600 font-bold text-xl">£65</p>
                  <div className="flex text-amber-400 text-sm">{"★".repeat(5)}</div>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover-lift hover-glow bg-white/90 backdrop-blur-sm border-0 shadow-xl animate-scale-in [animation-delay:400ms]">
              <div className="relative h-72 overflow-hidden">
                <Image
                  src="/chocolate-souffle-gold-leaf.png"
                  alt="Chocolate Soufflé"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              <CardContent className="p-8">
                <h3 className="font-cormorant text-2xl font-bold mb-3 text-gray-900">Chocolate Soufflé</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Decadent Valrhona dark chocolate soufflé with vanilla bean ice cream and edible gold leaf
                </p>
                <div className="flex justify-between items-center">
                  <p className="text-amber-600 font-bold text-xl">£18</p>
                  <div className="flex text-amber-400 text-sm">{"★".repeat(5)}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2015 in the heart of Manhattan, Savory Delights has been redefining fine dining with our
                innovative approach to classic cuisine. Our award-winning chef combines traditional techniques with
                modern creativity to create unforgettable culinary experiences.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Every dish tells a story, every ingredient is carefully sourced, and every meal is crafted with passion
                and precision. We believe dining is not just about food—it's about creating memories that last a
                lifetime.
              </p>
              <Button asChild className="bg-amber-600 hover:bg-amber-700 cursor-pointer">
                <Link href="/about">Learn More About Us</Link>
              </Button>
            </div>
            <div className="relative h-96 lg:h-[500px]">
              <Image
                src="/elegant-chef-kitchen.png"
                alt="Our Chef"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20 animate-fade-in">
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Acclaimed by Connoisseurs
            </h2>
            <div className="w-24 h-1 bg-gradient-gold mx-auto mb-6"></div>
            <p className="text-xl sm:text-2xl text-gray-700 max-w-3xl mx-auto font-light">
              Don't just take our word for it—hear from our distinguished guests and critics
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            <Card className="p-8 hover-lift bg-gradient-to-br from-white to-gray-50 border-0 shadow-xl animate-scale-in">
              <div className="flex items-center mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4">
                  <Image src="/testimonial-sarah.jpg" alt="Sarah Johnson" fill className="object-cover" />
                </div>
                <div>
                  <div className="flex text-amber-500 text-lg mb-1">{"★".repeat(5)}</div>
                  <span className="text-sm text-gray-500 font-medium">Michelin Guide</span>
                </div>
              </div>
              <p className="text-gray-700 mb-6 italic text-lg leading-relaxed">
                "An absolutely extraordinary dining experience. The attention to detail and quality of ingredients is
                unmatched. This is fine dining at its absolute finest."
              </p>
              <div className="font-bold text-gray-900 text-lg">Sarah Johnson</div>
              <div className="text-sm text-amber-600 font-medium">Food Critic, The Times</div>
            </Card>

            <Card className="p-8 hover-lift bg-gradient-to-br from-white to-gray-50 border-0 shadow-xl animate-scale-in [animation-delay:200ms]">
              <div className="flex items-center mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4">
                  <Image src="/testimonial-michael.jpg" alt="Michael Chen" fill className="object-cover" />
                </div>
                <div>
                  <div className="flex text-amber-500 text-lg mb-1">{"★".repeat(5)}</div>
                  <span className="text-sm text-gray-500 font-medium">OpenTable</span>
                </div>
              </div>
              <p className="text-gray-700 mb-6 italic text-lg leading-relaxed">
                "Savory Delights exceeded all expectations. The ambiance, service, and food were all exceptional.
                Perfect for the most special occasions."
              </p>
              <div className="font-bold text-gray-900 text-lg">Michael Chen</div>
              <div className="text-sm text-amber-600 font-medium">Business Executive</div>
            </Card>

            <Card className="p-8 hover-lift bg-gradient-to-br from-white to-gray-50 border-0 shadow-xl animate-scale-in [animation-delay:400ms]">
              <div className="flex items-center mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4">
                  <Image src="/testimonial-emily.jpg" alt="Emily Rodriguez" fill className="object-cover" />
                </div>
                <div>
                  <div className="flex text-amber-500 text-lg mb-1">{"★".repeat(5)}</div>
                  <span className="text-sm text-gray-500 font-medium">TripAdvisor</span>
                </div>
              </div>
              <p className="text-gray-700 mb-6 italic text-lg leading-relaxed">
                "Every course was a masterpiece. The chef's creativity and skill are evident in every bite. We'll
                definitely be returning very soon."
              </p>
              <div className="font-bold text-gray-900 text-lg">Emily Rodriguez</div>
              <div className="text-sm text-amber-600 font-medium">Food Blogger</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Instagram Gallery Section */}
      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20 animate-fade-in">
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Follow Our Culinary Journey
            </h2>
            <div className="w-24 h-1 bg-gradient-gold mx-auto mb-6"></div>
            <p className="text-xl sm:text-2xl text-gray-700 max-w-3xl mx-auto font-light">
              Get inspired by our latest creations on Instagram @savorydelightsnyc
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              "/instagram-1.jpg",
              "/instagram-2.jpg",
              "/instagram-3.jpg",
              "/instagram-4.jpg",
              "/instagram-5.jpg",
              "/instagram-6.jpg",
            ].map((src, index) => (
              <div
                key={index}
                className="relative aspect-square overflow-hidden rounded-lg hover-lift cursor-pointer group"
              >
                <Image
                  src={src || "/placeholder.svg"}
                  alt={`Instagram post ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.073-1.689-.073-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              asChild
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-3 cursor-pointer hover-lift rounded-xl"
            >
              <a href="https://instagram.com/savorydelightsnyc" target="_blank" rel="noopener noreferrer">
                Follow @savorydelightsnyc
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20 animate-fade-in">
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Exclusive Offers
            </h2>
            <div className="w-24 h-1 bg-gradient-gold mx-auto mb-6"></div>
            <p className="text-xl sm:text-2xl text-gray-700 max-w-3xl mx-auto font-light">
              Limited-time experiences crafted especially for our valued guests
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
            <Card className="overflow-hidden hover-lift bg-white border-0 shadow-2xl animate-scale-in">
              <div className="relative h-64 overflow-hidden">
                <Image src="/special-offer-tasting.jpg" alt="Chef's Tasting Menu" fill className="object-cover" />
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Limited Time
                </div>
              </div>
              <CardContent className="p-8">
                <h3 className="font-cormorant text-3xl font-bold mb-4 text-gray-900">Chef's Tasting Menu</h3>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Experience our 7-course tasting menu featuring seasonal specialties paired with premium wines.
                  Available Tuesday-Thursday only.
                </p>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-gray-400 line-through text-xl">£120</span>
                    <span className="text-amber-600 font-bold text-3xl ml-3">£95</span>
                  </div>
                  <div className="text-green-600 font-semibold">Save £25</div>
                </div>
                <Button className="w-full bg-amber-600 hover:bg-amber-700 cursor-pointer text-lg py-3">
                  Book Tasting Menu
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover-lift bg-white border-0 shadow-2xl animate-scale-in [animation-delay:200ms]">
              <div className="relative h-64 overflow-hidden">
                <Image src="/special-offer-wine.jpg" alt="Wine Pairing Dinner" fill className="object-cover" />
                <div className="absolute top-4 right-4 bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Monthly Event
                </div>
              </div>
              <CardContent className="p-8">
                <h3 className="font-cormorant text-3xl font-bold mb-4 text-gray-900">Wine Pairing Dinner</h3>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Join our sommelier for an exclusive wine pairing dinner featuring rare vintages from our private
                  cellar. First Friday of every month.
                </p>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-amber-600 font-bold text-3xl">£85</span>
                    <span className="text-gray-500 text-sm ml-2">per person</span>
                  </div>
                  <div className="text-blue-600 font-semibold">Next: Dec 6th</div>
                </div>
                <Button className="w-full bg-purple-600 hover:bg-purple-700 cursor-pointer text-lg py-3">
                  Reserve Your Spot
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter Signup Section */}
      <section className="py-20 sm:py-28 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-shadow-luxury">
              Stay in the Know
            </h2>
            <div className="w-24 h-1 bg-gradient-gold mx-auto mb-8"></div>
            <p className="text-xl sm:text-2xl text-gray-300 mb-12 leading-relaxed">
              Be the first to hear about new menu items, exclusive events, and special offers. Plus, get 15% off your
              next visit when you subscribe!
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 rounded-xl text-gray-900 text-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                required
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 px-8 py-4 text-lg font-semibold cursor-pointer hover-lift rounded-xl border-0"
              >
                Get 15% Off
              </Button>
            </form>
            <p className="text-sm text-gray-400 mt-6">We respect your privacy. Unsubscribe at any time.</p>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="font-cormorant text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Visit Us in Manhattan
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-amber-600 mr-4 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">Address</p>
                    <p>123 Fifth Avenue, Manhattan, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-amber-600 mr-4 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p>(212) 555-0123</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-amber-600 mr-4 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-900">Hours</p>
                    <p>Tuesday - Sunday: 5:00 PM - 11:00 PM</p>
                    <p>Monday: Closed</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Button asChild className="bg-amber-600 hover:bg-amber-700 cursor-pointer px-8 py-3 text-lg">
                  <a
                    href="https://maps.google.com/?q=123+Fifth+Avenue+Manhattan+NY"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Directions
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative h-96 lg:h-[500px] rounded-xl overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-73.99668908459418!3d40.74844097932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259af15f27691%3A0x5ddf09db3547023d!2sFifth%20Avenue%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1635959542208!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Savory Delights Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
