import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen">
      <div className="relative h-[20vh] min-h-[200px]">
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
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">Privacy Policy</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Privacy Policy for El Fogon Veracruzano</h2>
            <p className="text-gray-600 mb-4">
              Last Updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>

            <div className="space-y-6">
              <section>
                <h3 className="text-xl font-semibold mb-3">1. Introduction</h3>
                <p className="text-gray-600">
                  El Fogon Veracruzano ("we," "our," or "us") respects your privacy and is committed to protecting it
                  through our compliance with this policy. This policy describes the types of information we may collect
                  from you or that you may provide when you visit our website at www.elfogonveracruzano.com (our
                  "Website") and our practices for collecting, using, maintaining, protecting, and disclosing that
                  information.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">2. Information We Collect</h3>
                <p className="text-gray-600 mb-3">
                  We collect several types of information from and about users of our Website, including information:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>
                    By which you may be personally identified, such as name, postal address, e-mail address, telephone
                    number, or any other identifier by which you may be contacted online or offline ("personal
                    information");
                  </li>
                  <li>
                    That is about you but individually does not identify you, such as your internet connection, the
                    equipment you use to access our Website, and usage details;
                  </li>
                  <li>
                    About your internet connection, the equipment you use to access our Website, and usage details.
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">3. How We Collect Your Information</h3>
                <p className="text-gray-600 mb-3">We collect this information:</p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>
                    Directly from you when you provide it to us, such as when you make a reservation, place an order, or
                    sign up for our newsletter.
                  </li>
                  <li>
                    Automatically as you navigate through the site. Information collected automatically may include
                    usage details, IP addresses, and information collected through cookies and other tracking
                    technologies.
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">4. How We Use Your Information</h3>
                <p className="text-gray-600 mb-3">
                  We use information that we collect about you or that you provide to us, including any personal
                  information:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>To present our Website and its contents to you.</li>
                  <li>To provide you with information, products, or services that you request from us.</li>
                  <li>To fulfill any other purpose for which you provide it.</li>
                  <li>
                    To carry out our obligations and enforce our rights arising from any contracts entered into between
                    you and us, including for billing and collection.
                  </li>
                  <li>
                    To notify you about changes to our Website or any products or services we offer or provide through
                    it.
                  </li>
                  <li>In any other way we may describe when you provide the information.</li>
                  <li>For any other purpose with your consent.</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">5. Disclosure of Your Information</h3>
                <p className="text-gray-600 mb-3">
                  We may disclose aggregated information about our users, and information that does not identify any
                  individual, without restriction. We may disclose personal information that we collect or you provide
                  as described in this privacy policy:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>To our subsidiaries and affiliates.</li>
                  <li>To contractors, service providers, and other third parties we use to support our business.</li>
                  <li>
                    To a buyer or other successor in the event of a merger, divestiture, restructuring, reorganization,
                    dissolution, or other sale or transfer of some or all of El Fogon Veracruzano's assets.
                  </li>
                  <li>To fulfill the purpose for which you provide it.</li>
                  <li>For any other purpose disclosed by us when you provide the information.</li>
                  <li>With your consent.</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">
                  6. Your Choices About Our Collection, Use, and Disclosure
                </h3>
                <p className="text-gray-600">
                  We strive to provide you with choices regarding the personal information you provide to us. You can
                  choose not to provide us with certain personal information, but that may result in you being unable to
                  use certain features of our Website.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">7. Changes to Our Privacy Policy</h3>
                <p className="text-gray-600">
                  It is our policy to post any changes we make to our privacy policy on this page. If we make material
                  changes to how we treat our users' personal information, we will notify you through a notice on the
                  Website home page. The date the privacy policy was last revised is identified at the top of the page.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">8. Contact Information</h3>
                <p className="text-gray-600">
                  To ask questions or comment about this privacy policy and our privacy practices, contact us at:
                  info@elfogonveracruzano.com or 923 E Broadway, Columbia, MO 65201.
                </p>
              </section>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <Footer />
    </main>
  )
}
