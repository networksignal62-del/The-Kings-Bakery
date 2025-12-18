"use client"

import { Header } from "@/components/header"
import { Package, Truck, Clock, Shield, Recycle, Award, Heart, Users } from "lucide-react"
import { useState } from "react"
import { SearchDialog } from "@/components/search-dialog"

export default function ServicesPage() {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#c8ff00] via-[#b8f500] to-[#a0e800] p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-[1200px] mx-auto bg-[#e8e8e8] rounded-2xl sm:rounded-3xl lg:rounded-[3rem] p-4 sm:p-6 lg:p-8 shadow-2xl border-2 sm:border-4 border-black">
        <Header onSearchOpen={() => setSearchOpen(true)} />

        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-3 sm:mb-4 text-balance">
            Our Services
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-700 font-semibold max-w-3xl mx-auto leading-relaxed">
            Kings Bakery offers local and international dishes made fresh daily, with homestyle cooking delivered
            straight to your home in Freetown, Sierra Leone
          </p>
        </div>

        {/* Main Services - Made responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#c8ff00] rounded-full flex items-center justify-center mb-4 sm:mb-6">
              <Truck className="w-8 h-8 sm:w-10 sm:h-10 text-black" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-black mb-3 sm:mb-4">Fast Delivery</h2>
            <p className="text-sm sm:text-base text-gray-700 font-semibold mb-3 sm:mb-4 leading-relaxed">
              Delivery takes 30-45 minutes on average across the Lumley area and beyond. Order online for faster service
              and exclusive deals or call us directly.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-xs sm:text-sm text-gray-700 font-semibold">
                  30-45 minute delivery across Lumley
                </span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-xs sm:text-sm text-gray-700 font-semibold">Order online or call 076 533655</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-xs sm:text-sm text-gray-700 font-semibold">
                  Homestyle cooking delivered to you
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#c8ff00] rounded-full flex items-center justify-center mb-4 sm:mb-6">
              <Package className="w-8 h-8 sm:w-10 sm:h-10 text-black" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-black mb-3 sm:mb-4">Fresh Daily Cooking</h2>
            <p className="text-sm sm:text-base text-gray-700 font-semibold mb-3 sm:mb-4 leading-relaxed">
              Every dish is made fresh daily. Our specialties include fried rice and jollof rice, alongside a variety of
              local and international dishes prepared with care.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-xs sm:text-sm text-gray-700 font-semibold">
                  Signature fried rice & jollof rice
                </span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-xs sm:text-sm text-gray-700 font-semibold">Local & international cuisine</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-xs sm:text-sm text-gray-700 font-semibold">Made fresh daily</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Additional Services Grid - Made responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Clock className="w-7 h-7 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">Operating Hours</h3>
            <p className="text-xs sm:text-sm text-gray-700 font-semibold leading-relaxed">
              Mon-Fri: 10:00 AM - 10:00 PM
              <br />
              Sat-Sun: 11:00 AM - 11:00 PM
            </p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Shield className="w-7 h-7 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">Quality Guarantee</h3>
            <p className="text-xs sm:text-sm text-gray-700 font-semibold leading-relaxed">
              100% satisfaction guaranteed. If you're not happy, we'll make it right or refund your order.
            </p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Recycle className="w-7 h-7 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">Eco-Friendly</h3>
            <p className="text-xs sm:text-sm text-gray-700 font-semibold leading-relaxed">
              All packaging is recyclable and compostable. We're committed to sustainability.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-black rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white text-center mb-6 sm:mb-8 text-balance">
            Why Choose Kings Bakery?
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-1 sm:mb-2">4.8/5 Rating</h4>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">From 450 customer reviews</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-1 sm:mb-2">Fresh Daily</h4>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">All dishes made fresh every day</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-1 sm:mb-2">2,500 Followers</h4>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">Join our growing community</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Package className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-1 sm:mb-2">Fast Delivery</h4>
              <p className="text-xs sm:text-sm text-gray-300 font-medium">30-45 mins across Lumley area</p>
            </div>
          </div>
        </div>

        {/* Subscription Plans - Made responsive */}
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black text-center mb-6 sm:mb-8 text-balance">
            Subscription Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg border-2 border-transparent hover:border-black transition-all">
              <div className="text-center mb-4 sm:mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-black mb-1 sm:mb-2">Basic</h3>
                <p className="text-xs sm:text-sm text-gray-600 font-semibold">Perfect for trying us out</p>
              </div>
              <div className="text-center mb-4 sm:mb-6">
                <span className="text-3xl sm:text-5xl font-bold text-black">Nl99</span>
                <span className="text-sm sm:text-base text-gray-600 font-semibold">/month</span>
              </div>
              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-700 font-semibold">10 meals per month</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-700 font-semibold">Free delivery</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-700 font-semibold">5% discount</span>
                </li>
              </ul>
              <button className="w-full bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-colors h-10 sm:h-12 rounded-full text-sm sm:text-base font-bold">
                Choose Plan
              </button>
            </div>

            <div className="bg-[#c8ff00] rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg border-2 sm:border-4 border-black md:scale-105">
              <div className="text-center mb-4 sm:mb-6">
                <span className="inline-block bg-black text-white px-3 sm:px-4 py-1 rounded-full text-xs font-bold mb-2 sm:mb-3">
                  MOST POPULAR
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-black mb-1 sm:mb-2">Premium</h3>
                <p className="text-xs sm:text-sm text-black font-semibold">Best value for money</p>
              </div>
              <div className="text-center mb-4 sm:mb-6">
                <span className="text-3xl sm:text-5xl font-bold text-black">Nl199</span>
                <span className="text-sm sm:text-base text-black font-semibold">/month</span>
              </div>
              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#c8ff00]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm text-black font-semibold">25 meals per month</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#c8ff00]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm text-black font-semibold">Free priority delivery</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#c8ff00]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm text-black font-semibold">15% discount</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#c8ff00]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm text-black font-semibold">Exclusive menu items</span>
                </li>
              </ul>
              <button className="w-full bg-black text-white hover:bg-gray-800 h-10 sm:h-12 rounded-full text-sm sm:text-base font-bold">
                Choose Plan
              </button>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg border-2 border-transparent hover:border-black transition-all md:col-span-2 lg:col-span-1">
              <div className="text-center mb-4 sm:mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-black mb-1 sm:mb-2">Enterprise</h3>
                <p className="text-xs sm:text-sm text-gray-600 font-semibold">For teams and offices</p>
              </div>
              <div className="text-center mb-4 sm:mb-6">
                <span className="text-3xl sm:text-5xl font-bold text-black">Nl399</span>
                <span className="text-sm sm:text-base text-gray-600 font-semibold">/month</span>
              </div>
              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-700 font-semibold">Unlimited meals</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-700 font-semibold">Dedicated account manager</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-700 font-semibold">25% discount</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-700 font-semibold">Custom meal planning</span>
                </li>
              </ul>
              <button className="w-full bg-white border-2 border-black text-black hover:bg-black hover:text-white transition-colors h-10 sm:h-12 rounded-full text-sm sm:text-base font-bold">
                Choose Plan
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Right Logo - Hidden on small screens */}
      <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 hidden sm:flex">
        <div className="flex gap-1">
          <div className="w-2 h-12 sm:w-3 sm:h-16 bg-black rounded-full rotate-[20deg]"></div>
          <div className="w-2 h-12 sm:w-3 sm:h-16 bg-black rounded-full rotate-[20deg]"></div>
        </div>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  )
}
