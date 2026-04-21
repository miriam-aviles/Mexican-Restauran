// Menu item images mapping with reliable direct URLs
const menuImages: Record<string, string> = {
  // Tacos
  "steak-tacos": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=300&h=200&fit=crop&q=80",
  "chicken-tacos": "https://images.unsplash.com/photo-1611250188496-e966043a0629?w=300&h=200&fit=crop&q=80",
  "chorizo-tacos": "https://images.unsplash.com/photo-1614526261139-1e5b45fd6eec?w=300&h=200&fit=crop&q=80",
  "shrimp-tacos": "https://images.unsplash.com/photo-1544601284-28827d12f01d?w=300&h=200&fit=crop&q=80",
  "barbecue-tacos": "https://images.unsplash.com/photo-1611250188496-e966043a0629?w=300&h=200&fit=crop&q=80",
  "quesabirria-tacos": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=300&h=200&fit=crop&q=80",
  "vegetable-tacos": "https://images.unsplash.com/photo-1604467715878-83e57e8bc129?w=300&h=200&fit=crop&q=80",

  // Tortas
  "steak-torta": "https://images.unsplash.com/photo-1584269600519-14990e0e52c1?w=300&h=200&fit=crop&q=80",
  "chicken-milanesa-torta": "https://images.unsplash.com/photo-1600803907087-f56d462fd26b?w=300&h=200&fit=crop&q=80",
  "pastor-torta": "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=300&h=200&fit=crop&q=80",
  "cuban-sandwich": "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=300&h=200&fit=crop&q=80",
  "cuban-torta": "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=300&h=200&fit=crop&q=80",

  // Burritos
  "steak-burrito": "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=300&h=200&fit=crop&q=80",
  "chicken-burrito": "https://images.unsplash.com/photo-1618414466256-4b62f39b5b30?w=300&h=200&fit=crop&q=80",
  "chorizo-burrito": "https://images.unsplash.com/photo-1600803907087-f56d462fd26b?w=300&h=200&fit=crop&q=80",
  "fajita-burrito": "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=300&h=200&fit=crop&q=80",
  "shrimp-burrito": "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=300&h=200&fit=crop&q=80",
  "vegetable-burrito": "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=300&h=200&fit=crop&q=80",
  "wet-burrito": "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=300&h=200&fit=crop&q=80",

  // Quesadillas
  "grilled-chicken-quesadilla":
    "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=300&h=200&fit=crop&q=80",
  "steak-quesadilla": "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=300&h=200&fit=crop&q=80",
  "pastor-quesadilla": "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=300&h=200&fit=crop&q=80",
  "fajita-quesadilla": "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=300&h=200&fit=crop&q=80",
  "vegetable-quesadilla": "https://images.unsplash.com/photo-1604467715878-83e57e8bc129?w=300&h=200&fit=crop&q=80",
  "mushroom-quesadilla": "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=300&h=200&fit=crop&q=80",
  "birria-quesadilla": "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=300&h=200&fit=crop&q=80",

  // Main Dishes
  "bisteck-ranchero": "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=300&h=200&fit=crop&q=80",
  "carne-asada": "https://images.unsplash.com/photo-1544601284-28827d12f01d?w=300&h=200&fit=crop&q=80",
  "mole-chicken": "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=300&h=200&fit=crop&q=80",
  "chicken-milanesa": "https://images.unsplash.com/photo-1544601284-28827d12f01d?w=300&h=200&fit=crop&q=80",
  "pollo-bandido": "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=300&h=200&fit=crop&q=80",
  "pollo-fogon": "https://images.unsplash.com/photo-1544601284-28827d12f01d?w=300&h=200&fit=crop&q=80",
  "chori-pollo": "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=300&h=200&fit=crop&q=80",
  molcajete: "https://images.unsplash.com/photo-1544601284-28827d12f01d?w=300&h=200&fit=crop&q=80",

  // Kids Menu
  "cheese-quesadilla": "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=300&h=200&fit=crop&q=80",
  "chicken-nuggets": "https://images.unsplash.com/photo-1544601284-28827d12f01d?w=300&h=200&fit=crop&q=80",
  "hot-dog": "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=300&h=200&fit=crop&q=80",
  "kid-taco": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=300&h=200&fit=crop&q=80",

  // Desserts
  "tres-leches": "https://images.unsplash.com/photo-1602663491496-73f07481dbea?w=300&h=200&fit=crop&q=80",
  bunuelos: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=200&fit=crop&q=80",
  chocoflan: "https://images.unsplash.com/photo-1602663491496-73f07481dbea?w=300&h=200&fit=crop&q=80",
  churros: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=200&fit=crop&q=80",
  esquite: "https://images.unsplash.com/photo-1602663491496-73f07481dbea?w=300&h=200&fit=crop&q=80",

  // Beverages
  horchata: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=300&h=200&fit=crop&q=80",
  "pineapple-water": "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=300&h=200&fit=crop&q=80",
  "tamarind-water": "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=300&h=200&fit=crop&q=80",
  "jamaica-water": "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=300&h=200&fit=crop&q=80",
  "watermelon-water": "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=300&h=200&fit=crop&q=80",

  // Sodas
  "machine-soda": "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=300&h=200&fit=crop&q=80",
  jarritos: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=300&h=200&fit=crop&q=80",
  "mexican-coke": "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=300&h=200&fit=crop&q=80",

  // Alcoholic Drinks
  "roscato-wine-glass": "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=300&h=200&fit=crop&q=80",
  "roscato-wine-bottle": "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=300&h=200&fit=crop&q=80",
  "domestic-beer": "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&h=200&fit=crop&q=80",
  "imported-beer": "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&h=200&fit=crop&q=80",
  michelada: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&h=200&fit=crop&q=80",
  malibu: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=300&h=200&fit=crop&q=80",
  mimosa: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=300&h=200&fit=crop&q=80",
  "pina-colada": "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=300&h=200&fit=crop&q=80",
  margarita: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=300&h=200&fit=crop&q=80",
  "tequila-shot": "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=300&h=200&fit=crop&q=80",
}

// Default fallback image
const defaultImage = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop&q=80"

/**
 * Get the image URL for a menu item
 * @param id The menu item ID
 * @returns The image URL or a fallback image
 */
export function getMenuItemImage(id: string): string {
  // Return the image URL if it exists, otherwise return the default image
  return menuImages[id] || defaultImage
}
