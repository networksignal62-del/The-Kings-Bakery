"use client"

import { useState, useEffect } from "react"
import { RefreshCw, Eye, Star, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import Image from "next/image"
import { menuItems } from "@/lib/menu-data"
import { useCart } from "@/lib/cart-context"
import { SearchDialog } from "@/components/search-dialog"
import { useSearchParams } from "next/navigation"

export default function MenuPage() {
  const searchParams = useSearchParams()
  const itemParam = searchParams.get("item")

  const [currentItemIndex, setCurrentItemIndex] = useState(() => {
    if (itemParam) {
      const index = Number.parseInt(itemParam, 10)
      return !isNaN(index) && index >= 0 && index < menuItems.length ? index : 0
    }
    return 0
  })

  const [selectedSize, setSelectedSize] = useState<"S" | "M" | "L">("M")
  const [quantity, setQuantity] = useState(1)
  const [searchOpen, setSearchOpen] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    if (itemParam) {
      const index = Number.parseInt(itemParam, 10)
      if (!isNaN(index) && index >= 0 && index < menuItems.length) {
        setCurrentItemIndex(index)
        setSelectedSize("M")
        setQuantity(1)
      }
    }
  }, [itemParam])

  const currentItem = menuItems[currentItemIndex]
  const sizeData = currentItem.sizes[selectedSize]

  const handleNextItem = () => {
    setCurrentItemIndex((prev) => (prev + 1) % menuItems.length)
    setSelectedSize("M")
    setQuantity(1)
  }

  const handleAddToCart = () => {
    addToCart(currentItem, selectedSize, quantity)
    // Reset quantity after adding
    setQuantity(1)
  }

  const handleSizeChange = (size: "S" | "M" | "L") => {
    setSelectedSize(size)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#c8ff00] via-[#b8f500] to-[#a0e800] p-4 sm:p-6 lg:p-8 flex items-center justify-center">
      <div className="w-full max-w-[1400px] bg-[#e8e8e8] rounded-3xl lg:rounded-[3rem] p-4 sm:p-6 lg:p-8 shadow-2xl border-2 sm:border-4 border-black">
        <Header onSearchOpen={() => setSearchOpen(true)} />

        {/* Main Content - Made grid responsive: 1 column on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          {/* Left Column - Food Images - Stack images vertically on mobile, show side by side on larger screens */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6">
            {/* Current Item */}
            <div className="relative">
              <div className="w-full max-w-md mx-auto aspect-square rounded-full overflow-hidden shadow-xl">
                <Image
                  src={currentItem.image || "/placeholder.svg"}
                  alt={currentItem.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={handleNextItem}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                title="Next dish"
              >
                <RefreshCw className="w-5 h-5 sm:w-7 sm:h-7 text-black" />
              </button>
              <button
                onClick={handleNextItem}
                className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 w-10 h-10 sm:w-14 sm:h-14 bg-gray-400/80 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-500/80 transition-colors"
                title="View next"
              >
                <Eye className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </button>
            </div>

            {/* Next Item Preview - Hidden on mobile, visible on tablet+ */}
            <div className="relative hidden md:block">
              <div className="w-full aspect-square rounded-full overflow-hidden shadow-xl">
                <Image
                  src={menuItems[(currentItemIndex + 1) % menuItems.length].image || "/placeholder.svg"}
                  alt={menuItems[(currentItemIndex + 1) % menuItems.length].name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={handleNextItem}
                className="absolute bottom-8 right-8 w-14 h-14 bg-gray-400/80 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-500/80 transition-colors"
                title="View this dish"
              >
                <RefreshCw className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>

          {/* Middle Column - Product Details - Full width on mobile and tablet, 4 columns on desktop */}
          <div className="lg:col-span-4 space-y-3 sm:space-y-4">
            {/* Product Info Card */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
              <h1 className="text-2xl sm:text-3xl font-bold text-black mb-3 sm:mb-4 text-balance">
                {currentItem.name}
              </h1>

              <p className="text-xs sm:text-sm text-gray-700 mb-4 sm:mb-6 leading-relaxed font-semibold">
                {currentItem.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                {currentItem.features.map((feature) => (
                  <span
                    key={feature}
                    className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold rounded-full ${
                      feature === "special offer" ? "bg-[#c8ff00] text-black" : "bg-black text-white"
                    }`}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* Current Order Card */}
            <div className="bg-black rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg text-white">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h3 className="text-base sm:text-lg font-bold">Current order</h3>
                <span className="text-base sm:text-lg font-bold">~11:52</span>
              </div>

              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <span className="text-xs sm:text-sm text-gray-400">Courier</span>
                <span className="text-xs sm:text-sm font-medium">John Kamara</span>
              </div>

              {/* Progress Tracker - Scaled down for mobile */}
              <div className="flex items-center justify-between">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#c8ff00] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
                <div className="flex-1 flex items-center justify-center gap-0.5 sm:gap-1 px-1">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#c8ff00] rounded-full"></div>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                </div>
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#c8ff00] rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-black"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="flex-1 flex items-center justify-center gap-0.5 sm:gap-1 px-1">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                </div>
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    />
                  </svg>
                </div>
                <div className="flex-1 flex items-center justify-center gap-0.5 sm:gap-1 px-1">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-600 rounded-full"></div>
                </div>
                <button className="w-7 h-7 sm:w-8 sm:h-8 border-2 border-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Nutritional Value Card */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
              <h3 className="text-base sm:text-lg font-bold text-black mb-4 sm:mb-6">Nutritional value per 100g</h3>

              <div className="grid grid-cols-4 gap-2 sm:gap-4">
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1 sm:mb-2 font-semibold">kcal</p>
                  <p className="text-xl sm:text-2xl font-bold text-black">{currentItem.nutritional.kcal}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1 sm:mb-2 font-semibold">proteins</p>
                  <p className="text-xl sm:text-2xl font-bold text-black">{currentItem.nutritional.proteins}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1 sm:mb-2 font-semibold">fats</p>
                  <p className="text-xl sm:text-2xl font-bold text-black">{currentItem.nutritional.fats}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1 sm:mb-2 font-semibold">carbs</p>
                  <p className="text-xl sm:text-2xl font-bold text-black">{currentItem.nutritional.carbohydrates}</p>
                </div>
              </div>
            </div>

            {/* Storage Terms Card */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
              <h3 className="text-base sm:text-lg font-bold text-black mb-2 sm:mb-3">
                Terms and conditionals of storage
              </h3>

              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-semibold">{currentItem.storage}</p>
            </div>
          </div>

          {/* Right Column - Order Details - Full width on mobile/tablet, 3 columns on desktop */}
          <div className="lg:col-span-3 space-y-3 sm:space-y-4">
            {/* Tags and Ingredients */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
              <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                {currentItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#c8ff00] text-black text-xs font-bold rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-base sm:text-lg font-bold text-black mb-3 sm:mb-4">Ingredients</h3>

              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-semibold">
                {currentItem.ingredients}
              </p>
            </div>

            {/* Restaurant Info */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h3 className="text-base sm:text-lg font-bold text-black">Kings Bakery</h3>
                <span className="text-xs sm:text-sm font-bold text-black">{currentItem.restaurant.distance}</span>
              </div>

              {/* Rating and Details */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1 sm:mb-2 font-semibold">Rating</p>
                  <div className="flex items-center justify-center gap-1">
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-black text-black" />
                    <span className="text-lg sm:text-xl font-bold text-black">{sizeData.rating}</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1 sm:mb-2 font-semibold">Portion</p>
                  <p className="text-lg sm:text-xl font-bold text-black">{sizeData.portion}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1 sm:mb-2 font-semibold">Weight</p>
                  <p className="text-lg sm:text-xl font-bold text-black">{sizeData.weight}g</p>
                </div>
              </div>
            </div>

            {/* Delivery Time */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-bold text-black">Delivery</h3>
                <span className="text-lg sm:text-xl font-bold text-black">{sizeData.deliveryTime}</span>
              </div>
            </div>

            {/* Price and Add to Cart */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <div>
                  <p className="text-xs text-gray-600 mb-1 font-semibold">Price</p>
                  <p className="text-2xl sm:text-3xl font-bold text-black">Nl{sizeData.price}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-2 text-center font-semibold">Amount</p>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                    >
                      <Minus className="w-3 h-3 sm:w-4 sm:h-4 text-black" />
                    </button>
                    <span className="text-xl sm:text-2xl font-bold text-black min-w-[2ch] text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                    >
                      <Plus className="w-3 h-3 sm:w-4 sm:h-4 text-black" />
                    </button>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                className="w-full bg-black text-white hover:bg-gray-800 h-10 sm:h-12 rounded-full text-xs sm:text-sm font-bold"
              >
                Add to cart
              </Button>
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
