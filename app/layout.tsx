import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { CartProvider } from "@/contexts/cart-context"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  preload: true,
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  preload: false,
})

export const metadata: Metadata = {
  title: "Savory Delights | Michelin-Quality Fine Dining Restaurant in Manhattan, New York",
  description:
    "Experience award-winning cuisine and luxurious atmosphere at Savory Delights, Manhattan's premier fine dining destination. Michelin-quality dishes, exceptional service, and unforgettable experiences in the heart of NYC.",
  keywords:
    "Fine dining Manhattan, Michelin restaurant NYC, luxury dining New York, Savory Delights, premium restaurant Manhattan, fine dining experience NYC, award-winning chef New York, upscale restaurant Manhattan, gourmet dining NYC, special occasion restaurant, Manhattan restaurants, NYC fine dining, luxury restaurants New York, best restaurants Manhattan, fine dining reservations NYC",
  authors: [{ name: "Savory Delights" }],
  creator: "Savory Delights",
  publisher: "Savory Delights",
  category: "Restaurant",
  classification: "Fine Dining Restaurant",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://savorydelights.com"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
    },
  },
  openGraph: {
    title: "Savory Delights | Michelin-Quality Fine Dining in Manhattan",
    description:
      "Experience award-winning cuisine and luxurious atmosphere at Manhattan's premier fine dining destination. Book your unforgettable culinary experience today.",
    url: "https://savorydelights.com",
    siteName: "Savory Delights",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Savory Delights - Premium Fine Dining Restaurant in Manhattan",
        type: "image/jpeg",
      },
      {
        url: "/og-image-square.jpg",
        width: 1200,
        height: 1200,
        alt: "Savory Delights - Premium Fine Dining Restaurant in Manhattan",
        type: "image/jpeg",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@SavoryDelightsNY",
    creator: "@SavoryDelightsNY",
    title: "Savory Delights | Michelin-Quality Fine Dining in Manhattan",
    description:
      "Experience award-winning cuisine and luxurious atmosphere at Manhattan's premier fine dining destination.",
    images: [
      {
        url: "/og-image.jpg",
        alt: "Savory Delights - Premium Fine Dining Restaurant in Manhattan",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
  // Enhanced structured data with comprehensive restaurant schema
  other: {
    "application/ld+json": JSON.stringify([
      {
        "@context": "https://schema.org",
        "@type": "Restaurant",
        "@id": "https://savorydelights.com/#restaurant",
        name: "Savory Delights",
        alternateName: "Savory Delights Fine Dining",
        description:
          "Award-winning fine dining restaurant in Manhattan offering Michelin-quality cuisine and exceptional service in an elegant atmosphere.",
        url: "https://savorydelights.com",
        sameAs: [
          "https://www.facebook.com/SavoryDelightsNY",
          "https://www.instagram.com/savorydelightsny",
          "https://twitter.com/SavoryDelightsNY",
          "https://www.yelp.com/biz/savory-delights-manhattan",
          "https://www.opentable.com/savory-delights",
        ],
        telephone: "+1-212-555-0123",
        email: "reservations@savorydelights.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "123 Fine Dining Ave",
          addressLocality: "Manhattan",
          addressRegion: "NY",
          postalCode: "10001",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "40.7589",
          longitude: "-73.9851",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
            opens: "17:00",
            closes: "22:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Friday", "Saturday"],
            opens: "17:00",
            closes: "23:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "17:00",
            closes: "21:00",
          },
        ],
        servesCuisine: ["Fine Dining", "Contemporary American", "French", "European"],
        priceRange: "$$$",
        currenciesAccepted: "USD",
        paymentAccepted: ["Cash", "Credit Card", "Debit Card"],
        acceptsReservations: true,
        hasMenu: {
          "@type": "Menu",
          "@id": "https://savorydelights.com/menu",
          url: "https://savorydelights.com/menu",
        },
        image: ["https://savorydelights.com/luxurious-restaurant-hero.jpg", "https://savorydelights.com/og-image.jpg"],
        logo: {
          "@type": "ImageObject",
          url: "https://savorydelights.com/logo.png",
          width: 300,
          height: 100,
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          reviewCount: "247",
          bestRating: "5",
          worstRating: "1",
        },
        review: [
          {
            "@type": "Review",
            author: {
              "@type": "Person",
              name: "Sarah Johnson",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            reviewBody:
              "An absolutely extraordinary dining experience. The attention to detail and quality of ingredients is unmatched. This is fine dining at its absolute finest.",
            datePublished: "2024-01-15",
          },
          {
            "@type": "Review",
            author: {
              "@type": "Person",
              name: "Michael Chen",
            },
            reviewRating: {
              "@type": "Rating",
              ratingValue: "5",
              bestRating: "5",
            },
            reviewBody:
              "Savory Delights exceeded all expectations. The ambiance, service, and food were all exceptional. Perfect for the most special occasions.",
            datePublished: "2024-01-10",
          },
        ],
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: "Private Dining",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Wine Cellar",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Valet Parking",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Wheelchair Accessible",
            value: true,
          },
        ],
        potentialAction: {
          "@type": "ReserveAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: "https://savorydelights.com/reservations",
            actionPlatform: ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"],
          },
          result: {
            "@type": "Reservation",
            name: "Dining Reservation",
          },
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://savorydelights.com/#localbusiness",
        name: "Savory Delights",
        image: "https://savorydelights.com/og-image.jpg",
        telephone: "+1-212-555-0123",
        address: {
          "@type": "PostalAddress",
          streetAddress: "123 Fine Dining Ave",
          addressLocality: "Manhattan",
          addressRegion: "NY",
          postalCode: "10001",
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "40.7589",
          longitude: "-73.9851",
        },
        url: "https://savorydelights.com",
        openingHours: ["Mo-Th 17:00-22:00", "Fr-Sa 17:00-23:00", "Su 17:00-21:00"],
        priceRange: "$$$",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://savorydelights.com/#website",
        url: "https://savorydelights.com",
        name: "Savory Delights",
        description: "Manhattan's premier fine dining destination offering Michelin-quality cuisine.",
        publisher: {
          "@type": "Organization",
          "@id": "https://savorydelights.com/#organization",
        },
        potentialAction: [
          {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: "https://savorydelights.com/search?q={search_term_string}",
            },
            "query-input": "required name=search_term_string",
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://savorydelights.com/#organization",
        name: "Savory Delights",
        url: "https://savorydelights.com",
        logo: {
          "@type": "ImageObject",
          url: "https://savorydelights.com/logo.png",
          width: 300,
          height: 100,
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+1-212-555-0123",
          contactType: "reservations",
          availableLanguage: ["English"],
          areaServed: "US",
        },
        sameAs: [
          "https://www.facebook.com/SavoryDelightsNY",
          "https://www.instagram.com/savorydelightsny",
          "https://twitter.com/SavoryDelightsNY",
        ],
      },
    ]),
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Added performance and SEO optimization meta tags */}
        <meta name="theme-color" content="#d97706" />
        <meta name="msapplication-TileColor" content="#d97706" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Savory Delights" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="application-name" content="Savory Delights" />

        {/* Preload critical resources */}
        <link rel="preload" href="/luxurious-restaurant-hero.jpg" as="image" type="image/jpeg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicon and app icons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* DNS prefetch for external domains */}
        <link rel="dns-prefetch" href="//formspree.io" />
        <link rel="dns-prefetch" href="//wa.me" />
      </head>
      <body className={`${inter.variable} ${playfair.variable} ${cormorant.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <CartProvider>
            {children}
            <Toaster />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
