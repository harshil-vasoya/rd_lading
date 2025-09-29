import Header from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="pt-12 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">

          {/* Large "DISCOVER THE WORLD OF 7RD" text with door handle */}
          <div className="relative mt-20 mb-20 h-full w-full">
          
            <img
              src="/Landing.png"
              alt="Luxury ornate door handle"
              className="w-full h-full object-cover"
            />
           
          </div>
        </div>
      </section>

      {/* Our Journey Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">Our Journey To The Luxury</h2>
          <p className="text-gray-400 mb-16 max-w-2xl mx-auto">
            From the present, we built to the future we're creating
          </p>

          {/* Timeline with cards */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-gray-600"></div>

            <div className="space-y-20">
              {/* 700+ Store Card */}
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2 md:pr-8">
                  <div className="relative bg-gray-900/50 border border-gray-700 rounded-lg p-6 backdrop-blur-sm">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800/20 to-transparent rounded-lg"></div>
                    <div className="relative">
                      <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">700+ Store</h3>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-8">
                  <img
                    src="/luxury-hardware-store-interior.jpg"
                    alt="Store interior"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              </div>

              {/* Here We Are Card */}
              <div className="flex flex-col md:flex-row-reverse items-center gap-8">
                <div className="md:w-1/2 md:pl-8">
                  <div className="relative bg-gray-900/50 border border-gray-700 rounded-lg p-6 backdrop-blur-sm">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800/20 to-transparent rounded-lg"></div>
                    <div className="relative">
                      <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">Here We Are</h3>
                      <p className="text-gray-400 text-sm">
                        Unmatched craftsmanship, innovative designs, and premium materials. Delivering luxury hardware
                        that transforms spaces into timeless elegance.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 md:pr-8">
                  <img
                    src="/luxury-door-hardware-craftsmanship.jpg"
                    alt="Craftsmanship"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              </div>

              {/* Where We're Going Card */}
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="md:w-1/2 md:pr-8">
                  <div className="relative bg-gray-900/50 border border-gray-700 rounded-lg p-6 backdrop-blur-sm">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800/20 to-transparent rounded-lg"></div>
                    <div className="relative">
                      <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">Where We're Going</h3>
                      <p className="text-gray-400 text-sm">
                        A global standard in luxury hardware, pioneering smart solutions and sustainable practices while
                        maintaining our commitment to timeless elegance.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-8">
                  <img
                    src="/modern-luxury-hardware-future-design.jpg"
                    alt="Future design"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Luxury Collections Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            {/* <h2 className="text-3xl md:text-4xl font-light text-white mb-4">Our Luxury Collections</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Discover the world of 7RD — where every product is a blend of artistry and engineering
            </p> */}
          </div>

          {/* Collections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Classic Gold", image: "/gold-luxury-door-handle-classic-design.jpg" },
              { name: "Modern Black", image: "/black-modern-door-handle-minimalist.jpg" },
              { name: "Crystal Elite", image: "/crystal-door-handle-luxury-transparent.jpg" },
              { name: "Vintage Brass", image: "/brass-vintage-door-handle-ornate.jpg" },
              { name: "Platinum Series", image: "/platinum-door-handle-contemporary-luxury.jpg" },
              { name: "Emerald Collection", image: "/emerald-green-luxury-door-handle-premium.jpg" },
            ].map((collection, index) => (
              <div key={index} className="relative group">
                {/* Decorative border frame */}
                <div className="absolute inset-0 p-4">
                  <div className="w-full h-full border-2 border-gray-600 rounded-lg"></div>
                  {/* Corner decorations */}
                  <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-gray-500"></div>
                  <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-gray-500"></div>
                  <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-gray-500"></div>
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-gray-500"></div>
                </div>

                <div className="relative bg-gray-900/30 backdrop-blur-sm rounded-lg p-8 h-80 flex items-center justify-center group-hover:bg-gray-800/40 transition-all duration-300">
                  <img
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.name}
                    className="w-32 h-32 object-contain"
                  />
                </div>

                <div className="text-center mt-4">
                  <h3 className="text-white font-medium">{collection.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-4">Let's build Luxury together</h2>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
            Connect with our collaborations, projects, or business inquiries for premium solutions
          </p>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <Input
                  placeholder="Name"
                  className="bg-gray-900/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-gray-500"
                />
              </div>
              <div>
                <Input
                  placeholder="Email"
                  type="email"
                  className="bg-gray-900/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-gray-500"
                />
              </div>
            </div>
            <div className="mb-6">
              <Textarea
                placeholder="Message"
                rows={4}
                className="bg-gray-900/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-gray-500 resize-none"
              />
            </div>
            <Button className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-medium">
              Send Message
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-3xl font-bold text-white mb-4">
              7<span className="text-red-500">RD</span>
              <span className="text-xs text-white ml-1">®</span>
            </div>

            {/* Social Media Icons */}
            <div className="flex justify-center space-x-4">
              {[
                { icon: "facebook", href: "#" },
                { icon: "twitter", href: "#" },
                { icon: "instagram", href: "#" },
                { icon: "linkedin", href: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <div className="w-5 h-5 bg-white rounded-full"></div>
                </a>
              ))}
            </div>
          </div>

          <div className="text-center text-gray-500 text-sm">
            <p>Copyright © 2025 7RD | Designed by 7RD.LZ</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
