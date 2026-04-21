import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function TermsAndConditionsPage() {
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
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">Terms and Conditions</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Terms and Conditions for El Fogon Veracruzano</h2>
            <p className="text-gray-600 mb-4">
              Last Updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>

            <div className="space-y-6">
              <section>
                <h3 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h3>
                <p className="text-gray-600">
                  By accessing or using the website of El Fogon Veracruzano ("we," "our," or "us") at
                  www.elfogonveracruzano.com (the "Website"), you agree to be bound by these Terms and Conditions and
                  all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited
                  from using or accessing this Website.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">2. Use License</h3>
                <p className="text-gray-600 mb-3">
                  Permission is granted to temporarily download one copy of the materials on El Fogon Veracruzano's
                  Website for personal, non-commercial transitory viewing only. This is the grant of a license, not a
                  transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Modify or copy the materials;</li>
                  <li>Use the materials for any commercial purpose, or for any public display;</li>
                  <li>
                    Attempt to decompile or reverse engineer any software contained on El Fogon Veracruzano's Website;
                  </li>
                  <li>Remove any copyright or other proprietary notations from the materials; or</li>
                  <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
                </ul>
                <p className="text-gray-600 mt-3">
                  This license shall automatically terminate if you violate any of these restrictions and may be
                  terminated by El Fogon Veracruzano at any time. Upon terminating your viewing of these materials or
                  upon the termination of this license, you must destroy any downloaded materials in your possession
                  whether in electronic or printed format.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">3. Online Ordering and Reservations</h3>
                <p className="text-gray-600 mb-3">
                  El Fogon Veracruzano offers online ordering and reservation services through our Website. By using
                  these services, you agree to provide accurate and complete information about yourself and your order
                  or reservation. We reserve the right to refuse service, terminate accounts, or cancel orders or
                  reservations at our discretion.
                </p>
                <p className="text-gray-600">
                  For online orders, prices and availability of menu items are subject to change without notice. We make
                  every effort to display accurate information, but we do not warrant that product descriptions or other
                  content is accurate, complete, reliable, current, or error-free.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">4. Disclaimer</h3>
                <p className="text-gray-600">
                  The materials on El Fogon Veracruzano's Website are provided on an 'as is' basis. El Fogon Veracruzano
                  makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties
                  including, without limitation, implied warranties or conditions of merchantability, fitness for a
                  particular purpose, or non-infringement of intellectual property or other violation of rights.
                  Further, El Fogon Veracruzano does not warrant or make any representations concerning the accuracy,
                  likely results, or reliability of the use of the materials on its Website or otherwise relating to
                  such materials or on any sites linked to this site.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">5. Limitations</h3>
                <p className="text-gray-600">
                  In no event shall El Fogon Veracruzano or its suppliers be liable for any damages (including, without
                  limitation, damages for loss of data or profit, or due to business interruption) arising out of the
                  use or inability to use the materials on El Fogon Veracruzano's Website, even if El Fogon Veracruzano
                  or a El Fogon Veracruzano authorized representative has been notified orally or in writing of the
                  possibility of such damage.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">6. Accuracy of Materials</h3>
                <p className="text-gray-600">
                  The materials appearing on El Fogon Veracruzano's Website could include technical, typographical, or
                  photographic errors. El Fogon Veracruzano does not warrant that any of the materials on its Website
                  are accurate, complete, or current. El Fogon Veracruzano may make changes to the materials contained
                  on its Website at any time without notice. However, El Fogon Veracruzano does not make any commitment
                  to update the materials.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">7. Links</h3>
                <p className="text-gray-600">
                  El Fogon Veracruzano has not reviewed all of the sites linked to its Website and is not responsible
                  for the contents of any such linked site. The inclusion of any link does not imply endorsement by El
                  Fogon Veracruzano of the site. Use of any such linked website is at the user's own risk.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">8. Modifications</h3>
                <p className="text-gray-600">
                  El Fogon Veracruzano may revise these Terms and Conditions for its Website at any time without notice.
                  By using this Website, you are agreeing to be bound by the then current version of these Terms and
                  Conditions.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">9. Governing Law</h3>
                <p className="text-gray-600">
                  These terms and conditions are governed by and construed in accordance with the laws of the State of
                  Missouri and you irrevocably submit to the exclusive jurisdiction of the courts in Columbia, Missouri.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">10. Contact Information</h3>
                <p className="text-gray-600">
                  If you have any questions about these Terms and Conditions, please contact us at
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
