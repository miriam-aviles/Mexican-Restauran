import { supabase } from "./supabase"

export async function seedMenuItems() {
  try {
    // First, check if we already have categories
    const { data: existingCategories } = await supabase.from("categories").select("id").limit(1)

    if (existingCategories && existingCategories.length > 0) {
      console.log("Menu data already exists, skipping seed")
      return { success: true, message: "Menu data already exists, skipping seed" }
    }

    // Create categories
    const categories = [
      {
        name: "Antojitos",
        slug: "antojitos",
        description: "Traditional Mexican appetizers and small dishes",
        image_url: "/images/menu/categories/antojitos.jpg",
        display_order: 1,
      },
      {
        name: "Tacos",
        slug: "tacos",
        description: "Authentic handmade tacos with various fillings",
        image_url: "/images/menu/categories/tacos.jpg",
        display_order: 2,
      },
      {
        name: "Tamales",
        slug: "tamales",
        description: "Traditional corn masa dough filled with meats and vegetables",
        image_url: "/images/menu/categories/tamales.jpg",
        display_order: 3,
      },
      {
        name: "Bebidas",
        slug: "bebidas",
        description: "Refreshing traditional Mexican drinks",
        image_url: "/images/menu/categories/bebidas.jpg",
        display_order: 4,
      },
      {
        name: "Platillos",
        slug: "platillos",
        description: "Main dishes and specialties",
        image_url: "/images/menu/categories/platillos.jpg",
        display_order: 5,
      },
      {
        name: "Postres",
        slug: "postres",
        description: "Sweet Mexican desserts",
        image_url: "/images/menu/categories/postres.jpg",
        display_order: 6,
      },
    ]

    const { data: categoriesData, error: categoriesError } = await supabase
      .from("categories")
      .insert(categories)
      .select()

    if (categoriesError) throw categoriesError

    // Create a mapping of category slugs to IDs
    const categoryMap = categoriesData.reduce((acc, category) => {
      acc[category.slug] = category.id
      return acc
    }, {})

    // Create menu items
    const menuItems = [
      // Antojitos
      {
        category_id: categoryMap.antojitos,
        name: "Guacamole",
        slug: "guacamole",
        description: "Fresh avocados, tomatoes, onions, cilantro, and lime juice.",
        price: 8.99,
        image_url: "/images/menu/items/guacamole.jpg",
        is_available: true,
        is_featured: true,
        display_order: 1,
      },
      {
        category_id: categoryMap.antojitos,
        name: "Queso Fundido",
        slug: "queso-fundido",
        description: "Melted cheese with chorizo, served with tortillas.",
        price: 9.99,
        image_url: "/images/menu/items/queso-fundido.jpg",
        is_available: true,
        is_featured: false,
        display_order: 2,
      },
      {
        category_id: categoryMap.antojitos,
        name: "Tostadas",
        slug: "tostadas",
        description: "Crispy corn tortillas topped with beans, lettuce, cheese, and your choice of meat.",
        price: 7.99,
        image_url: "/images/menu/items/tostadas.jpg",
        is_available: true,
        is_featured: false,
        display_order: 3,
      },
      {
        category_id: categoryMap.antojitos,
        name: "Sopes",
        slug: "sopes",
        description: "Thick corn tortillas with pinched sides, topped with beans, meat, lettuce, and cheese.",
        price: 8.99,
        image_url: "/images/menu/items/sopes.jpg",
        is_available: true,
        is_featured: false,
        display_order: 4,
      },
      {
        category_id: categoryMap.antojitos,
        name: "Quesadillas",
        slug: "quesadillas",
        description: "Handmade tortillas filled with cheese and your choice of meat.",
        price: 8.99,
        image_url: "/images/menu/items/quesadillas.jpg",
        is_available: true,
        is_featured: true,
        display_order: 5,
      },
      {
        category_id: categoryMap.antojitos,
        name: "Flautas",
        slug: "flautas",
        description: "Crispy rolled tortillas filled with chicken or beef, topped with lettuce, cream, and cheese.",
        price: 9.99,
        image_url: "/images/menu/items/flautas.jpg",
        is_available: true,
        is_featured: false,
        display_order: 6,
      },

      // Tacos
      {
        category_id: categoryMap.tacos,
        name: "Tacos al Pastor",
        slug: "tacos-al-pastor",
        description: "Marinated pork with pineapple, onions, and cilantro.",
        price: 2.99,
        image_url: "/images/menu/items/tacos-al-pastor.jpg",
        is_available: true,
        is_featured: true,
        display_order: 1,
      },
      {
        category_id: categoryMap.tacos,
        name: "Tacos de Carnitas",
        slug: "tacos-de-carnitas",
        description: "Slow-cooked pork with onions and cilantro.",
        price: 2.99,
        image_url: "/images/menu/items/tacos-de-carnitas.jpg",
        is_available: true,
        is_featured: false,
        display_order: 2,
      },
      {
        category_id: categoryMap.tacos,
        name: "Tacos de Barbacoa",
        slug: "tacos-de-barbacoa",
        description: "Slow-cooked beef with onions and cilantro.",
        price: 3.49,
        image_url: "/images/menu/items/tacos-de-barbacoa.jpg",
        is_available: true,
        is_featured: false,
        display_order: 3,
      },
      {
        category_id: categoryMap.tacos,
        name: "Tacos de Pollo",
        slug: "tacos-de-pollo",
        description: "Grilled chicken with onions and cilantro.",
        price: 2.99,
        image_url: "/images/menu/items/tacos-de-pollo.jpg",
        is_available: true,
        is_featured: false,
        display_order: 4,
      },
      {
        category_id: categoryMap.tacos,
        name: "Tacos de Pescado",
        slug: "tacos-de-pescado",
        description: "Grilled fish with cabbage, pico de gallo, and chipotle mayo.",
        price: 3.99,
        image_url: "/images/menu/items/tacos-de-pescado.jpg",
        is_available: true,
        is_featured: true,
        display_order: 5,
      },
      {
        category_id: categoryMap.tacos,
        name: "Tacos de Camarón",
        slug: "tacos-de-camaron",
        description: "Grilled shrimp with cabbage, pico de gallo, and chipotle mayo.",
        price: 4.49,
        image_url: "/images/menu/items/tacos-de-camaron.jpg",
        is_available: true,
        is_featured: false,
        display_order: 6,
      },

      // Tamales
      {
        category_id: categoryMap.tamales,
        name: "Tamales de Puerco",
        slug: "tamales-de-puerco",
        description: "Pork tamales in red sauce.",
        price: 3.49,
        image_url: "/images/menu/items/tamales-de-puerco.jpg",
        is_available: true,
        is_featured: true,
        display_order: 1,
      },
      {
        category_id: categoryMap.tamales,
        name: "Tamales de Pollo",
        slug: "tamales-de-pollo",
        description: "Chicken tamales in green sauce.",
        price: 3.49,
        image_url: "/images/menu/items/tamales-de-pollo.jpg",
        is_available: true,
        is_featured: false,
        display_order: 2,
      },
      {
        category_id: categoryMap.tamales,
        name: "Tamales de Rajas con Queso",
        slug: "tamales-de-rajas-con-queso",
        description: "Cheese and jalapeño tamales.",
        price: 3.49,
        image_url: "/images/menu/items/tamales-de-rajas.jpg",
        is_available: true,
        is_featured: false,
        display_order: 3,
      },
      {
        category_id: categoryMap.tamales,
        name: "Tamales Dulces",
        slug: "tamales-dulces",
        description: "Sweet tamales with pineapple and raisins.",
        price: 3.49,
        image_url: "/images/menu/items/tamales-dulces.jpg",
        is_available: true,
        is_featured: false,
        display_order: 4,
      },

      // Bebidas
      {
        category_id: categoryMap.bebidas,
        name: "Horchata",
        slug: "horchata",
        description: "Rice-based drink with cinnamon and vanilla.",
        price: 3.49,
        image_url: "/images/menu/items/horchata.jpg",
        is_available: true,
        is_featured: true,
        display_order: 1,
      },
      {
        category_id: categoryMap.bebidas,
        name: "Jamaica",
        slug: "jamaica",
        description: "Hibiscus flower tea, served cold.",
        price: 3.49,
        image_url: "/images/menu/items/jamaica.jpg",
        is_available: true,
        is_featured: false,
        display_order: 2,
      },
      {
        category_id: categoryMap.bebidas,
        name: "Tamarindo",
        slug: "tamarindo",
        description: "Sweet and tangy tamarind drink.",
        price: 3.49,
        image_url: "/images/menu/items/tamarindo.jpg",
        is_available: true,
        is_featured: false,
        display_order: 3,
      },
      {
        category_id: categoryMap.bebidas,
        name: "Mexican Soda",
        slug: "mexican-soda",
        description: "Jarritos or Mexican Coca-Cola.",
        price: 2.99,
        image_url: "/images/menu/items/mexican-soda.jpg",
        is_available: true,
        is_featured: false,
        display_order: 4,
      },

      // Platillos
      {
        category_id: categoryMap.platillos,
        name: "Enchiladas Verdes",
        slug: "enchiladas-verdes",
        description: "Corn tortillas filled with chicken, topped with green sauce, cream, and cheese.",
        price: 12.99,
        image_url: "/images/menu/items/enchiladas-verdes.jpg",
        is_available: true,
        is_featured: true,
        display_order: 1,
      },
      {
        category_id: categoryMap.platillos,
        name: "Chiles Rellenos",
        slug: "chiles-rellenos",
        description: "Poblano peppers stuffed with cheese, battered and fried, topped with tomato sauce.",
        price: 14.99,
        image_url: "/images/menu/items/chiles-rellenos.jpg",
        is_available: true,
        is_featured: false,
        display_order: 2,
      },
      {
        category_id: categoryMap.platillos,
        name: "Mole Poblano",
        slug: "mole-poblano",
        description: "Chicken topped with mole sauce, served with rice and tortillas.",
        price: 15.99,
        image_url: "/images/menu/items/mole-poblano.jpg",
        is_available: true,
        is_featured: true,
        display_order: 3,
      },
      {
        category_id: categoryMap.platillos,
        name: "Carne Asada",
        slug: "carne-asada",
        description: "Grilled steak served with rice, beans, and tortillas.",
        price: 16.99,
        image_url: "/images/menu/items/carne-asada.jpg",
        is_available: true,
        is_featured: false,
        display_order: 4,
      },

      // Postres
      {
        category_id: categoryMap.postres,
        name: "Flan",
        slug: "flan",
        description: "Traditional Mexican caramel custard.",
        price: 5.99,
        image_url: "/images/menu/items/flan.jpg",
        is_available: true,
        is_featured: true,
        display_order: 1,
      },
      {
        category_id: categoryMap.postres,
        name: "Tres Leches",
        slug: "tres-leches",
        description: "Sponge cake soaked in three kinds of milk.",
        price: 6.99,
        image_url: "/images/menu/items/tres-leches.jpg",
        is_available: true,
        is_featured: false,
        display_order: 2,
      },
      {
        category_id: categoryMap.postres,
        name: "Churros",
        slug: "churros",
        description: "Fried dough pastry with cinnamon and sugar, served with chocolate sauce.",
        price: 5.99,
        image_url: "/images/menu/items/churros.jpg",
        is_available: true,
        is_featured: true,
        display_order: 3,
      },
      {
        category_id: categoryMap.postres,
        name: "Sopapillas",
        slug: "sopapillas",
        description: "Fried pastry puffs drizzled with honey.",
        price: 5.99,
        image_url: "/images/menu/items/sopapillas.jpg",
        is_available: true,
        is_featured: false,
        display_order: 4,
      },
    ]

    const { error: menuItemsError } = await supabase.from("menu_items").insert(menuItems)

    if (menuItemsError) throw menuItemsError

    console.log("Menu data seeded successfully")
    return { success: true, message: "Menu data seeded successfully" }
  } catch (error) {
    console.error("Error seeding menu data:", error)
    return { success: false, error }
  }
}
