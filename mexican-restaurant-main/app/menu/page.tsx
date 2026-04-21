"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { ScrollReveal, StaggeredReveal } from "@/components/scroll-reveal"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"
import { Check, Plus, ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Footer } from "@/components/footer"

// Direct image mapping for menu items
const MENU_IMAGES = {
  // Tacos
  "steak-tacos": "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=300&h=200&fit=crop&q=80",
  "chicken-tacos": "https://images.unsplash.com/photo-1624300629298-e9de39c13be5?w=300&h=200&fit=crop&q=80",
  "chorizo-tacos": "https://images.unsplash.com/photo-1579888944880-d98341245702?w=300&h=200&fit=crop&q=80",
  "shrimp-tacos": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=300&h=200&fit=crop&q=80",
  "barbecue-tacos": "https://images.unsplash.com/photo-1582238342107-49a3cdace47f?w=300&h=200&fit=crop&q=80",
  "quesabirria-tacos": "https://images.unsplash.com/photo-1648437595587-e6a8b0cdf1f9?w=300&h=200&fit=crop&q=80",
  "vegetable-tacos": "https://images.unsplash.com/photo-1524412529635-a258ed666c010?w=300&h=200&fit=crop&q=80",
  "tacos-pastor": "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=300&h=200&fit=crop&q=80",
  "barbacoa-tacos": "/images/tacos/barbacoa-tacos.jpg",
  "carnitas-tacos": "/images/tacos/carnitas-tacos.jpg",

  // Tortas
  "steak-torta": "https://images.unsplash.com/photo-1669491020543-d5febde4bd16?w=300&h=200&fit=crop&q=80",
  "chicken-milanesa-torta": "https://images.unsplash.com/photo-1669491020543-d5febde4bd16?w=300&h=200&fit=crop&q=80",
  "pastor-torta": "https://images.unsplash.com/photo-1669491020543-d5febde4bd16?w=300&h=200&fit=crop&q=80",
  "cuban-sandwich": "https://images.unsplash.com/photo-1481070414801-51fd732d7184?w=300&h=200&fit=crop&q=80",
  "cuban-torta": "https://images.unsplash.com/photo-1481070414801-51fd732d7184?w=300&h=200&fit=crop&q=80",
  "torta-de-jamon": "/images/tortas/torta-de-jamon.jpg",
  "torta-cubana": "/images/tortas/torta-cubana.jpg",
  "torta-birria": "/images/tortas/torta-birria.jpg",
  "mojarra-frita": "/images/tortas/mojarra-frita.jpg",
  "sandwich-cubano": "/images/tortas/sandwich-cubano.jpg",
  "torta-tradicional": "/images/tortas/torta-tradicional.jpg",

  // Burritos
  "steak-burrito": "https://images.unsplash.com/photo-1629450748686-c86699b710ac?w=300&h=200&fit=crop&q=80",
  "chicken-burrito": "https://images.unsplash.com/photo-1585238342107-49a3cdace47f?w=300&h=200&fit=crop&q=80",
  "chorizo-burrito": "https://images.unsplash.com/photo-1584031036380-3fb6f2d51880?w=300&h=200&fit=crop&q=80",
  "fajita-burrito-chicken": "https://images.unsplash.com/photo-1622816932421-a2e2d85b9a53?w=300&h=200&fit=crop&q=80",
  "fajita-burrito-steak": "https://images.unsplash.com/photo-1622816932421-a2e2d85b9a53?w=300&h=200&fit=crop&q=80",
  "vegetable-burrito": "https://images.unsplash.com/photo-1622620283268-5cf46da1df39?w=300&h=200&fit=crop&q=80",
  "wet-burrito": "https://images.unsplash.com/photo-1662116765994-1e4200c43589?w=300&h=200&fit=crop&q=80",

  // Quesadillas
  "grilled-chicken-quesadilla":
    "https://images.unsplash.com/photo-1719957770167-bb66133ba808?w=300&h=200&fit=crop&q=80",
  "steak-quesadilla": "https://images.unsplash.com/photo-1617990590988-895fe6cbabda?w=300&h=200&fit=crop&q=80",
  "pastor-quesadilla": "https://images.unsplash.com/photo-1673990349292-ed2dfa7988c9?w=300&h=200&fit=crop&q=80",
  "mushroom-quesadilla": "https://images.unsplash.com/photo-1628838233717-be047a0b54fb?w=300&h=200&fit=crop&q=80",
  "birria-quesadilla": "https://images.unsplash.com/photo-1606350383072-4b031d6bd834?w=300&h=200&fit=crop&q=80",

  // Fajitas
  "fajitas-chicken":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit,q_80/v1749462742/Fajitas_gqlway.png",
  "fajitas-steak":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit,q_80/v1749462742/Fajitas_gqlway.png",
  "fajitas-shrimp":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit,q_80/v1749462742/Fajitas_gqlway.png",
  "fajitas-mix":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit,q_80/v1749462742/Fajitas_gqlway.png",
  "fajitas-especial": "/images/fajitas/fajitas-especial.jpg",

  // Antojitos
  // Antojitos
  empanadas: "https://images.unsplash.com/photo-1624128082323-beb6b8b508db?q=80&w=300&h=200&fit=crop",
  huarache: "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1749376122/huarache_acwotl.png",
  sopes: "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1749376122/sopes_xfy8kw.png",
  "tacos-dorados": "https://images.unsplash.com/photo-1711306723422-65b54ca06bec?w=300&h=200&fit=crop&q=80",
  "enchiladas-verdes": "https://images.unsplash.com/photo-1679605097294-ad339b020c0f?w=300&h=200&fit=crop&q=80",
  "enchiladas-michoacanas": "https://images.unsplash.com/photo-1670213545271-2eb6e752bf3c?w=300&h=200&fit=crop&q=80",
  chilaquiles: "https://images.unsplash.com/photo-1640719028782-8230f1bdc42a?w=300&h=200&fit=crop&q=80",
  "taco-salad": "https://images.unsplash.com/photo-1545093149-618ce3bcf49d?q=80&w=300&h=200&fit=crop",
  chimichanga: "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1749376122/chimichanga_dnvaoi.png",
  "asada-fries": "/images/antojitos/asada-fries.jpg",
  "specialty-fries": "/images/antojitos/specialty-fries.jpg",
  "fajita-fries": "/images/antojitos/fajita-fries.jpg",
  "nachos-fajita": "/images/antojitos/nachos-fajita.jpg",
  "enchiladas-mexicanas": "/images/antojitos/enchiladas-mexicanas.jpg",
  "birria-fries": "/images/antojitos/birria-fries.jpg",
  nachos: "/images/antojitos/nachos.jpg",
  pambazo: "/images/antojitos/pambazo.jpg",

  // Kids Menu
  "cheese-quesadilla-kids": "/images/kids/cheese-quesadilla-kids.jpg",
  "chicken-tenders-kids": "/images/kids/chicken-tenders-kids.jpg",
  "hot-dog-kids": "/images/kids/hot-dog-kids.jpg",
  "eggs-and-bacon-kids": "/images/kids/kids-eggs-bacon.jpg",
  "pancakes-syrup": "/images/kids/pancakes-syrup.jpg",
  "pancakes-strawberries": "/images/kids/pancakes-strawberries.jpg",
  "pancakes-chocolate": "/images/kids/pancakes-chocolate.jpg",
  "cheese-quesadilla": "https://images.unsplash.com/photo-1628838233717-be047a0b54fb?w=300&h=200&fit=crop&q=80",
  "chicken-nuggets": "https://images.unsplash.com/photo-1627378378952-a736d8e1219?w=300&h=200&fit=crop&q=80",
  "hot-dog": "https://images.unsplash.com/photo-1563567644743-81250a8edca?w=300&h=200&fit=crop&q=80",
  "kid-taco-azada": "https://images.unsplash.com/photo-1615818449536-f26c1e1fe0f0?w=300&h=200&fit=crop&q=80",
  "kid-taco-chicken": "https://images.unsplash.com/photo-1615818449536-f26c1e1fe0f0?w=300&h=200&fit=crop&q=80",
  "kid-taco-pastor": "https://images.unsplash.com/photo-1615818449536-f26c1e1fe0f0?w=300&h=200&fit=crop&q=80",

  // Special Lunch
  "tamal-lunch":
    "https://images.unsplash.com/photo-1666012007322-e0daf86506b9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dGFtYWx8ZW58MHx8MHx8fDI%3D&auto=format&fit=crop&q=60&w=500",
  "soft-tacos-lunch": "https://images.unsplash.com/photo-1599488400918-5f5f96b3f463?w=300&h=200&fit=crop&q=80",
  "chimichanga-lunch":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1749376122/chimichanga_dnvaoi.png",
  "enchiladas-lunch": "/images/lunch/enchiladas-lunch.jpg",
  "tacos-dorados-lunch": "https://images.unsplash.com/photo-1666307635004-3900f0bad9fa?w=300&h=200&fit=crop&q=80",
  "fajitas-lunch": "/images/lunch/fajitas-lunch.jpg",

  // Desserts
  "tres-leches": "/images/desserts/tres-leches.jpg",
  bunuelos: "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1748015643/bunuelos_bdvbbf.png",
  chocoflan: "https://images.unsplash.com/photo-1745342542396-9cc14fb80f95?w=300&h=200&fit=crop&q=80",
  churros: "https://images.unsplash.com/photo-1615915848347-5ad361d3e9fd?w=300&h=200&fit=crop&q=80",
  "esquite-cheetos":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1748016290/esquite_fgqcvy.png",
  esquite: "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1748016290/esquite_fgqcvy.png",
  "cheese-cake": "https://images.unsplash.com/photo-1567624725806-227866a3f784?w=300&h=200&fit=crop&q=80",

  // Beverages
  horchata: "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1748018435/horchata_l0nfpz.jpg",
  "tamarind-water":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1748018426/tamarind_md504e.jpg",
  "jamaica-water": "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1748018428/jamaica_xr309o.jpg",
  "watermelon-water":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1748018425/watermelon_rn56fz.jpg",
  "pineapple-water":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit,q_80/v1748018428/pineapple_pvfabf.jpg",

  // Sides
  rice: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=300&h=200&fit=crop&q=80",
  beans: "https://images.unsplash.com/photo-1591266798549-32fa7cd32f45?w=300&h=200&fit=crop&q=80",
  "rice-and-beans": "/images/sides/rice-and-beans.jpg",
  tamal: "https://images.unsplash.com/photo-1666012007322-e0daf86506b9?w=300&h=200&fit=crop&q=80",
  "sour-cream": "https://images.unsplash.com/photo-1605883709265-3cc8ca6b3a3c?w=300&h=200&fit=crop&q=80",
  "pico-de-gallo": "https://images.unsplash.com/photo-1690944253646-d37b0515f769?w=300&h=200&fit=crop&q=80",
  tortillas: "https://images.unsplash.com/photo-1591266123515-46149ea0b0a9?w=300&h=200&fit=crop&q=80",
  fries: "https://images.unsplash.com/photo-1608219994488-cc269412b3e4?w=300&h=200&fit=crop&q=80",
  "shredded-cheese":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit,q_80/v1760978725/Shreeded_Cheese_cdtpbp.jpg",
  jalapenos: "https://images.unsplash.com/photo-1597115580039-b849ed2d6398?w=300&h=200&fit=crop&q=80",
  "eggs-and-bacon": "/images/sides/eggs-and-bacon-side.jpg",
  "avocado-slices": "/images/sides/avocado-slices.jpg",

  // Sodas
  "machine-soda": "https://images.unsplash.com/photo-1617814194794-3bda0eb98622?w=300&h=200&fit=crop&q=80",
  pepsi: "https://images.unsplash.com/photo-1629186235045-80d4147d90dc?w=300&h=200&fit=crop&q=80",
  "unsweet-tea": "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=300&h=200&fit=crop&q=80",
  "sweet-tea": "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=300&h=200&fit=crop&q=80",
  jarritos: "https://images.unsplash.com/photo-1581006852262-7e4307cf6283a?w=300&h=200&fit=crop&q=80",
  lemonade: "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?w=300&h=200&fit=crop&q=80",

  // Jarritos
  "jarritos-mandarin": "https://images.unsplash.com/photo-1582236549696-b5b3bb58df1a?w=300&h=200&fit=crop&q=80",
  "jarritos-punch": "https://images.unsplash.com/photo-1682003454080-9540a1827cea?w=300&h=200&fit=crop&q=80",
  "jarritos-pineapple": "https://images.unsplash.com/photo-1613510493805-82582540eef6?w=300&h=200&fit=crop&q=80",
  "jarritos-mango": "https://images.unsplash.com/photo-1579630942078-100a2f8e9052?w=300&h=200&fit=crop&q=80",
  "jarritos-mineral": "https://images.unsplash.com/photo-1706043645386-f82d16aa8026?w=300&h=200&fit=crop&q=80",

  // Alcoholic Drinks
  "roscato-wine-glass": "https://images.unsplash.com/photo-1606767351797-1664b860ae5a?w=300&h=200&fit=crop&q=80",
  "roscato-wine-bottle": "https://images.unsplash.com/photo-1641759756543-20168fcab299?w=300&h=200&fit=crop&q=80",
  "domestic-beer": "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&h=200&fit=crop&q=80",
  "imported-beer": "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&h=200&fit=crop&q=80",
  michelada: "https://images.unsplash.com/photo-1706642249439-6cffa7a2a210?w=300&h=200&fit=crop&q=80",
  malibu: "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1748077317/malibu_iwczul.png",
  mimosa: "https://images.unsplash.com/photo-1558645836-e44122a743ee?w=300&h=200&fit=crop&q=80",
  "pina-colada": "https://images.unsplash.com/photo-1607446045710-d5a8fd9bc1db?w=300&h=200&fit=crop&q=80",
  margarita: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=300&h=200&fit=crop&q=80",
  "tequila-shot": "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=300&h=200&fit=crop&q=80",

  // Domestic Beers
  "bud-light": "https://images.unsplash.com/photo-1639024468754-ca7b3de1d742?w=300&h=200&fit=crop&q=80",
  "coors-light": "https://images.unsplash.com/photo-1568735031465-2310886272dd?w=300&h=200&fit=crop&q=80",
  "miller-lite": "https://images.unsplash.com/photo-1600111765736-9c59f7afe9e8?w=300&h=200&fit=crop&q=80",
  budweiser: "https://images.unsplash.com/photo-1642647095389-5e62882f32b0?w=300&h=200&fit=crop&q=80",
  "michelob-ultra": "https://images.unsplash.com/photo-1618183479302-1e0aa382c36b?w=300&h=200&fit=crop&q=80",

  // Imported Beers
  "corona-light": "https://images.unsplash.com/photo-1583297233262-1a6152db666f?w=300&h=200&fit=crop&q=80",
  "corona-extra": "https://images.unsplash.com/photo-1592478384392-32aaa92ee421?w=300&h=200&fit=crop&q=80",
  "victoria-beer": "https://images.unsplash.com/photo-1649305094981776598832597?w=300&h=200&fit=crop&q=80",
  "negra-modelo": "https://images.unsplash.com/photo-1574938387777-a145fb8029a5?w=300&h=200&fit=crop&q=80",
  "modelo-especial": "https://images.unsplash.com/photo-1619760078865-ee0f4c6586ee?w=300&h=200&fit=crop&q=80",
  pacifico: "https://images.unsplash.com/photo-1707026792878-120744f44cb3?w=300&h=200&fit=crop&q=80",
  stella: "https://images.unsplash.com/photo-1723195269879-44a4df25ebf7?w=300&h=200&fit=crop&q=80",
  estrella: "https://images.unsplash.com/photo-1664988851211-90e31e6aa23c?w=300&h=200&fit=crop&q=80",
  sol: "https://images.unsplash.com/photo-1580046124432-5f3099ee75c9?w=300&h=200&fit=crop&q=80",
  "xx-amber": "https://images.unsplash.com/photo-1462664450306-25ad6625a342b?w=300&h=200&fit=crop&q=80",
  "xx-lager": "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&h=200&fit=crop&q=80",

  // Margarita flavors
  "margarita-pineapple": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&h=200&fit=crop&q=80",
  "margarita-tamarind": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&h=200&fit=crop&q=80",
  "margarita-mango": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&h=200&fit=crop&q=80",
  "margarita-lemon": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&h=200&fit=crop&q=80",
  "margarita-strawberry": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&h=200&fit=crop&q=80",
  "margarita-cucumber-jalapeno": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=300&h=200&fit=crop&q=80",

  // Tequila brands
  "tequila-don-julio": "https://images.unsplash.com/photo-1635547018520-043b6f0e1a36?w=300&h=200&fit=crop&q=80",
  "tequila-patron": "https://images.unsplash.com/photo-1635547018520-043b6f0e1a36?w=300&h=200&fit=crop&q=80",
  "tequila-casamigos": "https://images.unsplash.com/photo-1635547018520-043b6f0e1a36?w=300&h=200&fit=crop&q=80",
  "tequila-el-jimador": "https://images.unsplash.com/photo-1635547018520-043b6f0e1a36?w=300&h=200&fit=crop&q=80",
  "tequila-mezcal": "https://images.unsplash.com/photo-1635547018520-043b6f0e1a36?w=300&h=200&fit=crop&q=80",
  "tequila-milagro": "https://images.unsplash.com/photo-1635547018520-043b6f0e1a36?w=300&h=200&fit=crop&q=80",
  "tequila-herradura": "https://images.unsplash.com/photo-1635547018520-043b6f0e1a36?w=300&h=200&fit=crop&q=80",
  "tequila-la-gritona": "https://images.unsplash.com/photo-1635547018520-043b6f0e1a36?w=300&h=200&fit=crop&q=80",
  "tequila-1800": "https://images.unsplash.com/photo-1635547018520-043b6f0e1a36?w=300&h=200&fit=crop&q=80",
  "tequila-centenario": "https://images.unsplash.com/photo-1635547018520-043b6f0e1a36?w=300&h=200&fit=crop&q=80",
  "tequila-hornitos": "https://images.unsplash.com/photo-1635547018520-043b6f0e1a36?w=300&h=200&fit=crop&q=80",

  //VEGETARIAN
  "veggie-nachos": "/images/vegetarian/veggie-nachos.jpg",
  "veggie-tacos": "/images/vegetarian/veggie-tacos.jpg",
  "veggie-fries": "/images/vegetarian/veggie-fries.jpg",
  "cheese-empanadas": "/images/vegetarian/cheese-empanadas.jpg",
  "veggie-burrito": "/images/vegetarian/veggie-burrito.jpg",
  "cheese-quesadilla-veg": "/images/vegetarian/cheese-quesadilla.jpg",
  "veggie-quesadilla": "/images/vegetarian/veggie-quesadilla.jpg",

  //COMBINATIONS
  "combination-one": "/images/combinations/combination-one.jpg",
  "combination-two": "/images/combinations/combination-two.jpg",
  "combination-three": "/images/combinations/combination-three.jpg",
  "combination-five": "/images/combinations/combination-five.jpg",
  "combination-six": "/images/combinations/combination-six.jpg",
  "combination-seven": "/images/combinations/combination-seven.jpg",
  "combination-eight": "/images/combinations/combination-eight.jpg",

  //MOLCAJETE
  "steak-&-chicken":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1748013087/lscwzqzgkkdbw2liq6he.png",
  "steak-chicken-&-shrimp":
    "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1748013087/lscwzqzgkkdbw2liq6he.png",

  //SOUPS
  menudo: "/images/soups/menudo.jpg",
  "caldo-de-camaron": "/images/soups/caldo-de-camaron.jpg",
  "birria-ramen": "/images/soups/birria-ramen.jpg",
  "caldo-de-pollo": "/images/soups/caldo-de-pollo.jpg",

  //APPETIZERS:
  "mango-guacamole": "/images/appetizers/mango-guacamole.jpg",
  "guacamole-mexicano": "/images/appetizers/guacamole-mexicano.jpg",
  guacamole: "/images/appetizers/guacamole.jpg",
  "chori-queso": "/images/appetizers/chori-queso.jpg",
  "cheese-dip": "/images/appetizers/cheese-dip.jpg",

  //ESPECIALES DE LA CASA
  "carne-asada": "/images/house-specials/carne-asada.jpg",
  "camarones-a-la-diabla": "/images/house-specials/camarones-a-la-diabla.jpg",
  "steak-ranchero": "/images/house-specials/steak-ranchero.jpg",
  mole: "/images/house-specials/mole.jpg",
  "pollo-fogon": "/images/house-specials/pollo-fogon.jpg",
  milanesa: "/images/house-specials/milanesa.jpg",
  "pollo-bandido": "/images/house-specials/pollo-bandido.jpg",
  "camarones-al-mojo-de-ajo": "/images/house-specials/camarones-al-mojo-de-ajo.jpg",
  "chori-pollo": "/images/house-specials/chori-pollo.jpg",
  parrillada: "/images/house-specials/parrillada.jpg",
  "pizza-birria": "/images/house-specials/pizza-birria.jpg",
  "shrimp-cocktail": "/images/house-specials/shrimp-cocktail.jpg",
  "shrimp-tacos-especial": "/images/house-specials/shrimp-tacos.jpg",
  "shrimp-tostadas": "/images/house-specials/shrimp-tostadas.jpg",

  //SALADS
  "fajita-taco-salad": "/images/salads/fajita-taco-salad.jpg",
  "taco-salad": "/images/salads/taco-salad.jpg",
  "shrimp-salad": "/images/salads/shrimp-salad.jpg",

  //SOME MORE
  coffee: "/images/beverages/coffee.jpg",
  "hot-chocolate": "/images/beverages/hot-chocolate.jpg",
  "orange-juice": "/images/beverages/orange-juice.jpg",

  //BREAKFAST
  "huevos-mexicana": "/scrambled-eggs-with-diced-tomatoes-onions-and-jala.jpg",
  "huevos-papa": "/scrambled-eggs-mixed-with-crispy-golden-potatoes-o.jpg",
  "huevos-chorizo": "/scrambled-eggs-mixed-with-crumbled-red-chorizo-sau.jpg",
  "huevos-jamon": "/scrambled-eggs-with-diced-ham-pieces-on-plate-with.jpg",
  "huevos-divorciados": "/two-sunny-side-up-fried-eggs-on-corn-tortillas-one.jpg",
  "chilaquiles-bowl": "/bowl-of-crispy-tortilla-chips-in-green-salsa-toppe.jpg",
  "chilaquiles-breakfast": "/crispy-tortilla-chips-in-red-salsa-topped-with-let.jpg",
  "huevos-rancheros": "/two-fried-eggs-on-crispy-tortilla-chips-with-ranch.jpg",
  enfrijoladas: "/four-rolled-corn-tortillas-covered-in-black-bean-s.jpg",
  "enfrijoladas-asada": "/four-rolled-tortillas-in-bean-sauce-topped-with-gr.jpg",
  "grilled-panela-cheese": "/grilled-white-panela-cheese-with-sauteed-onions-to.jpg",
  "tostada-especial": "/three-crispy-fried-tostadas-topped-with-refried-be.jpg",
  "torta-veracruzana": "/mexican-breakfast-sandwich-torta-with-lettuce-avoc.jpg",
  "torta-de-jamon-desayuno": "/mexican-breakfast-ham-sandwich-with-lettuce-tomato.jpg",
  mollete: "/three-open-face-mexican-sandwiches-on-bolillo-brea.jpg",
  "granola-bowl": "/images/breakfast/granola-bowl.jpg",
  pancakes: "/images/breakfast/pancakes.jpg",
  "french-toast": "/images/breakfast/french-toast.jpg",
  "avocado-toast": "/images/breakfast/avocado-toast.jpg",
}

// Default fallback image
const DEFAULT_IMAGE = "https://res.cloudinary.com/doxebdn4j/image/upload/w_300,h_200,c_fit/v1748500397/fire_ewktvf.png"

// Component for menu item image with error handling
const MenuItemImage = ({ id, name }: { id: string; name: string }) => {
  const [error, setError] = useState(false)
  const imageUrl = MENU_IMAGES[id as keyof typeof MENU_IMAGES] || DEFAULT_IMAGE

  return (
    <div className="w-full md:w-24 h-24 rounded-md overflow-hidden mb-2 md:mb-0 bg-gray-100">
      <img
        src={error ? DEFAULT_IMAGE : imageUrl}
        alt={name}
        className="w-full h-full object-cover"
        onError={() => setError(true)}
        loading="lazy"
      />
    </div>
  )
}

export default function MenuPage() {
  const { addItem } = useCart()
  const { toast } = useToast()
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({})
  const [unavailableItems, setUnavailableItems] = useState<Set<string>>(new Set())
  const tabsListRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch("/api/menu/availability")
      .then((res) => res.json())
      .then((data) => setUnavailableItems(new Set(data.unavailableItems || [])))
      .catch(() => {})
  }, [])

  const handleAddToCart = (item: any) => {
    const imageUrl = MENU_IMAGES[item.id as keyof typeof MENU_IMAGES] || DEFAULT_IMAGE

    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      image: imageUrl,
    })

    // Show added animation
    setAddedItems((prev) => ({ ...prev, [item.id]: true }))

    // Show toast notification
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart.`,
      duration: 2000,
    })

    // Reset after animation
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [item.id]: false }))
    }, 2000)
  }

  // Helper function to create menu item components
  const createMenuItem = (id: string, name: string, description: string, price: number) => {
    const isSoldOut = unavailableItems.has(id)

    return (
      <div
        key={id}
        className={`flex flex-col md:flex-row justify-between items-start border-b border-dashed border-gray-300 pb-4 ${isSoldOut ? "opacity-60" : ""}`}
      >
        <div className="flex flex-col md:flex-row items-start gap-4 w-full">
          <div className="relative">
            <MenuItemImage id={id} name={name} />
            {isSoldOut && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-md">
                <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">SOLD OUT</span>
              </div>
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-bold">{name}</h3>
              {isSoldOut && (
                <span className="bg-red-100 text-red-700 text-xs font-semibold px-2 py-0.5 rounded">Unavailable</span>
              )}
            </div>
            <p className="text-gray-600">{description}</p>
          </div>
          <div className="flex items-center mt-2 md:mt-0">
            <span className={`text-lg font-bold mr-4 ${isSoldOut ? "text-gray-400" : "text-fogon-orangeDark"}`}>
              ${price.toFixed(2)}
            </span>
            {isSoldOut ? (
              <Button className="bg-gray-400 text-white cursor-not-allowed" disabled>
                <div className="flex items-center">Sold Out</div>
              </Button>
            ) : (
              <Button
                className={`${
                  addedItems[id] ? "bg-green-600 hover:bg-green-700" : "bg-fogon-orange hover:bg-fogon-orangeDark"
                } text-white transition-colors`}
                onClick={() =>
                  handleAddToCart({
                    id,
                    name,
                    price,
                  })
                }
              >
                {addedItems[id] ? (
                  <div className="flex items-center">
                    <Check className="mr-1 h-4 w-4" />
                    Added
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Plus className="mr-1 h-4 w-4" />
                    Add to Cart
                  </div>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    )
  }

  const scrollTabsLeft = () => {
    if (tabsListRef.current) {
      tabsListRef.current.scrollBy({ left: -200, behavior: "smooth" })
    }
  }

  const scrollTabsRight = () => {
    if (tabsListRef.current) {
      tabsListRef.current.scrollBy({ left: 200, behavior: "smooth" })
    }
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30 z-10" />
        <div className="absolute inset-0 bg-black">
          <img
            src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&h=800&fit=crop"
            alt="Fresh Mexican tacos with lime"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=1200&h=600&fit=crop"
            }}
          />
        </div>
        <Navbar />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 text-center">Our Menu</h1>
          <p className="text-xl text-white/90 text-center max-w-2xl">
            Menu items may contain or come into contact with wheat, eggs, nuts and milk.
          </p>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <Tabs defaultValue="tacos" className="w-full">
              <div className="relative flex justify-center mb-8">
                <button
                  onClick={scrollTabsLeft}
                  className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1 shadow-md z-10"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="h-5 w-5 text-fogon-orange" />
                </button>

                <div
                  ref={tabsListRef}
                  className="flex overflow-x-auto scrollbar-hide max-w-full py-2 px-8"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    WebkitOverflowScrolling: "touch",
                  }}
                >
                  <TabsList className="flex space-x-2 min-w-max">
                    <TabsTrigger value="breakfast" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Breakfast
                    </TabsTrigger>
                    <TabsTrigger value="tacos" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Tacos
                    </TabsTrigger>
                    <TabsTrigger value="tortas" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Tortas
                    </TabsTrigger>
                    <TabsTrigger value="burritos" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Burritos
                    </TabsTrigger>
                    <TabsTrigger value="molcajete" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Molcajete
                    </TabsTrigger>
                    <TabsTrigger value="salads" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Salads
                    </TabsTrigger>
                    <TabsTrigger value="quesadillas" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Quesadillas
                    </TabsTrigger>
                    <TabsTrigger value="soups" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Soups
                    </TabsTrigger>
                    <TabsTrigger value="fajitas" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Fajitas
                    </TabsTrigger>
                    <TabsTrigger value="appetizers" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Appetizers
                    </TabsTrigger>
                    <TabsTrigger value="antojitos" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Antojitos
                    </TabsTrigger>
                    <TabsTrigger value="house-specials" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      House Specials
                    </TabsTrigger>
                    <TabsTrigger value="kids-menu" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Kids Menu
                    </TabsTrigger>
                    <TabsTrigger value="special-lunch" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Lunch Special
                    </TabsTrigger>
                    <TabsTrigger value="vegetarian" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Vegetarian
                    </TabsTrigger>
                    <TabsTrigger value="combinations" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Combinations
                    </TabsTrigger>
                    <TabsTrigger value="desserts" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Desserts
                    </TabsTrigger>
                    <TabsTrigger value="beverages" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Beverages
                    </TabsTrigger>
                    <TabsTrigger value="sides" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Sides
                    </TabsTrigger>
                    {/* ALCOHOLIC DRINKS
                    <TabsTrigger value="alcohol" className="px-3 py-2 text-sm md:text-base whitespace-nowrap">
                      Bar Drinks
                    </TabsTrigger>
                     ALCOHOLIC DRINKS */}
                  </TabsList>
                </div>

                <button
                  onClick={scrollTabsRight}
                  className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1 shadow-md z-10"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="h-5 w-5 text-fogon-orange" />
                </button>
              </div>

              {/* TACOS */}
              <TabsContent value="tacos">
                <h2 className="text-3xl font-bold text-center mb-2">Tacos</h2>
                <p className="text-center text-gray-700 max-w-2xl mx-auto mb-8">
                  Cilantro, red onions, mozzarella cheese, rice on the side or frijoles charros. Tacos are served on
                  corn tortilla.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "steak-tacos",
                        "Azada Tacos",
                        "Grilled steak tacos with cilantro, onions, mozzarella cheese & rice or beans.",
                        14.99,
                      ),
                      createMenuItem(
                        "chicken-tacos",
                        "Chicken Tacos",
                        "Seasoned chicken tacos with cilantro, onions, mozzarella cheese & rice or beans.",
                        14.99,
                      ),
                      createMenuItem(
                        "chorizo-tacos",
                        "Chorizo Tacos",
                        "Spicy Mexican sausage tacos with cilantro, onions & mozzarella cheese.",
                        14.99,
                      ),
                      createMenuItem(
                        "tacos-pastor",
                        "Pastor Tacos",
                        "Marinated pork tacos with pineapple, cilantro & onions.",
                        14.99,
                      ),
                      createMenuItem(
                        "barbacoa-tacos",
                        "Barbacoa Tacos",
                        "Slow-cooked beef tacos with cilantro, onions & cheese.",
                        14.99,
                      ),
                      createMenuItem(
                        "carnitas-tacos",
                        "Carnitas Tacos",
                        "Braised pork tacos with cilantro, onions & cheese.",
                        14.99,
                      ),
                      createMenuItem(
                        "quesabirria-tacos",
                        "Quesabirria Tacos",
                        "Four tortillas filled with slow-cooked spiced meat, cheese, cilantro & red onion. Served with consommé.",
                        16,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* BREAKFAST */}
              <TabsContent value="breakfast">
                <h2 className="text-3xl font-bold text-center mb-2">Breakfast</h2>
                <p className="text-center text-gray-700 max-w-2xl mx-auto mb-8">
                  Served with refried beans and tortillas unless otherwise specified.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "huevos-mexicana",
                        "Huevos a la Mexicana",
                        "Scrambled eggs with tomato, onion & jalapeños. Served with refried beans.",
                        12.99,
                      ),
                      createMenuItem(
                        "huevos-papa",
                        "Huevos con Papa",
                        "Scrambled eggs with potatoes. Served with refried beans.",
                        12.99,
                      ),
                      createMenuItem(
                        "huevos-chorizo",
                        "Huevos con Chorizo",
                        "Scrambled eggs cooked with pork sausage. Served with refried beans.",
                        12.99,
                      ),
                      createMenuItem(
                        "huevos-jamon",
                        "Huevos con Jamón",
                        "Scrambled eggs with ham. Served with refried beans.",
                        12.99,
                      ),
                      createMenuItem(
                        "huevos-divorciados",
                        "Huevos Divorciados",
                        "Two fried eggs over corn tortillas, one with red sauce, one with green, served with refried beans.",
                        12.99,
                      ),
                      createMenuItem(
                        "chilaquiles-bowl",
                        "Chilaquiles Bowl",
                        "Tortilla chips in green or red sauce with asada meat, refried beans, queso fresco, onion & cilantro.",
                        15.5,
                      ),
                      createMenuItem(
                        "chilaquiles-breakfast",
                        "Chilaquiles",
                        "Tortilla chips in green or red sauce topped with lettuce, sour cream, eggs & refried beans.",
                        13.5,
                      ),
                      createMenuItem(
                        "huevos-rancheros",
                        "Huevos Rancheros",
                        "Fried eggs served on tortilla chips with flavorful red sauce, beans & avocado slices.",
                        13.25,
                      ),
                      createMenuItem(
                        "enfrijoladas",
                        "Enfrijoladas",
                        "Four rolled tortillas coated in bean sauce, topped with cotija cheese & onion.",
                        10.99,
                      ),
                      createMenuItem(
                        "enfrijoladas-asada",
                        "Enfrijoladas con Asada",
                        "Four rolled tortillas coated in bean sauce, topped with asada steak, cheese & onion.",
                        15.99,
                      ),
                      createMenuItem(
                        "grilled-panela-cheese",
                        "Grilled Panela Cheese",
                        "Grilled panela cheese with onion, tomato, jalapeños & two eggs with beans.",
                        13.5,
                      ),
                      createMenuItem(
                        "tostada-especial",
                        "Tostada Especial",
                        "Three fried tortilla chips topped with refried beans, asada, guacamole & two eggs.",
                        15,
                      ),
                      createMenuItem(
                        "torta-veracruzana",
                        "Torta Veracruzana",
                        "Breakfast sandwich with mayonnaise, lettuce, beans, asada meat & queso fresco.",
                        14.99,
                      ),
                      createMenuItem(
                        "torta-de-jamon-desayuno",
                        "Torta de Jamón (Breakfast)",
                        "Breakfast sandwich with ham, mayonnaise, lettuce, jalapeños, tomato, onions, avocado & queso fresco.",
                        12.5,
                      ),
                      createMenuItem(
                        "mollete",
                        "Mollete",
                        "Three open-face breakfast sandwiches with refried beans, cheese, ham, bacon & chorizo. Topped with avocado.",
                        12.5,
                      ),
                      createMenuItem(
                        "granola-bowl",
                        "Granola Bowl",
                        "Non-fat Greek yogurt with granola & seasonal fruit.",
                        8.5,
                      ),
                      createMenuItem(
                        "pancakes",
                        "Pancakes",
                        "Two pancakes with butter & maple syrup. Add strawberries or chocolate chips for +2.29.",
                        8.5,
                      ),
                      createMenuItem(
                        "french-toast",
                        "French Toast (Half)",
                        "Half order made with Texas toast & seasonal fruit.",
                        6.99,
                      ),
                      createMenuItem(
                        "french-toast",
                        "French Toast (Full)",
                        "Full order made with Texas toast & seasonal fruit.",
                        8.99,
                      ),
                      createMenuItem(
                        "avocado-toast",
                        "Avocado Toast",
                        "Whole grain toast topped with smashed avocado & two eggs.",
                        8.99,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* TORTAS */}
              <TabsContent value="tortas">
                <h2 className="text-3xl font-bold text-center mb-2">Tortas</h2>
                <p className="text-center text-gray-700 max-w-2xl mx-auto mb-8">
                  Mexican sandwiches served with fries or salad depending on the item. Made with fresh bread, avocado,
                  tomato, onion & mayonnaise.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "torta-de-jamon",
                        "Torta de Jamón",
                        "Breakfast sandwich with ham, mayonnaise, lettuce, jalapeños, tomato, onions, avocado & queso fresco.",
                        12.25,
                      ),
                      createMenuItem(
                        "torta-cubana",
                        "Torta Cubana",
                        "Four meats: asada, milanesa (chicken), ham, sausage & egg. Served with fries.",
                        18.5,
                      ),
                      createMenuItem(
                        "torta-birria",
                        "Torta Birria",
                        "Bread with beans, cheese, onion & cilantro. Served with consommé (birria broth).",
                        15.5,
                      ),
                      createMenuItem(
                        "mojarra-frita",
                        "Mojarra Frita",
                        "Fried tilapia served with fries & salad (avocado, tomato, onion).",
                        15.5,
                      ),
                      createMenuItem(
                        "sandwich-cubano",
                        "Sandwich Cubano",
                        "Pork, ham, cheese, mustard & pickles. Served with fries.",
                        14.5,
                      ),
                      createMenuItem(
                        "torta-tradicional",
                        "Torta Tradicional",
                        "Bread, mayonnaise, beans, avocado, lettuce & your choice of meat (asada, pastor or milanesa). Served with fries.",
                        15,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* BURRITOS */}
              <TabsContent value="burritos">
                <h2 className="text-3xl font-bold text-center mb-2">Burritos</h2>
                <p className="text-center text-gray-700 max-w-2xl mx-auto mb-8">
                  Burrito filled with rice, refried beans, lettuce & choice of meat. Served with fries.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "chicken-burrito",
                        "Chicken Burrito",
                        "Flour tortilla filled with chicken, rice, beans & lettuce. Served with fries.",
                        14.99,
                      ),
                      createMenuItem(
                        "steak-burrito",
                        "Asada Burrito",
                        "Flour tortilla filled with grilled steak, rice, beans & lettuce. Served with fries.",
                        14.99,
                      ),
                      createMenuItem(
                        "chorizo-burrito",
                        "Chorizo Burrito",
                        "Flour tortilla filled with Mexican sausage, rice, beans & lettuce. Served with fries.",
                        13.99,
                      ),
                      createMenuItem(
                        "fajita-burrito-steak",
                        "Fajita Burrito",
                        "Flour tortilla filled with sautéed bell peppers, onions & your choice of fajita meat. Served with fries.",
                        14.99,
                      ),
                      createMenuItem(
                        "tacos-pastor",
                        "Pastor Burrito",
                        "Flour tortilla filled with marinated pork, rice, beans & lettuce. Served with fries.",
                        13.99,
                      ),
                      createMenuItem(
                        "wet-burrito",
                        "Burrito Especial",
                        "Topped with queso sauce & filled with guacamole, pastor & asada.",
                        15.99,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* QUESADILLAS */}
              <TabsContent value="quesadillas">
                <h2 className="text-3xl font-bold text-center mb-2">Quesadillas</h2>
                <p className="text-center text-gray-700 max-w-2xl mx-auto mb-8">
                  Flour tortilla filled with cheese & choice of meat. Served with rice and pico.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "grilled-chicken-quesadilla",
                        "Grill Chicken Quesadilla",
                        "Flour tortilla filled with cheese and grilled chicken, served with rice and pico.",
                        14.99,
                      ),
                      createMenuItem(
                        "steak-quesadilla",
                        "Asada Quesadilla",
                        "Flour tortilla filled with cheese and grilled steak, served with rice and pico.",
                        15.5,
                      ),
                      createMenuItem(
                        "pastor-quesadilla",
                        "Pastor Quesadilla",
                        "Flour tortilla filled with cheese and marinated pork, served with rice and pico.",
                        14.5,
                      ),
                      createMenuItem(
                        "birria-quesadilla",
                        "Birria Quesadilla",
                        "Flour tortilla filled with cheese and beef birria, served with rice and pico.",
                        16.99,
                      ),
                      createMenuItem(
                        "mushroom-quesadilla",
                        "Mushroom Quesadilla",
                        "Flour tortilla filled with cheese and sautéed mushrooms, served with rice and pico.",
                        14.99,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* FAJITAS */}
              <TabsContent value="fajitas">
                <h2 className="text-3xl font-bold text-center mb-2">Fajitas</h2>
                <p className="text-center text-gray-700 max-w-2xl mx-auto mb-8">
                  Fajitas mixed with bell peppers, onions, tomato & bell peppers. Served with rice & beans, guacamole,
                  and pico de gallo with corn or flour tortillas.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "fajitas-chicken",
                        "Chicken Fajitas",
                        "Grilled chicken fajitas served with rice, beans & tortillas.",
                        14.99,
                      ),
                      createMenuItem(
                        "fajitas-steak",
                        "Steak Fajitas",
                        "Grilled steak fajitas served with rice, beans & tortillas.",
                        15.99,
                      ),
                      createMenuItem(
                        "steak-&-chicken",
                        "Steak & Chicken Fajitas",
                        "Combination of steak and chicken fajitas with rice, beans & tortillas.",
                        16.99,
                      ),
                      createMenuItem(
                        "fajitas-shrimp",
                        "Shrimp Fajitas",
                        "Grilled shrimp fajitas served with rice, beans & tortillas.",
                        16.99,
                      ),
                      createMenuItem(
                        "fajitas-especial",
                        "Fajitas Especial",
                        "Fajitas with chicken, steak, and shrimp. Served with rice, beans & tortillas.",
                        26,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* APPETIZERS */}
              <TabsContent value="appetizers">
                <h2 className="text-3xl font-bold text-center mb-8">Appetizers</h2>
                <p className="text-center text-gray-700 mb-8">*All served with chips</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "mango-guacamole",
                        "Mango Guacamole",
                        "Fresh guacamole blended with sweet mango chunks. Served with chips.",
                        9.99,
                      ),
                      createMenuItem(
                        "guacamole-mexicano",
                        "Guacamole Mexicano",
                        "Traditional Mexican-style guacamole. Served with chips.",
                        12,
                      ),
                      createMenuItem(
                        "guacamole",
                        "Guacamole",
                        "Classic guacamole made with avocado, lime, onion & cilantro. Served with chips.",
                        7,
                      ),
                      createMenuItem(
                        "chori-queso",
                        "Chori Queso",
                        "Melted cheese dip with chorizo. Served with chips.",
                        9.99,
                      ),
                      createMenuItem("cheese-dip", "Cheese Dip", "Creamy melted cheese dip. Served with chips.", 7),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* ANTOJITOS */}
              <TabsContent value="antojitos">
                <h2 className="text-3xl font-bold text-center mb-8">Antojitos</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "empanadas",
                        "Empanadas",
                        "Three masa dough empanadas with cotija cheese, lettuce & sour cream. Served with rice.",
                        14.5,
                      ),
                      createMenuItem(
                        "huarache",
                        "Huarache",
                        "Masa dough mixed with beans, topped with your choice of meat, lettuce, sour cream & cheese.",
                        13.99,
                      ),
                      createMenuItem(
                        "enchiladas-verdes",
                        "Enchiladas Veracruzanas",
                        "Four chicken enchiladas in red or green sauce with lettuce, rice & beans.",
                        14.99,
                      ),
                      createMenuItem(
                        "enfrijoladas",
                        "Enfrijoladas",
                        "Four tortillas coated in bean sauce, topped with cotija cheese & onion, served with rice.",
                        10.5,
                      ),
                      createMenuItem(
                        "asada-fries",
                        "Asada Fries",
                        "Fries topped with steak, guacamole, pico de gallo, cheese & sour cream.",
                        15.99,
                      ),
                      createMenuItem(
                        "specialty-fries",
                        "Specialty Fries",
                        "Fries topped with choice of meat, cheese, guacamole & sour cream.",
                        15.99,
                      ),
                      createMenuItem(
                        "fajita-fries",
                        "Fajita Fries",
                        "Fries topped with fajita-style chicken or steak, onion, bell pepper & cheese.",
                        15.99,
                      ),
                      createMenuItem("nachos-fajita", "Nachos Fajita", "Choice of meat, veggies & queso sauce.", 15.99),
                      createMenuItem(
                        "sopes",
                        "Sopes",
                        "Two thick masa cakes with your choice of meat, lettuce, beans, cheese & sour cream. Served with rice.",
                        15.5,
                      ),
                      createMenuItem(
                        "tacos-dorados",
                        "Tacos Dorados",
                        "Four crispy rolled tacos with lettuce, cheese, sour cream & rice.",
                        13.99,
                      ),
                      createMenuItem(
                        "enchiladas-michoacanas",
                        "Enchiladas Michoacanas",
                        "Chicken enchiladas served with steak, cabbage, cheese & sour cream. Served with rice & beans.",
                        15.5,
                      ),
                      createMenuItem(
                        "enchiladas-mexicanas",
                        "Enchiladas Mexicanas",
                        "Four tortillas in chili sauce, stuffed with chicken & cheese. Served with rice.",
                        15.5,
                      ),
                      createMenuItem(
                        "birria-fries",
                        "Birria Fries",
                        "Fries topped with birria meat, cheese & consommé.",
                        16.99,
                      ),
                      createMenuItem(
                        "nachos",
                        "Nachos",
                        "Tortilla chips with choice of meat, pico de gallo, cheese & sour cream.",
                        14.99,
                      ),
                      createMenuItem(
                        "pambazo",
                        "Pambazo",
                        "Bread filled with potatoes & chorizo, dipped in red sauce & fried. Served with lettuce, sour cream & queso fresco.",
                        12,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* KIDS MENU */}
              <TabsContent value="kids-menu">
                <h2 className="text-3xl font-bold text-center mb-8">Kids Menu</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "cheese-quesadilla-kids",
                        "Cheese Quesadilla with fries-Kids",
                        "Flour tortilla filled with melted cheese. Served with fries.",
                        7.99,
                      ),
                      createMenuItem("chicken-tenders-kids", "Chicken Tenders-Kids", "Two tenders with fries.", 7.5),
                      createMenuItem(
                        "hot-dog-kids",
                        "Hot Dog with fries-Kids",
                        "Classic hot dog served with fries.",
                        7.5,
                      ),
                      createMenuItem(
                        "kid-taco-azada",
                        "Azada Soft Taco-Kids",
                        "One taco with your choice of meat, served with rice and beans.",
                        7.5,
                      ),
                      createMenuItem(
                        "kid-taco-chicken",
                        "Chicken Soft Taco-Kids",
                        "One taco with your choice of meat, served with rice and beans.",
                        7.5,
                      ),
                      createMenuItem(
                        "kid-taco-pastor",
                        "Pastor Soft Taco-Kids",
                        "One taco with your choice of meat, served with rice and beans.",
                        7.5,
                      ),
                      createMenuItem(
                        "eggs-and-bacon-kids", // Updated key
                        "Eggs & Bacon (Kids)",
                        "Scrambled eggs and bacon served with toast.",
                        5.95,
                      ),
                      createMenuItem("pancakes-syrup", "Pancakes with Syrup", "Two Pancakes with Syrup", 4.99),
                      createMenuItem(
                        "pancakes-strawberries",
                        "Pancakes with Syrup & Strawberries",
                        "Two Pancakes with Syrup and Strawberries",
                        6.99,
                      ),
                      createMenuItem(
                        "pancakes-chocolate",
                        "Pancakes with Syrup & Chocolate Chips",
                        "Two Pancakes with Syrup and Chocolate Chips",
                        6.99,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* Special Lunch */}
              <TabsContent value="special-lunch">
                <h2 className="text-3xl font-bold text-center mb-8">Lunch Special (Monday-Friday 11:00AM-2:00PM)</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem("tamal-lunch", "Tamal Lunch", "One tamal with rice & beans.", 9.99),
                      createMenuItem("soft-tacos-lunch", "Soft Tacos Lunch", "Two soft tacos with rice & beans.", 9.99),
                      createMenuItem(
                        "chimichanga-lunch",
                        "Chimichanga Lunch",
                        "Flour tortilla deep-fried, filled with shredded chicken or ground beef, served with rice, beans, pico de gallo, lettuce & sour cream.",
                        13.5,
                      ),
                      createMenuItem(
                        "enchiladas-lunch",
                        "Enchiladas Lunch",
                        "Two red sauce enchiladas filled with chicken served with rice and beans.",
                        9.99,
                      ),
                      createMenuItem(
                        "tacos-dorados-lunch",
                        "Tacos Dorados Lunch",
                        "Two deep fried roll tacos with rice and beans.",
                        9.99,
                      ),
                      createMenuItem("fajitas-lunch", "Fajitas Lunch", "Chicken or steak fajitas.", 13.99),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* DESSERTS */}
              <TabsContent value="desserts">
                <h2 className="text-3xl font-bold text-center mb-8">Desserts</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "tres-leches",
                        "Tres Leches Cakes-Desert",
                        "Traditional sponge cake soaked in three kinds of milk.",
                        7.99,
                      ),
                      createMenuItem(
                        "bunuelos",
                        "Bunuelos-Dessert",
                        "Crispy fried dough topped with cinnamon sugar, served with ice cream.",
                        7.99,
                      ),
                      createMenuItem(
                        "chocoflan",
                        "Chocoflan-Dessert",
                        "Chocolate cake and flan combination dessert.",
                        7.99,
                      ),
                      createMenuItem(
                        "churros",
                        "Churros-Dessert",
                        "Fried dough pastry coated with cinnamon sugar.",
                        7.99,
                      ),
                      createMenuItem(
                        "esquite-cheetos",
                        "Esquite (With Spicy Cheetos)-Dessert",
                        "Mexican street corn in a cup with mayo, cheese, lime, and chili powder.",
                        7.99,
                      ),
                      createMenuItem(
                        "esquite",
                        "Esquite (Without Spicy Cheetos)-Dessert",
                        "Mexican street corn in a cup with mayo, cheese, lime, and chili powder.",
                        7.99,
                      ),
                      createMenuItem(
                        "cheese-cake",
                        "Cheese Cake-Dessert",
                        "Made with a sweet, soft cheese filling, typically cream cheese.",
                        6.5,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* BEVERAGES */}
              <TabsContent value="beverages">
                <h2 className="text-3xl font-bold text-center mb-8">Beverages</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Fresh Waters - $5.00</h3>
                    <StaggeredReveal
                      baseDelay={100}
                      staggerDelay={100}
                      children={[
                        createMenuItem(
                          "horchata",
                          "Horchata-Fresh Water",
                          "Traditional rice-based drink with cinnamon and vanilla.",
                          5.0,
                        ),
                        createMenuItem(
                          "tamarind-water",
                          "Tamarind-Fresh Water",
                          "Sweet and tangy tamarind water.",
                          5.0,
                        ),
                        createMenuItem(
                          "jamaica-water",
                          "Hibiscus (Jamaica)-Fresh Water",
                          "Tart and refreshing hibiscus flower water.",
                          5.0,
                        ),
                        createMenuItem(
                          "watermelon-water",
                          "Watermelon-Fresh Water",
                          "Sweet and refreshing watermelon water.",
                          5.0,
                        ),
                        createMenuItem(
                          "pineapple-water",
                          "Pineapple-Fresh Water",
                          "Sweet and refreshing pineapple water.",
                          5.0,
                        ),
                      ]}
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Sodas</h3>
                    <StaggeredReveal
                      baseDelay={100}
                      staggerDelay={100}
                      children={[
                        createMenuItem(
                          "machine-soda",
                          "Coca-Cola",
                          "Fountain drinks including Coca-Cola products.",
                          4.5,
                        ),
                        createMenuItem("pepsi", "Pepsi", "Pepsi Products", 4.0),
                        createMenuItem("unsweet-tea", "Unsweet Tea", "Made from brewed liquid tea", 2.5),
                        createMenuItem("sweet-tea", "Sweet Tea", "Made from brewed liquid tea", 2.5),
                        createMenuItem("lemonade", "Lemonade", "Sour beverage typically made from lemon.", 3.5),
                      ]}
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Jarritos</h3>
                    <StaggeredReveal
                      baseDelay={100}
                      staggerDelay={100}
                      children={[
                        createMenuItem(
                          "jarritos-mandarin",
                          "Jarritos Mandarina-Soda",
                          "Mexican mandarin-flavored soda.",
                          4.0,
                        ),
                        createMenuItem("jarritos-punch", "Jarritos Ponche-Soda", "Mexican punch-flavored soda.", 4.0),
                        createMenuItem(
                          "jarritos-pineapple",
                          "Jarritos Piña-Soda",
                          "Mexican pineapple-flavored soda.",
                          4.0,
                        ),
                        createMenuItem("jarritos-mango", "Jarritos Mango-Soda", "Mexican mango-flavored soda.", 4.0),
                        createMenuItem("jarritos-mineral", "Jarritos Agua Mineral", "Mexican mineral water.", 4.0),
                      ]}
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Some More</h3>
                    <StaggeredReveal
                      baseDelay={100}
                      staggerDelay={100}
                      children={[
                        createMenuItem("coffee", "Coffee", "A stimulating hot beverage.", 3.5),
                        createMenuItem("hot-chocolate", "Hot Chocolate", "Be careful, it's hot and sweet.", 4.0),
                        createMenuItem("orange-juice", "Orange Juice", "Fresh squeezed orange juice", 4.5),
                      ]}
                    />
                  </div>
                </div>
              </TabsContent>

              {/* SIDES */}
              <TabsContent value="sides">
                <h2 className="text-3xl font-bold text-center mb-8">Sides</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem("rice", "Rice", "Flavorful Mexican rice as a perfect side dish.", 3.25),
                      createMenuItem("beans", "Beans", "Traditional Mexican beans, slow-cooked to perfection.", 3.25),
                      createMenuItem(
                        "rice-and-beans",
                        "Rice & Beans",
                        "A classic combination of Mexican rice and beans.",
                        6.5,
                      ),
                      createMenuItem("tamal", "Tamal", "Traditional Mexican tamal with authentic fillings.", 3.25),
                      createMenuItem("sour-cream", "Sour Cream", "Creamy sour cream to complement your meal.", 1.99),
                      createMenuItem("pico-de-gallo", "Pico de Gallo", "Fresh tomato, onion, and cilantro salsa.", 2.5),
                      createMenuItem(
                        "tortillas",
                        "Tortillas",
                        "Fresh, warm tortillas to accompany your meal.",
                        0.0, // Price not listed in your content
                      ),
                      createMenuItem("fries", "Fries", "Crispy golden fries, perfectly seasoned.", 4.5),
                      createMenuItem(
                        "shredded-cheese",
                        "Shredded Cheese",
                        "Freshly shredded cheese for topping.",
                        1.99,
                      ),
                      createMenuItem("jalapenos", "Jalapeños", "Spicy jalapeño peppers to add some heat.", 1.5),
                      createMenuItem("eggs-and-bacon", "Eggs & Bacon", "Sramble eggs and bacon", 5.95),
                      createMenuItem(
                        "avocado-slices",
                        "Avocado Slices",
                        "Creamy, green, and buttery-textured pieces of the fruit.",
                        4.0,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* VEGETARIAN */}
              <TabsContent value="vegetarian">
                <h2 className="text-3xl font-bold text-center mb-8">Vegetarian</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "veggie-nachos",
                        "Veggie Nachos",
                        "Tortilla chips with onion, bell pepper, tomato & queso sauce.",
                        13.5,
                      ),
                      createMenuItem(
                        "veggie-tacos",
                        "Veggie Tacos",
                        "Three tacos with bell pepper, onion, tomato, lettuce & avocado. Served with rice.",
                        13.99,
                      ),
                      createMenuItem(
                        "veggie-fries",
                        "Veggie Fries",
                        "Fries topped with pico de gallo & guacamole.",
                        12,
                      ),
                      createMenuItem(
                        "veggie-burrito",
                        "Veggie Burrito",
                        "Filled with rice, beans, onion, bell pepper & mozzarella cheese.",
                        13.99,
                      ),
                      createMenuItem(
                        "cheese-empanadas",
                        "Cheese Empanadas",
                        "Three masa empanadas filled with cheese, topped with cotija cheese & guacamole. Served with rice.",
                        14.5,
                      ),
                      createMenuItem(
                        "cheese-quesadilla-veg", // Key updated to match MENU_IMAGES
                        "Cheese Quesadilla (Veg)",
                        "Flour tortilla filled with cheese, served with fries or rice.",
                        12,
                      ),
                      createMenuItem(
                        "veggie-quesadilla",
                        "Veggie Quesadilla",
                        "Vegetables, mushrooms & mozzarella cheese, served with lettuce, tomato & sour cream.",
                        14,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* ESPECIALES DE LA CASA */}
              <TabsContent value="house-specials">
                <h2 className="text-3xl font-bold text-center mb-8">Especiales de la Casa</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "carne-asada",
                        "Carne Asada",
                        "Skirt steak, salad (avocado, tomato, onion) served with rice, beans & tortillas.",
                        18.99,
                      ),
                      createMenuItem(
                        "steak-ranchero",
                        "Steak Ranchero",
                        "Skirt steak topped with ranchera sauce, served with rice, beans & tortillas.",
                        17.99,
                      ),
                      createMenuItem(
                        "pollo-fogon",
                        "Pollo Fogón",
                        "Grilled chicken breast, shrimp, cheese sauce, pico de gallo served with beans & tortillas.",
                        16.99,
                      ),
                      createMenuItem(
                        "pollo-bandido",
                        "Pollo Bandido",
                        "Grilled chicken, cheese sauce, served with rice & beans.",
                        14.99,
                      ),
                      createMenuItem(
                        "chori-pollo",
                        "Chori Pollo",
                        "Mix of chorizo & chicken, cheese sauce, served with beans & rice.",
                        13.99,
                      ),
                      createMenuItem(
                        "pizza-birria",
                        "Pizza Birria",
                        "Flour tortilla filled with birria meat, cheese & served with consommé.",
                        16.99,
                      ),
                      createMenuItem(
                        "shrimp-tacos-especial",
                        "Shrimp Tacos Especial",
                        "Three shrimp tacos with flour tortilla, cabbage, pico de gallo, served with rice.",
                        15,
                      ),
                      createMenuItem(
                        "camarones-a-la-diabla",
                        "Camarones a la Diabla",
                        "Shrimp covered in red chili sauce, served with rice & salad (avocado, tomato, onion).",
                        18,
                      ),
                      createMenuItem(
                        "mole",
                        "Mole",
                        "Two chicken pieces with our famous mole sauce, rice & tortillas.",
                        15.5,
                      ),
                      createMenuItem(
                        "milanesa",
                        "Milanesa",
                        "Chicken milanesa, salad (avocado, tomato, onion), served with rice.",
                        16.99,
                      ),
                      createMenuItem(
                        "camarones-al-mojo-de-ajo",
                        "Camarones al Mojo de Ajo",
                        "Shrimp cooked in garlic sauce, served with rice & salad (avocado, tomato, onion).",
                        18.99,
                      ),
                      createMenuItem(
                        "parrillada",
                        "Parrillada",
                        "Chicken, pastor, cambray onion, chorizo, steak & shrimp served with rice, beans & tortillas.",
                        22.99,
                      ),
                      createMenuItem(
                        "shrimp-cocktail",
                        "Shrimp Cocktail",
                        "Shrimp mix with avocado, pico de gallo in a spicy tomato sauce served with crackers.",
                        15.5,
                      ),
                      createMenuItem(
                        "shrimp-tostadas",
                        "Shrimp Tostadas",
                        "Three fried tortillas topped with guacamole, shrimp & pico de gallo served with a chipotle sauce.",
                        15.5,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* COMBINATIONS */}
              <TabsContent value="combinations">
                <h2 className="text-3xl font-bold text-center mb-8">Combinations</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "combination-one",
                        "Combination One",
                        "One taco, one enchilada & choice of rice or beans.",
                        14.5,
                      ),
                      createMenuItem(
                        "combination-two",
                        "Combination Two",
                        "One taco, one chile relleno & guacamole salad.",
                        14.5,
                      ),
                      createMenuItem("combination-three", "Combination Three", "One burrito with rice & beans.", 14.5),
                      createMenuItem(
                        "combination-five",
                        "Combination Five",
                        "One tamal, one tostada served with rice.",
                        14.5,
                      ),
                      createMenuItem("combination-six", "Combination Six", "Two enchiladas with rice & beans.", 14.5),
                      createMenuItem(
                        "combination-seven",
                        "Combination Seven",
                        "One chicken quesadilla with rice & beans.",
                        14.99,
                      ),
                      createMenuItem(
                        "combination-eight",
                        "Combination Eight",
                        "Two chiles rellenos with rice & beans.",
                        14.5,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* MOLCAJETE */}
              <TabsContent value="molcajete">
                <h2 className="text-3xl font-bold text-center mb-2">Molcajete</h2>
                <p className="text-center text-gray-700 max-w-2xl mx-auto mb-8">
                  Authentic spicy and flavorful Mexican sauce made with your choice of meat, combined with peppers,
                  onions, cactus, avocado, and queso fresco. Served in a traditional lava rock. Rice and beans included.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "steak-&-chicken",
                        "Steak & Chicken",
                        "Served with rice, beans, and tortillas.",
                        25,
                      ),
                      createMenuItem(
                        "steak-chicken-&-shrimp",
                        "Steak, Chicken & Shrimp",
                        "Served with rice, beans, and tortillas.",
                        28,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* SALADS */}
              <TabsContent value="salads">
                <h2 className="text-3xl font-bold text-center mb-8">Salads</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "fajita-taco-salad",
                        "Fajita Taco Salad",
                        "Choice of meat, sautéed vegetables, queso sauce, lettuce, tomato, sour cream, pico, guacamole & shredded cheese. Steak or chicken / 13 · Shrimp / 13.50",
                        13,
                      ),
                      createMenuItem(
                        "taco-salad",
                        "Taco Salad",
                        "Choice of meat, queso sauce, tomato, sour cream, pico, guacamole & shredded cheese. Ground beef or shredded chicken.",
                        12,
                      ),
                      createMenuItem(
                        "shrimp-salad",
                        "Shrimp Salad",
                        "Romaine lettuce, cherry tomatoes, avocado, red onions & grilled shrimp.",
                        15,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* SOUPS */}
              <TabsContent value="soups">
                <h2 className="text-3xl font-bold text-center mb-8">Soups</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <StaggeredReveal
                    baseDelay={100}
                    staggerDelay={100}
                    children={[
                      createMenuItem(
                        "menudo",
                        "Menudo (Only Sundays)",
                        "Traditional Mexican soup made with beef tripe (cow’s stomach) in a flavorful broth, often with red chili peppers. Served with bread or tortillas.",
                        16,
                      ),
                      createMenuItem(
                        "caldo-de-camaron",
                        "Caldo de Camarón",
                        "A blend of tilapia, shrimp & vegetables served with rice & tortillas.",
                        16.99,
                      ),
                      createMenuItem(
                        "birria-ramen",
                        "Birria Ramen",
                        "Ramen noodles in flavorful birria broth with shredded birria meat, cilantro & onion. Served with corn tortillas & lime.",
                        15.5,
                      ),
                      createMenuItem(
                        "caldo-de-pollo",
                        "Caldo de Pollo",
                        "Chicken soup with vegetables (potatoes, carrots), served with rice & tortillas.",
                        14.99,
                      ),
                    ]}
                  />
                </div>
              </TabsContent>

              {/* ALCOHOLIC DRINKS
              <TabsContent value="alcohol">
                <h2 className="text-3xl font-bold text-center mb-8">Bar Drinks</h2>
                <div className="grid grid-cols-1 gap-8">
                  <div>
                    <h3 className="text-2xl font-bold mb-4">Wine</h3>
                    <StaggeredReveal
                      baseDelay={100}
                      staggerDelay={100}
                      children={[
                        createMenuItem(
                          "roscato-wine-glass",
                          "Roscato (Glass)",
                          "Sweet, lightly sparkling red wine by the glass.",
                          7.99,
                        ),
                        createMenuItem(
                          "roscato-wine-bottle",
                          "Roscato (Bottle)",
                          "Sweet, lightly sparkling red wine by the bottle.",
                          24.99,
                        ),
                      ]}
                    />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-4">Domestic Beers - $4.00</h3>
                    <StaggeredReveal
                      baseDelay={100}
                      staggerDelay={100}
                      children={[
                        createMenuItem("bud-light", "Bud Light", "American light lager beer.", 4.0),
                        createMenuItem("coors-light", "Coors Light", "American light lager beer.", 4.0),
                        createMenuItem("miller-lite", "Miller Lite", "American light lager beer.", 4.0),
                        createMenuItem("budweiser", "Budweiser", "American lager beer.", 4.0),
                        createMenuItem("michelob-ultra", "Michelob Ultra", "Low-carb light lager beer.", 4.0),
                      ]}
                    />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-4">Imported Beers - $5.00</h3>
                    <StaggeredReveal
                      baseDelay={100}
                      staggerDelay={100}
                      children={[
                        createMenuItem("corona-light", "Corona Light", "Mexican light lager beer.", 5.0),
                        createMenuItem("corona-extra", "Corona Extra", "Mexican lager beer.", 5.0),
                        createMenuItem("victoria-beer", "Victoria", "Mexican Vienna-style lager beer.", 5.0),
                        createMenuItem("negra-modelo", "Negra Modelo", "Mexican dark lager beer.", 5.0),
                        createMenuItem("modelo-especial", "Modelo Especial", "Mexican pilsner-style lager beer.", 5.0),
                        createMenuItem("pacifico", "Pacifico", "Mexican pilsner-style lager beer.", 5.0),
                        createMenuItem("stella", "Stella", "Belgian pilsner beer.", 5.0),
                        createMenuItem("estrella", "Estrella", "Spanish pilsner beer.", 5.0),
                        createMenuItem("sol", "Sol", "Mexican light lager beer.", 5.0),
                        createMenuItem("xx-amber", "XX Amber", "Mexican amber lager beer.", 5.0),
                        createMenuItem("xx-lager", "XX Lager", "Mexican lager beer.", 5.0),
                      ]}
                    />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-4">Margaritas - $8.50</h3>
                    <StaggeredReveal
                      baseDelay={100}
                      staggerDelay={100}
                      children={[
                        createMenuItem(
                          "margarita-pineapple",
                          "Pineapple",
                          "Classic margarita with pineapple flavor.",
                          8.5,
                        ),
                        createMenuItem(
                          "margarita-tamarind",
                          "Tamarind",
                          "Classic margarita with tamarind flavor.",
                          8.5,
                        ),
                        createMenuItem("margarita-mango", "Mango", "Classic margarita with mango flavor.", 8.5),
                        createMenuItem("margarita-lemon", "Lemon", "Classic margarita with lemon flavor.", 8.5),
                        createMenuItem(
                          "margarita-strawberry",
                          "Strawberry",
                          "Classic margarita with strawberry flavor.",
                          8.5,
                        ),
                        createMenuItem(
                          "margarita-cucumber-jalapeno",
                          "Cucumber & Jalapeño",
                          "Classic margarita with cucumber and jalapeño flavor.",
                          8.5,
                        ),
                      ]}
                    />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-4">Tequila Shots - $8.50</h3>
                    <StaggeredReveal
                      baseDelay={100}
                      staggerDelay={100}
                      children={[
                        createMenuItem("tequila-don-julio", "Don Julio", "Premium tequila shot.", 8.5),
                        createMenuItem("tequila-patron", "Patrón", "Premium tequila shot.", 8.5),
                        createMenuItem("tequila-casamigos", "Casamigos", "Premium tequila shot.", 8.5),
                        createMenuItem("tequila-el-jimador", "El Jimador", "Premium tequila shot.", 8.5),
                        createMenuItem("tequila-mezcal", "Mezcal", "Premium mezcal shot.", 8.5),
                        createMenuItem("tequila-milagro", "Milagro", "Premium tequila shot.", 8.5),
                        createMenuItem("tequila-herradura", "Herradura", "Premium tequila shot.", 8.5),
                        createMenuItem("tequila-la-gritona", "La Gritona", "Premium tequila shot.", 8.5),
                        createMenuItem("tequila-1800", "1800", "Premium tequila shot.", 8.5),
                        createMenuItem("tequila-centenario", "Centenario", "Premium tequila shot.", 8.5),
                        createMenuItem("tequila-hornitos", "Hornitos", "Premium tequila shot.", 8.5),
                      ]}
                    />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-4">Other Cocktails</h3>
                    <StaggeredReveal
                      baseDelay={100}
                      staggerDelay={100}
                      children={[
                        createMenuItem("michelada", "Michelada", "Tomato juice mixed with beer and spices.", 9.5),
                        createMenuItem("malibu", "Malibu", "White rum, coconut, and pineapple.", 8.5),
                        createMenuItem("mimosa", "Mimosa", "Orange juice and champagne.", 8.5),
                        createMenuItem("pina-colada", "Piña Colada", "Rum, pineapple, and coconut cream.", 9.25),
                      ]}
                    />
                  </div>
                </div>
              </TabsContent>
               ALCOHOLIC DRINKS */}
            </Tabs>
          </ScrollReveal>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-20 bg-fogon-orange">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Complete Your Order?</h2>
            <p className="text-white/90 max-w-2xl mx-auto mb-8">
              Review your selections and proceed to checkout to enjoy our authentic Mexican cuisine.
            </p>
            <Link href="/cart">
              <Button className="bg-white text-fogon-orange hover:bg-gray-100 text-lg px-8 py-6">
                <ShoppingCart className="mr-2 h-5 w-5" />
                View Cart & Checkout
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  )
}
