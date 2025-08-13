"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Phone, MapPin, Calendar, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { CartButton } from "@/components/cart-button"
import { memo } from "react"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "Order Online", href: "/order" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export const Navigation = memo(function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50"
            : "bg-white/90 backdrop-blur-sm border-b border-transparent",
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 flex h-16 sm:h-18 lg:h-20 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 hover-lift touch-manipulation">
            <span className="font-cormorant text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">
              Savory Delights
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-semibold transition-all duration-300 hover:text-amber-600 cursor-pointer relative py-2 px-1 focus-gold touch-manipulation",
                  pathname === item.href ? "text-amber-600" : "text-gray-700 hover:text-amber-600",
                )}
              >
                {item.name}
                {pathname === item.href && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-amber-600 animate-scale-in"></div>
                )}
              </Link>
            ))}
            <CartButton />
          </nav>

          <div className="hidden lg:flex items-center space-x-4 xl:space-x-6">
            <div className="flex items-center space-x-3 xl:space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-2 hover:text-amber-600 transition-colors">
                <Phone className="h-4 w-4" />
                <span className="font-medium">(212) 555-0123</span>
              </div>
              <div className="flex items-center space-x-2 hover:text-amber-600 transition-colors">
                <MapPin className="h-4 w-4" />
                <span className="font-medium">Manhattan, NY</span>
              </div>
            </div>
            <Button
              asChild
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-6 py-2 font-semibold hover-lift shadow-lg border-0 rounded-lg touch-manipulation"
            >
              <Link href="/reservations" className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>Book a Table</span>
              </Link>
            </Button>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3 lg:hidden">
            <CartButton />
            <Button
              asChild
              size="sm"
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-3 sm:px-4 py-2 text-sm font-semibold shadow-lg border-0 rounded-lg touch-manipulation min-h-[44px]"
            >
              <Link href="/reservations" className="whitespace-nowrap">
                Book Table
              </Link>
            </Button>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-11 w-11 hover:bg-amber-50 touch-manipulation">
                  <Menu className="h-6 w-6 text-gray-700" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[320px] bg-white/95 backdrop-blur-md">
                <div className="flex flex-col space-y-6 mt-8">
                  <Link href="/" className="flex items-center space-x-2 mb-8 touch-manipulation">
                    <span className="font-cormorant text-2xl font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">
                      Savory Delights
                    </span>
                  </Link>

                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "text-lg font-semibold transition-all duration-300 py-4 px-4 rounded-lg cursor-pointer touch-manipulation min-h-[52px] flex items-center",
                        pathname === item.href
                          ? "text-amber-600 bg-amber-50"
                          : "text-gray-700 hover:text-amber-600 hover:bg-amber-50",
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}

                  <div className="pt-8 space-y-6">
                    <Button
                      asChild
                      className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white py-4 font-semibold shadow-lg border-0 rounded-lg touch-manipulation min-h-[52px]"
                      onClick={() => setIsOpen(false)}
                    >
                      <Link href="/reservations" className="flex items-center justify-center space-x-2">
                        <Calendar className="h-5 w-5" />
                        <span>Book a Table</span>
                      </Link>
                    </Button>

                    <div className="space-y-3 text-sm text-gray-600 pt-4 border-t border-gray-200">
                      <a
                        href="tel:+12125550123"
                        className="flex items-center space-x-3 p-4 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation min-h-[52px]"
                      >
                        <Phone className="h-5 w-5 text-amber-600 flex-shrink-0" />
                        <span className="font-medium">(212) 555-0123</span>
                      </a>
                      <div className="flex items-start space-x-3 p-4 rounded-lg hover:bg-gray-50 transition-colors min-h-[52px]">
                        <MapPin className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span className="font-medium leading-relaxed">123 Fine Dining Ave, Manhattan, NY 10001</span>
                      </div>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
        <Button
          asChild
          className="bg-green-500 hover:bg-green-600 text-white p-3 sm:p-4 rounded-full shadow-2xl hover-lift animate-float border-0 w-12 h-12 sm:w-14 sm:h-14 touch-manipulation"
        >
          <a
            href="https://wa.me/12125550123?text=Hello! I'd like to make a reservation at Savory Delights."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
          </a>
        </Button>
      </div>

      <div className="h-16 sm:h-18 lg:h-20"></div>
    </>
  )
})
