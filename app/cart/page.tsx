"use client"

import { Header } from "@/components/header"
import { ShoppingCart, Minus, Plus, Trash2, ArrowRight } from "lucide-react"
import { useState } from "react"
import { SearchDialog } from "@/components/search-dialog"
import { useCart } from "@/lib/cart-context"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CartPage() {
  const [searchOpen, setSearchOpen] = useState(false)
  const { cart, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart()

  const subtotal = getTotalPrice()
  const deliveryFee = subtotal > 0 ? 5 : 0
  const tax = subtotal * 0.08
  const total = subtotal + deliveryFee + tax

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#c8ff00] via-[#b8f500] to-[#a0e800] p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-[1200px] mx-auto bg-[#e8e8e8] rounded-3xl lg:rounded-[3rem] p-4 sm:p-6 lg:p-8 shadow-2xl border-2 sm:border-4 border-black min-h-[calc(100vh-4rem)]">
        <Header onSearchOpen={() => setSearchOpen(true)} />

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-2">Shopping Cart</h1>
            <p className="text-base sm:text-lg text-gray-700 font-semibold">
              {cart.length} {cart.length === 1 ? "item" : "items"} in your cart
            </p>
          </div>
          {cart.length > 0 && (
            <Button
              onClick={clearCart}
              variant="outline"
              className="border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white rounded-full font-bold bg-transparent w-full sm:w-auto"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Cart
            </Button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 sm:p-16 shadow-lg text-center">
            <ShoppingCart className="w-16 h-16 sm:w-24 sm:h-24 text-gray-400 mx-auto mb-4 sm:mb-6" />
            <h2 className="text-2xl sm:text-3xl font-bold text-black mb-4">Your cart is empty</h2>
            <p className="text-base sm:text-lg text-gray-700 font-semibold mb-6 sm:mb-8">
              Add some delicious meals to get started!
            </p>
            <Link href="/menu">
              <Button className="bg-[#c8ff00] text-black hover:bg-[#b8f500] h-12 sm:h-14 px-6 sm:px-8 rounded-full text-base sm:text-lg font-bold">
                Browse Menu <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => {
                const sizeData = item.menuItem.sizes[item.size]
                const itemTotal = sizeData.price * item.quantity

                return (
                  <div key={item.id} className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden flex-shrink-0 mx-auto sm:mx-0">
                        <Image
                          src={item.menuItem.image || "/placeholder.svg"}
                          alt={item.menuItem.name}
                          width={128}
                          height={128}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row items-start justify-between mb-3 gap-3">
                          <div className="w-full sm:w-auto">
                            <h3 className="text-xl sm:text-2xl font-bold text-black mb-2 text-center sm:text-left">
                              {item.menuItem.name}
                            </h3>
                            <div className="flex items-center justify-center sm:justify-start gap-3 mb-2 flex-wrap">
                              <span className="px-3 py-1 bg-[#c8ff00] text-black text-xs font-bold rounded-full">
                                Size: {item.size}
                              </span>
                              <span className="text-sm text-gray-600 font-semibold">
                                {sizeData.weight}g • {sizeData.portion}{" "}
                                {sizeData.portion === 1 ? "portion" : "portions"}
                              </span>
                            </div>
                            <p className="text-sm text-gray-700 font-semibold line-clamp-2 text-center sm:text-left">
                              {item.menuItem.description}
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-100 transition-colors group mx-auto sm:mx-0"
                          >
                            <Trash2 className="w-5 h-5 text-gray-400 group-hover:text-red-600" />
                          </button>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                          <div className="flex items-center gap-4 w-full sm:w-auto justify-center sm:justify-start">
                            <span className="text-sm text-gray-600 font-semibold">Quantity:</span>
                            <div className="flex items-center gap-3 bg-gray-100 rounded-full px-4 py-2">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                              >
                                <Minus className="w-4 h-4 text-black" />
                              </button>
                              <span className="text-xl font-bold text-black min-w-[2ch] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                              >
                                <Plus className="w-4 h-4 text-black" />
                              </button>
                            </div>
                          </div>

                          <div className="text-center sm:text-right">
                            <p className="text-sm text-gray-600 font-semibold mb-1">
                              Nl {sizeData.price} × {item.quantity}
                            </p>
                            <p className="text-2xl sm:text-3xl font-bold text-black">Nl {itemTotal}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 shadow-lg lg:sticky lg:top-8">
                <h2 className="text-xl sm:text-2xl font-bold text-black mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 font-semibold">Subtotal</span>
                    <span className="text-lg font-bold text-black">Nl {subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 font-semibold">Delivery Fee</span>
                    <span className="text-lg font-bold text-black">Nl {deliveryFee.toFixed(2)}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 font-semibold">Tax (8%)</span>
                    <span className="text-lg font-bold text-black">Nl {tax.toFixed(2)}</span>
                  </div>

                  <div className="h-px bg-gray-300"></div>

                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-black">Total</span>
                    <span className="text-2xl sm:text-3xl font-bold text-black">Nl {total.toFixed(2)}</span>
                  </div>
                </div>

                <Button className="w-full bg-black text-white hover:bg-gray-800 h-12 sm:h-14 rounded-full text-base sm:text-lg font-bold mb-3">
                  Proceed to Checkout <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

                <Link href="/menu">
                  <Button
                    variant="outline"
                    className="w-full border-2 border-black text-black hover:bg-black hover:text-white rounded-full font-bold bg-transparent"
                  >
                    Continue Shopping
                  </Button>
                </Link>
              </div>

              {/* Promo Banner */}
              <div className="bg-[#c8ff00] rounded-2xl sm:rounded-3xl p-6 shadow-lg">
                <h3 className="text-base sm:text-lg font-bold text-black mb-2">Free Delivery on Orders Nl 50+</h3>
                <p className="text-sm text-black font-semibold">
                  {subtotal >= 50
                    ? "You qualify for free delivery!"
                    : `Add Nl ${(50 - subtotal).toFixed(2)} more to get free delivery`}
                </p>
                {subtotal < 50 && (
                  <div className="mt-3 w-full bg-black/20 rounded-full h-2">
                    <div
                      className="bg-black h-2 rounded-full transition-all"
                      style={{ width: `${Math.min((subtotal / 50) * 100, 100)}%` }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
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
