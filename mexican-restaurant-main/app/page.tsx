import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ScrollReveal, StaggeredReveal } from "@/components/scroll-reveal"

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30 z-10" />
        <div className="absolute inset-0 bg-black">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=1200&h=800&fit=crop')",
            }}
          />
        </div>
        <Navbar />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-start">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-up">
              Authentic Mexican Cuisine
            </h1>
            <p className="text-xl text-white/90 mb-8 animate-fade-up" style={{ animationDelay: "200ms" }}>
              We have all natural aguas frescas, authentic fresh Mexican antojitos, tacos with handmade tortillas,
              delicious tamales and much more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: "400ms" }}>
              <Link
                href="https://www.doordash.com/store/el-fogon-veracruzano-columbia-26274560/80181346/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-[#EB1700] hover:bg-[#C21300] text-white text-lg px-8 py-6">DoorDash</Button>
              </Link>
              <Link href="/menu">
                <Button className="border-white text-white hover:bg-white/10 text-lg px-8 py-6 font-medium bg-chart-1">
                  View Menu
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* Featured Items Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Our Specialties</h2>
            <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
              Explore our most-loved dishes, handcrafted with tradition and flavor passed down through generations.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
            <StaggeredReveal
              baseDelay={100}
              staggerDelay={150}
              children={[
                <div
                  key="tacos"
                  className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform hover:scale-105 flex flex-col h-full"
                >
                  <div className="relative h-64 bg-gray-200">
                    <Image
                      src="/images/design-mode/Handmade-Tacos.jpg.jpeg"
                      alt="Handmade Tacos"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold mb-2">Handmade Tacos</h3>
                    <p className="text-gray-600 mb-auto">
                      Authentic tacos with handmade tortillas, fresh toppings, and your choice of filling.
                    </p>
                    <Link href="/menu">
                      <Button className="w-full bg-fogon-orange hover:bg-fogon-orangeDark text-white">Order Now</Button>
                    </Link>
                  </div>
                </div>,
                <div
                  key="aguas"
                  className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform hover:scale-105 flex flex-col h-full"
                >
                  <div className="relative h-64 bg-gray-200">
                    <Image
                      src="/images/design-mode/aguas-frescas.jpg.jpeg"
                      alt="Aguas Frescas"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold mb-2">Aguas Frescas</h3>
                    <p className="text-gray-600 mb-auto">
                      Refreshing natural fruit drinks made daily with fresh fruits and pure water.
                    </p>
                    <Link href="/menu">
                      <Button className="w-full bg-fogon-orange hover:bg-fogon-orangeDark text-white">Order Now</Button>
                    </Link>
                  </div>
                </div>,
                <div
                  key="tamales"
                  className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform hover:scale-105 flex flex-col h-full"
                >
                  <div className="relative h-64 bg-gray-200">
                    <Image
                      src="/images/design-mode/homemade%20%281%29.png"
                      alt="Homemade Cooking"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold mb-2">Homemade Flavor</h3>
                    <p className="text-gray-600 mb-auto">
                      Just like grandma used to make — tamales, grilled favorites, and more.
                    </p>
                    <Link href="/menu">
                      <Button className="w-full bg-fogon-orange hover:bg-fogon-orangeDark text-white">Order Now</Button>
                    </Link>
                  </div>
                </div>,
              ]}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 w-full">
              <ScrollReveal>
                <div className="w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-xl">
                  <img
                    src="/images/restaurant-storefront.jpeg"
                    alt="El Fogon Veracruzano Restaurant Storefront"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              </ScrollReveal>
            </div>
            <div className="lg:w-1/2">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
                <p className="text-gray-600 mb-6">
                  El Fogón Veracruzano was born from a love of family, tradition, and authentic Mexican flavors.
                  Inspired by memories of handmade tortillas and fresh ingredients, we set out to bring the comforting
                  taste of home to our new community in Columbia, Missouri.
                </p>
                <p className="text-gray-600 mb-8">
                  Since opening our doors in 2019, we've grown from serving classic antojitos like esquites and paletas
                  to offering a full menu of traditional dishes. Our mission is to serve warm, flavorful food that feels
                  like it came from your grandmother's kitchen.
                </p>
                <Link href="/about">
                  <Button className="bg-fogon-orange hover:bg-fogon-orangeDark text-white">Learn More About Us</Button>
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">What Our Customers Say</h2>
            <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
              Read what our happy diners have shared on Google and Yelp about their experience.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
            <StaggeredReveal
              baseDelay={100}
              staggerDelay={150}
              children={[
                <div
                  key="maria"
                  className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-fogon-orange h-full flex flex-col"
                >
                  <div className="flex items-center mb-4">
                    <div className="ml-4">
                      <h4 className="font-bold">Eliza Gan</h4>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 italic flex-grow">
                    "Decided to try this place out with no expectations but the food is soooo good! Everything was fresh
                    and delicious. I don’t eat Mexican food that often but I loved everything I ordered. The tacos are
                    really good (better than Canteen 44)! Their homemade salsa is amazing! Highly recommend!"
                  </p>
                </div>,
                <div
                  key="john"
                  className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-fogon-orange h-full flex flex-col"
                >
                  <div className="flex items-center mb-4">
                    <div className="ml-4">
                      <h4 className="font-bold">Taylor Bosworth</h4>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 italic flex-grow">
                    "This place has some of the best street-style tacos I’ve had since Southern California; all in the
                    cutest and most vibrant restaurant on Broadway. The tortillas were obviously fresh, homemade, and
                    delicious. They have a little salsa station where you can add to your food as you like. The aguas
                    frescas were also amazing. I’ll be back!"
                  </p>
                </div>,
                <div
                  key="sarah"
                  className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-fogon-orange h-full flex flex-col"
                >
                  <div className="flex items-center mb-4">
                    <div className="ml-4">
                      <h4 className="font-bold">Chloe Hauptmann</h4>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 italic flex-grow">
                    "This place is cute and cozy, with friendly workers and some of the best Mexican food I’ve had in
                    Missouri. Their hot sauce was actually spicy and so good, and the birria tacos were full of meat and
                    cheese and were so flavorful. I would definitely come here again and would absolutely recommend it."
                  </p>
                </div>,
              ]}
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-20 bg-fogon-orange">
        <div className="container mx-auto px-4 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Experience Authentic Mexican Cuisine?
            </h2>
            <p className="text-white/90 text-xl max-w-2xl mx-auto mb-8">
              Order online for pickup or delivery, or visit us today to enjoy the full El Fogon Veracruzano experience.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="https://www.doordash.com/store/el-fogon-veracruzano-columbia-26274560/80181346/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-[#EB1700] hover:bg-[#C21300] text-white text-lg px-8 py-6">DoorDash</Button>
              </Link>
              <Link href="/menu">
                <Button className="border-white text-white hover:bg-white/10 text-lg px-8 py-6 bg-chart-1">
                  View Menu
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  )
}
