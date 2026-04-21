import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function CookiesPolicyPage() {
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
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">Cookies Policy</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Cookies Policy for El Fogon Veracruzano</h2>
            <p className="text-gray-600 mb-4">
              Last Updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>

            <div className="space-y-6">
              <section>
                <h3 className="text-xl font-semibold mb-3">1. What Are Cookies</h3>
                <p className="text-gray-600">
                  Cookies are small text files that are placed on your computer or mobile device when you visit a
                  website. They are widely used to make websites work more efficiently and provide information to the
                  owners of the site. Cookies enhance user experience by allowing websites to remember your preferences
                  and understand how you use different parts of a website.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">2. How We Use Cookies</h3>
                <p className="text-gray-600 mb-3">
                  El Fogon Veracruzano uses cookies for a variety of reasons, including to:
                </p>
                <ul className="list-disc pl-6 text-gray-600 space-y-2">
                  <li>Make our website work as you'd expect</li>
                  <li>Remember your settings during and between visits</li>
                  <li>Improve the speed/security of the site</li>
                  <li>Allow you to share pages with social networks like Facebook</li>
                  <li>Continuously improve our website for you</li>
                  <li>Make our marketing more efficient</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">3. Types of Cookies We Use</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium">Essential Cookies</h4>
                    <p className="text-gray-600">
                      These cookies are necessary for the website to function properly. They enable core functionality
                      such as security, network management, and account access. You may disable these by changing your
                      browser settings, but this may affect how the website functions.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium">Performance Cookies</h4>
                    <p className="text-gray-600">
                      These cookies help us understand how visitors interact with our website by collecting and
                      reporting information anonymously. They help us know which pages are the most and least popular
                      and see how visitors move around the site.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium">Functionality Cookies</h4>
                    <p className="text-gray-600">
                      These cookies enable the website to provide enhanced functionality and personalization. They may
                      be set by us or by third-party providers whose services we have added to our pages.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium">Targeting Cookies</h4>
                    <p className="text-gray-600">
                      These cookies may be set through our site by our advertising partners. They may be used by those
                      companies to build a profile of your interests and show you relevant advertisements on other
                      sites.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">4. Managing Cookies</h3>
                <p className="text-gray-600 mb-3">
                  Most web browsers allow some control of most cookies through the browser settings. To find out more
                  about cookies, including how to see what cookies have been set, visit{" "}
                  <a
                    href="https://www.aboutcookies.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fogon-orange hover:underline"
                  >
                    www.aboutcookies.org
                  </a>{" "}
                  or{" "}
                  <a
                    href="https://www.allaboutcookies.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fogon-orange hover:underline"
                  >
                    www.allaboutcookies.org
                  </a>
                  .
                </p>
                <p className="text-gray-600">
                  To opt out of being tracked by Google Analytics across all websites, visit{" "}
                  <a
                    href="https://tools.google.com/dlpage/gaoptout"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fogon-orange hover:underline"
                  >
                    https://tools.google.com/dlpage/gaoptout
                  </a>
                  .
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">5. Changes to Our Cookies Policy</h3>
                <p className="text-gray-600">
                  We may update our Cookies Policy from time to time. Any changes will be posted on this page and, where
                  appropriate, notified to you by email or when you next visit our website. We encourage you to
                  periodically review this page for the latest information on our cookie practices.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">6. Contact Us</h3>
                <p className="text-gray-600">
                  If you have any questions about our Cookies Policy, please contact us at info@elfogonveracruzano.com
                  or 923 E Broadway, Columbia, MO 65201.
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
