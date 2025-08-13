import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { IndividualOrderPage } from "@/components/individual-order-page"

// Menu items data (same as in order-menu.tsx)
const menuItems = {
  appetizers: [
    {
      id: "app-1",
      name: "Oysters Rockefeller",
      description: "Fresh Blue Point oysters with spinach, herbs, and Pernod",
      price: 24,
      dietary: ["GF"],
      image: "/oysters-rockefeller-appetizer.png",
      rating: 4.8,
    },
    {
      id: "app-2",
      name: "Foie Gras Terrine",
      description: "House-made terrine with brioche toast and fig compote",
      price: 32,
      dietary: [],
      image: "/foie-gras-terrine.png",
      rating: 4.9,
    },
    {
      id: "app-3",
      name: "Tuna Tartare",
      description: "Yellowfin tuna with avocado, citrus, and sesame tuile",
      price: 28,
      dietary: ["GF"],
      image: "/tuna-tartare-avocado.png",
      rating: 4.7,
    },
    {
      id: "app-4",
      name: "Burrata & Prosciutto",
      description: "Creamy burrata with San Daniele prosciutto and arugula",
      price: 26,
      dietary: ["V"],
      image: "/burrata-prosciutto-arugula.png",
      rating: 4.6,
    },
  ],
  mains: [
    {
      id: "main-1",
      name: "Beef Wellington",
      description: "Prime beef tenderloin, mushroom duxelles, puff pastry",
      price: 85,
      dietary: [],
      image: "/beef-wellington-fine-dining.png",
      rating: 4.9,
    },
    {
      id: "main-2",
      name: "Lobster Thermidor",
      description: "Maine lobster, cognac cream sauce, gratinéed",
      price: 95,
      dietary: ["GF"],
      image: "/pan-seared-lobster-truffle-risotto.png",
      rating: 4.8,
    },
    {
      id: "main-3",
      name: "Duck Confit",
      description: "Slow-cooked duck leg with cherry gastrique and potato gratin",
      price: 68,
      dietary: ["GF"],
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.7,
    },
    {
      id: "main-4",
      name: "Rack of Lamb",
      description: "Herb-crusted lamb with ratatouille and rosemary jus",
      price: 78,
      dietary: ["GF"],
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.8,
    },
    {
      id: "main-5",
      name: "Halibut Provençal",
      description: "Pan-seared halibut with tomatoes, olives, and herbs",
      price: 72,
      dietary: ["GF"],
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.6,
    },
    {
      id: "main-6",
      name: "Vegetarian Tasting",
      description: "Seasonal vegetables prepared five ways with truffle oil",
      price: 58,
      dietary: ["V", "GF"],
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.5,
    },
  ],
  desserts: [
    {
      id: "dessert-1",
      name: "Chocolate Soufflé",
      description: "Dark chocolate soufflé with vanilla bean ice cream",
      price: 28,
      dietary: ["V"],
      image: "/chocolate-souffle-gold-leaf.png",
      rating: 4.9,
    },
    {
      id: "dessert-2",
      name: "Crème Brûlée",
      description: "Classic vanilla custard with caramelized sugar",
      price: 16,
      dietary: ["V", "GF"],
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.7,
    },
    {
      id: "dessert-3",
      name: "Tiramisu",
      description: "Traditional Italian dessert with espresso and mascarpone",
      price: 18,
      dietary: ["V"],
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.6,
    },
    {
      id: "dessert-4",
      name: "Seasonal Fruit Tart",
      description: "Fresh seasonal fruits with pastry cream and almond crust",
      price: 20,
      dietary: ["V"],
      image: "/placeholder.svg?height=300&width=400",
      rating: 4.5,
    },
  ],
}

// Find item by ID across all categories
function findMenuItem(id: string) {
  const allItems = [...menuItems.appetizers, ...menuItems.mains, ...menuItems.desserts]
  return allItems.find((item) => item.id === id)
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const item = findMenuItem(params.id)

  if (!item) {
    return {
      title: "Item Not Found | Savory Delights",
      description: "The requested menu item could not be found.",
    }
  }

  return {
    title: `Order ${item.name} | Savory Delights Fine Dining NYC`,
    description: `Order ${item.name} - ${item.description}. Price: $${item.price}. Fresh delivery from Savory Delights, New York's premier fine dining restaurant.`,
    keywords: `order ${item.name}, fine dining delivery NYC, ${item.name} delivery, Savory Delights menu, luxury food delivery New York`,
    openGraph: {
      title: `Order ${item.name} | Savory Delights`,
      description: `${item.description} - $${item.price}`,
      images: [item.image],
    },
  }
}

export default function OrderItemPage({ params }: { params: { id: string } }) {
  const item = findMenuItem(params.id)

  if (!item) {
    notFound()
  }

  return <IndividualOrderPage item={item} />
}
