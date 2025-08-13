import type { Metadata } from "next"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Star } from "lucide-react"

export const metadata: Metadata = {
  title: "Menu | Savory Delights - Fine Dining Restaurant NYC",
  description:
    "Explore our exquisite menu featuring seasonal dishes, premium ingredients, and innovative culinary techniques at Savory Delights restaurant in New York.",
  keywords:
    "restaurant menu NYC, fine dining menu, Savory Delights menu, gourmet food New York, tasting menu Manhattan",
  alternates: {
    canonical: "/menu",
  },
}

const menuSections = [
  {
    title: "Appetizers",
    items: [
      {
        name: "Oysters Rockefeller",
        description: "Fresh Blue Point oysters with spinach, herbs, and Pernod",
        price: "$24",
        dietary: ["GF"],
        image: "/oysters-rockefeller-fine-dining.png",
        rating: 4.8,
      },
      {
        name: "Foie Gras Terrine",
        description: "House-made terrine with brioche toast and fig compote",
        price: "$32",
        dietary: [],
        image: "/foie-gras-terrine-brioche.png",
        rating: 4.9,
      },
      {
        name: "Tuna Tartare",
        description: "Yellowfin tuna with avocado, citrus, and sesame tuile",
        price: "$28",
        dietary: ["GF"],
        image: "/tuna-tartare-avocado.png",
        rating: 4.7,
      },
      {
        name: "Burrata & Prosciutto",
        description: "Creamy burrata with San Daniele prosciutto and arugula",
        price: "$26",
        dietary: ["V"],
        image: "/burrata-prosciutto-arugula.png",
        rating: 4.6,
      },
    ],
  },
  {
    title: "Soups & Salads",
    items: [
      {
        name: "Lobster Bisque",
        description: "Rich lobster bisque with cognac cream and chives",
        price: "$18",
        dietary: ["GF"],
        image: "/rich-lobster-bisque.png",
        rating: 4.8,
      },
      {
        name: "Caesar Salad",
        description: "Romaine hearts, parmesan, anchovies, house-made croutons",
        price: "$16",
        dietary: [],
        image: "/gourmet-caesar-salad.png",
        rating: 4.5,
      },
      {
        name: "Beet & Goat Cheese",
        description: "Roasted beets, whipped goat cheese, candied walnuts",
        price: "$19",
        dietary: ["V", "GF"],
        image: "/roasted-beet-goat-cheese-salad.png",
        rating: 4.7,
      },
    ],
  },
  {
    title: "Main Courses",
    items: [
      {
        name: "Beef Wellington",
        description: "Prime beef tenderloin, mushroom duxelles, puff pastry",
        price: "$85",
        dietary: [],
        image: "/gourmet-beef-wellington.png",
        rating: 4.9,
      },
      {
        name: "Lobster Thermidor",
        description: "Maine lobster, cognac cream sauce, gratinéed",
        price: "$95",
        dietary: ["GF"],
        image: "/gourmet-lobster-thermidor.png",
        rating: 4.8,
      },
      {
        name: "Duck Confit",
        description: "Slow-cooked duck leg with cherry gastrique and potato gratin",
        price: "$68",
        dietary: ["GF"],
        image: "/duck-confit-cherry-gastrique.png",
        rating: 4.7,
      },
      {
        name: "Rack of Lamb",
        description: "Herb-crusted lamb with ratatouille and rosemary jus",
        price: "$78",
        dietary: ["GF"],
        image: "/rack-of-lamb-herb-crusted.jpg",
        rating: 4.8,
      },
      {
        name: "Halibut Provençal",
        description: "Pan-seared halibut with tomatoes, olives, and herbs",
        price: "$72",
        dietary: ["GF"],
        image: "/halibut-provencal-mediterranean.jpg",
        rating: 4.6,
      },
      {
        name: "Vegetarian Tasting",
        description: "Seasonal vegetables prepared five ways with truffle oil",
        price: "$58",
        dietary: ["V", "GF"],
        image: "/gourmet-vegetarian-tasting-plate.png",
        rating: 4.5,
      },
    ],
  },
  {
    title: "Desserts",
    items: [
      {
        name: "Chocolate Soufflé",
        description: "Dark chocolate soufflé with vanilla bean ice cream",
        price: "$28",
        dietary: ["V"],
        image: "/decadent-chocolate-souffle.png",
        rating: 4.9,
      },
      {
        name: "Crème Brûlée",
        description: "Classic vanilla custard with caramelized sugar",
        price: "$16",
        dietary: ["V", "GF"],
        image: "/classic-creme-brulee.png",
        rating: 4.7,
      },
      {
        name: "Tiramisu",
        description: "Traditional Italian dessert with espresso and mascarpone",
        price: "$18",
        dietary: ["V"],
        image: "/elegant-tiramisu.png",
        rating: 4.6,
      },
      {
        name: "Seasonal Fruit Tart",
        description: "Fresh seasonal fruits with pastry cream and almond crust",
        price: "$20",
        dietary: ["V"],
        image: "/seasonal-fruit-tart.png",
        rating: 4.5,
      },
    ],
  },
]

const dietaryLegend = {
  V: { label: "Vegetarian", color: "bg-green-100 text-green-800" },
  GF: { label: "Gluten Free", color: "bg-blue-100 text-blue-800" },
}

export default function MenuPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image
          src="/menu-grid-layout-background.png"
          alt="Savory Delights Complete Menu Display"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6 drop-shadow-2xl">Our Menu</h1>
          <p className="text-xl md:text-2xl font-light drop-shadow-lg">Culinary Excellence in Every Dish</p>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-4">Seasonal Menu</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our menu changes seasonally to showcase the finest ingredients at their peak. Each dish is crafted with
              precision and passion by our award-winning culinary team.
            </p>

            {/* Dietary Legend */}
            <div className="flex justify-center gap-4 mt-8">
              {Object.entries(dietaryLegend).map(([key, info]) => (
                <Badge key={key} className={info.color}>
                  {key} - {info.label}
                </Badge>
              ))}
            </div>
          </div>

          {menuSections.map((section, sectionIndex) => (
            <div key={section.title} className="mb-16">
              <h3 className="font-playfair text-3xl font-bold text-center mb-8 text-amber-700">{section.title}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {section.items.map((item, itemIndex) => (
                  <Card key={itemIndex} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                    <div className="relative h-48">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-playfair text-xl font-bold text-gray-900">{item.name}</h4>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                          <span className="text-sm text-gray-600">{item.rating}</span>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.description}</p>
                      <div className="flex items-center gap-2 mb-4">
                        {item.dietary.map((diet) => (
                          <Badge
                            key={diet}
                            className={`text-xs ${dietaryLegend[diet as keyof typeof dietaryLegend].color}`}
                          >
                            {diet}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-center">
                        <span className="text-2xl font-bold text-amber-600">{item.price}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {sectionIndex < menuSections.length - 1 && <Separator className="mt-12" />}
            </div>
          ))}

          {/* Wine Pairing Note */}
          <Card className="bg-amber-50 border-amber-200 mt-16">
            <CardContent className="p-8 text-center">
              <h3 className="font-playfair text-2xl font-bold text-amber-800 mb-4">Wine Pairings Available</h3>
              <p className="text-amber-700 mb-6">
                Our sommelier has carefully selected wines to complement each dish. Ask your server about our wine
                pairing recommendations or explore our extensive wine list.
              </p>
              <p className="text-sm text-amber-600">* Prices subject to change based on seasonal availability</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
