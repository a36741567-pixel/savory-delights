export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  dietary: string[]
  image: string
  rating: number
  category: string
}

export const menuData: MenuItem[] = [
  // Appetizers
  {
    id: "app-1",
    name: "Oysters Rockefeller",
    description: "Fresh Blue Point oysters with spinach, herbs, and Pernod",
    price: 24,
    dietary: ["GF"],
    image: "/oysters-rockefeller-fine-dining.png",
    rating: 4.8,
    category: "appetizers",
  },
  {
    id: "app-2",
    name: "Foie Gras Terrine",
    description: "House-made terrine with brioche toast and fig compote",
    price: 32,
    dietary: [],
    image: "/foie-gras-terrine-brioche.png",
    rating: 4.9,
    category: "appetizers",
  },
  {
    id: "app-3",
    name: "Tuna Tartare",
    description: "Yellowfin tuna with avocado, citrus, and sesame tuile",
    price: 28,
    dietary: ["GF"],
    image: "/tuna-tartare-avocado.png",
    rating: 4.7,
    category: "appetizers",
  },
  {
    id: "app-4",
    name: "Burrata & Prosciutto",
    description: "Creamy burrata with San Daniele prosciutto and arugula",
    price: 26,
    dietary: ["V"],
    image: "/burrata-prosciutto-arugula.png",
    rating: 4.6,
    category: "appetizers",
  },
  // Main Courses
  {
    id: "main-1",
    name: "Beef Wellington",
    description: "Prime beef tenderloin, mushroom duxelles, puff pastry",
    price: 85,
    dietary: [],
    image: "/beef-wellington-fine-dining.png",
    rating: 4.9,
    category: "mains",
  },
  {
    id: "main-2",
    name: "Lobster Thermidor",
    description: "Maine lobster, cognac cream sauce, gratinéed",
    price: 95,
    dietary: ["GF"],
    image: "/pan-seared-lobster-truffle-risotto.png",
    rating: 4.8,
    category: "mains",
  },
  {
    id: "main-3",
    name: "Duck Confit",
    description: "Slow-cooked duck leg with cherry gastrique and potato gratin",
    price: 68,
    dietary: ["GF"],
    image: "/duck-confit-cherry-gastrique.png",
    rating: 4.7,
    category: "mains",
  },
  {
    id: "main-4",
    name: "Rack of Lamb",
    description: "Herb-crusted lamb with ratatouille and rosemary jus",
    price: 78,
    dietary: ["GF"],
    image: "/herb-crusted-lamb.png",
    rating: 4.8,
    category: "mains",
  },
  {
    id: "main-5",
    name: "Halibut Provençal",
    description: "Pan-seared halibut with tomatoes, olives, and herbs",
    price: 72,
    dietary: ["GF"],
    image: "/pan-seared-halibut-provencal.png",
    rating: 4.6,
    category: "mains",
  },
  {
    id: "main-6",
    name: "Vegetarian Tasting",
    description: "Seasonal vegetables prepared five ways with truffle oil",
    price: 58,
    dietary: ["V", "GF"],
    image: "/gourmet-vegetarian-tasting-plate.png",
    rating: 4.5,
    category: "mains",
  },
  // Desserts
  {
    id: "dessert-1",
    name: "Chocolate Soufflé",
    description: "Dark chocolate soufflé with vanilla bean ice cream",
    price: 28,
    dietary: ["V"],
    image: "/chocolate-souffle-gold-leaf.png",
    rating: 4.9,
    category: "desserts",
  },
  {
    id: "dessert-2",
    name: "Crème Brûlée",
    description: "Classic vanilla custard with caramelized sugar",
    price: 16,
    dietary: ["V", "GF"],
    image: "/creme-brulee-vanilla.png",
    rating: 4.7,
    category: "desserts",
  },
  {
    id: "dessert-3",
    name: "Tiramisu",
    description: "Traditional Italian dessert with espresso and mascarpone",
    price: 18,
    dietary: ["V"],
    image: "/tiramisu-traditional.png",
    rating: 4.6,
    category: "desserts",
  },
  {
    id: "dessert-4",
    name: "Seasonal Fruit Tart",
    description: "Fresh seasonal fruits with pastry cream and almond crust",
    price: 20,
    dietary: ["V"],
    image: "/seasonal-fruit-tart.png",
    rating: 4.5,
    category: "desserts",
  },
]

export const dietaryLegend = {
  V: { label: "Vegetarian", color: "bg-green-100 text-green-800" },
  GF: { label: "Gluten Free", color: "bg-blue-100 text-blue-800" },
}

export const getMenuByCategory = (category: string) => menuData.filter((item) => item.category === category)

export const getFeaturedDishes = () => menuData.filter((item) => ["main-1", "main-2", "dessert-1"].includes(item.id))
