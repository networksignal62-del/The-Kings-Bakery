"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { MenuItem } from "./menu-data"

export interface CartItem {
  menuItem: MenuItem
  size: "S" | "M" | "L"
  quantity: number
  id: string
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (item: MenuItem, size: "S" | "M" | "L", quantity: number) => void
  removeFromCart: (cartItemId: string) => void
  updateQuantity: (cartItemId: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("foodkea-cart")
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("foodkea-cart", JSON.stringify(cart))
  }, [cart])

  const addToCart = (menuItem: MenuItem, size: "S" | "M" | "L", quantity: number) => {
    const cartItemId = `${menuItem.id}-${size}`
    const existingItem = cart.find((item) => item.id === cartItemId)

    if (existingItem) {
      setCart(cart.map((item) => (item.id === cartItemId ? { ...item, quantity: item.quantity + quantity } : item)))
    } else {
      setCart([...cart, { menuItem, size, quantity, id: cartItemId }])
    }
  }

  const removeFromCart = (cartItemId: string) => {
    setCart(cart.filter((item) => item.id !== cartItemId))
  }

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId)
    } else {
      setCart(cart.map((item) => (item.id === cartItemId ? { ...item, quantity } : item)))
    }
  }

  const clearCart = () => {
    setCart([])
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      return total + item.menuItem.sizes[item.size].price * item.quantity
    }, 0)
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
