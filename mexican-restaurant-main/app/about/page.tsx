import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ScrollReveal, StaggeredReveal } from "@/components/scroll-reveal"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30 z-10" />
        <div className="absolute inset-0 bg-black">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=1200&h=600&fit=crop&q=80')",
            }}
          />
        </div>
        <Navbar />
        <div className="relative z-20 container mx-auto px-4 h-full flex flex-col justify-center items-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 text-center">About Us</h1>
          <p className="text-xl text-white/90 text-center max-w-2xl">
            Discover the story behind our kitchen — where tradition, flavor, and family come together to bring you the
            true taste of Mexico.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 w-full">
              <ScrollReveal>
                {/* Simple img tag for better mobile compatibility */}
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
                  At El Fogón Veracruzano, our story is rooted in family, tradition, and a passion for authentic Mexican
                  flavors. Growing up, we were surrounded by the aroma of handmade tortillas and fresh ingredients
                  straight from the fields. These memories inspired us to bring the comforting taste of home to our new
                  community in Columbia, Missouri.
                </p>
                <p className="text-gray-600 mb-6">
                  When we arrived, we felt something was missing—true Mexican antojitos like those found on the streets
                  back home. That's what sparked our dream to open our doors in 2019. We began with simple, beloved
                  snacks like esquites, fruta picada, and paletas. In 2022, we expanded and became El Fogón Veracruzano,
                  offering homemade empanadas and more traditional dishes made with love.
                </p>
                <p className="text-gray-600">
                  Our mission is to serve food that feels like it was made in your grandmother's kitchen—warm,
                  authentic, and full of heart. As we continue to grow, we're proud to share our culture through recipes
                  inspired by both tradition and modern Mexican cuisine.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Our Values</h2>
            <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
              We're dedicated to honoring authentic Mexican flavors, crafting every dish with care, and creating a
              welcoming space where everyone feels at home.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggeredReveal
              baseDelay={100}
              staggerDelay={150}
              children={[
                <div key="authenticity" className="bg-white rounded-lg shadow-lg p-6 h-full flex flex-col">
                  <div className="w-12 h-12 bg-fogon-orange rounded-full flex items-center justify-center mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Authenticity</h3>
                  <p className="text-gray-600 flex-grow">
                    We're proud to preserve the rich flavors and traditional cooking techniques of Mexican cuisine,
                    especially from Veracruz. Passed down through generations, our recipes stay true to their roots and
                    reflect the heart of our heritage.
                  </p>
                </div>,
                <div key="quality" className="bg-white rounded-lg shadow-lg p-6 h-full flex flex-col">
                  <div className="w-12 h-12 bg-fogon-orange rounded-full flex items-center justify-center mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Quality</h3>
                  <p className="text-gray-600 flex-grow">
                    We use only the freshest ingredients, sourcing locally when possible. Our tortillas are handmade
                    daily, our salsas are prepared fresh each morning, and we take pride in the care and consistency of
                    every dish we serve.
                  </p>
                </div>,
                <div key="community" className="bg-white rounded-lg shadow-lg p-6 h-full flex flex-col">
                  <div className="w-12 h-12 bg-fogon-orange rounded-full flex items-center justify-center mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Community</h3>
                  <p className="text-gray-600 flex-grow">
                    We believe in giving back to the community that supports us. From joining local events to supporting
                    neighborhood causes, we aim to create a welcoming space where everyone feels at home—just like
                    family.
                  </p>
                </div>,
              ]}
            />
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Our Restaurant</h2>
            <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
              Experience the warmth, flavor, and hospitality of El Fogón Veracruzano—where every visit feels like home.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <StaggeredReveal
              baseDelay={100}
              staggerDelay={150}
              children={[
                <div key="chef1" className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="relative h-64">
                    <Image
                      src="/images/design-mode/dining-area-overview.jpg.jpeg"
                      alt="Warm and inviting dining area with traditional decor."
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1">Authentic Atmosphere</h3>
                    <p className="text-fogon-orange font-medium mb-3">Warm & Welcoming Space</p>
                    <p className="text-gray-600">
                      Our dining room blends vibrant colors and Mexican décor to create a cozy environment where every
                      guest feels right at home.
                    </p>
                  </div>
                </div>,
                <div key="chef2" className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="relative h-64">
                    <Image
                      src="/images/design-mode/happy-customers-eating.jpg.jpeg"
                      alt="Customers enjoying their meal in a cozy and friendly atmosphere."
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1">Moments to Share</h3>
                    <p className="text-fogon-orange font-medium mb-3">Comfort & Community</p>
                    <p className="text-gray-600">
                      From casual lunches to family dinners, every table invites connection, laughter, and the joy of a
                      good meal.
                    </p>
                  </div>
                </div>,
                <div key="chef3" className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="relative h-64">
                    <Image
                      src="/images/design-mode/friendly-service-moment.jpg.jpeg"
                      alt="Smiling waitress serving guests at El Fogón Veracruzano."
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1">Service with Heart</h3>
                    <p className="text-fogon-orange font-medium mb-3">Friendly & Attentive Staff</p>
                    <p className="text-gray-600">
                      Our team is dedicated to making your experience special — always ready with a smile and the care
                      that defines true hospitality.
                    </p>
                  </div>
                </div>,
              ]}
            />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Aguas Frescas that Refresh the Soul</h2>
            <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
              Discover the vibrant world of traditional Mexican aguas frescas—from creamy horchata to tropical
              pineapple, every jar brings a refreshing taste of home.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <StaggeredReveal
              baseDelay={100}
              staggerDelay={100}
              children={[
                <div key="gallery1" className="relative h-64 rounded-lg overflow-hidden">
                  <Image
                    src="/images/design-mode/horchata.jpg.jpeg"
                    alt="Creamy horchata in a mason jar with a green straw"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>,
                <div key="gallery2" className="relative h-64 rounded-lg overflow-hidden">
                  <Image
                    src="/images/design-mode/jamaica.jpg.jpeg"
                    alt="Refreshing jamaica (hibiscus) agua fresca"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>,
                <div key="gallery3" className="relative h-64 rounded-lg overflow-hidden">
                  <Image
                    src="/images/design-mode/tamarindo.jpg.jpeg"
                    alt="Sweet and tangy tamarindo agua fresca"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>,
                <div key="gallery4" className="relative h-64 rounded-lg overflow-hidden">
                  <Image
                    src="/images/design-mode/horchata-2.jpg.jpeg"
                    alt="Creamy horchata with a green straw"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>,
                <div key="gallery5" className="relative h-64 rounded-lg overflow-hidden">
                  <Image
                    src="/images/design-mode/pineapple.jpg.jpeg"
                    alt="Refreshing pineapple agua fresca in a mason jar"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>,
                <div key="gallery6" className="relative h-64 rounded-lg overflow-hidden">
                  <Image
                    src="/images/design-mode/watermelon.jpg.jpeg"
                    alt="Refreshing watermelon agua fresca in a mason jar"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Come Experience Our Food</h2>
            <p className="text-white/90 text-xl max-w-2xl mx-auto mb-8">
              Visit us today to experience the authentic flavors of Mexico or order online for delivery or pickup.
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
