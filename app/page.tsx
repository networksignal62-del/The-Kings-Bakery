"use client"

import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf, Clock, Truck, Shield } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { SearchDialog } from "@/components/search-dialog"

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#c8ff00] via-[#b8f500] to-[#a0e800] p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-[1400px] mx-auto bg-[#e8e8e8] rounded-3xl lg:rounded-[3rem] p-4 sm:p-6 lg:p-8 shadow-2xl border-2 sm:border-4 border-black">
        <Header onSearchOpen={() => setSearchOpen(true)} />

        {/* Hero Section - Stack on mobile, side-by-side on tablet+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-black mb-4 sm:mb-6 text-balance leading-tight">
              Fresh Local & International Dishes <span className="text-black">from Freetown</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 mb-6 sm:mb-8 leading-relaxed font-semibold">
              Discover delicious homestyle cooking from The Kings Bakery. Specializing in fried rice, jollof rice, and
              more, delivered straight to your home. Located at 117 Main Regent Road, Hill Station, opposite City
              Supermarket.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link href="/menu" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto bg-black text-white hover:bg-gray-800 h-12 sm:h-14 px-6 sm:px-8 rounded-full text-sm sm:text-lg font-bold">
                  Browse Menu <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </Button>
              </Link>
              <Link href="/services" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-black text-black hover:bg-black/5 h-12 sm:h-14 px-6 sm:px-8 rounded-full text-sm sm:text-lg font-bold bg-transparent"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative max-w-md mx-auto w-full">
            <div className="w-full aspect-square rounded-full overflow-hidden shadow-2xl">
              <Image
                src="/chicken-vegetable-bowl-with-rice-chicken-vegetable.jpg"
                alt="Healthy meal bowl"
                width={500}
                height={500}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-[#c8ff00] rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl">
              <p className="text-xs sm:text-sm font-semibold text-black mb-1">Special Offer</p>
              <p className="text-2xl sm:text-3xl font-bold text-black">20% OFF</p>
              <p className="text-xs sm:text-sm text-black">First Order</p>
            </div>
          </div>
        </div>

        {/* Features - Responsive grid: 2 columns on mobile, 4 on tablet+ */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Leaf className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-black mb-1 sm:mb-2">Fresh Daily</h3>
            <p className="text-xs sm:text-sm text-gray-700 font-semibold">Made fresh daily with quality ingredients</p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-black mb-1 sm:mb-2">Fast Delivery</h3>
            <p className="text-xs sm:text-sm text-gray-700 font-semibold">30-45 minutes across Lumley area</p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Truck className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-black mb-1 sm:mb-2">Online Ordering</h3>
            <p className="text-xs sm:text-sm text-gray-700 font-semibold">Order online for exclusive deals</p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-black mb-1 sm:mb-2">Top Rated</h3>
            <p className="text-xs sm:text-sm text-gray-700 font-semibold">4.8/5 from 450+ reviews</p>
          </div>
        </div>

        {/* Popular Dishes */}
        <div>
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black">Popular Dishes</h2>
            <Link href="/menu">
              <Button
                variant="outline"
                className="border-2 border-black text-black hover:bg-black/5 rounded-full font-bold bg-transparent text-xs sm:text-sm px-4 sm:px-6"
              >
                View All
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
              <div className="w-full aspect-square rounded-full overflow-hidden mb-4">
                <Image
                  src="/chicken-vegetable-bowl-with-rice-chicken-vegetable.jpg"
                  alt="Chicken bowl"
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Chicken & Vegetable Bowls</h3>
              <p className="text-xs sm:text-sm text-gray-700 mb-4 font-semibold">Healthy, satisfying, delicious</p>
              <div className="flex items-center justify-between">
                <span className="text-xl sm:text-2xl font-bold text-black">Nl 15</span>
                <Link href="/menu">
                  <Button className="bg-[#c8ff00] text-black hover:bg-[#b8f500] rounded-full font-bold text-xs sm:text-sm px-4 sm:px-6">
                    Order Now
                  </Button>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
              <div className="w-full aspect-square rounded-full overflow-hidden mb-4">
                <Image
                  src="/healthy-buddha-bowl-with-vegetables-chicken.jpg"
                  alt="Buddha bowl"
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Healthy Buddha Bowl</h3>
              <p className="text-xs sm:text-sm text-gray-700 mb-4 font-semibold">Vibrant, nutritious, balanced</p>
              <div className="flex items-center justify-between">
                <span className="text-xl sm:text-2xl font-bold text-black">Nl 14</span>
                <Link href="/menu">
                  <Button className="bg-[#c8ff00] text-black hover:bg-[#b8f500] rounded-full font-bold text-xs sm:text-sm px-4 sm:px-6">
                    Order Now
                  </Button>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
              <div className="w-full aspect-square rounded-full overflow-hidden mb-4">
                <Image
                  src="/salmon-poke-bowl.png"
                  alt="Salmon poke"
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Salmon Poke Bowl</h3>
              <p className="text-xs sm:text-sm text-gray-700 mb-4 font-semibold">Fresh, premium, omega-3 rich</p>
              <div className="flex items-center justify-between">
                <span className="text-xl sm:text-2xl font-bold text-black">Nl 20</span>
                <Link href="/menu">
                  <Button className="bg-[#c8ff00] text-black hover:bg-[#b8f500] rounded-full font-bold text-xs sm:text-sm px-4 sm:px-6">
                    Order Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Right Logo - Hidden on mobile */}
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
