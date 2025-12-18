"use client"

import { Search, ShoppingCart, Menu } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"
import { useCart } from "@/lib/cart-context"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import Image from "next/image"

interface HeaderProps {
  onSearchOpen?: () => void
}

export function Header({ onSearchOpen }: HeaderProps) {
  const { getTotalItems } = useCart()
  const pathname = usePathname()
  const totalItems = getTotalItems()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const isActive = (path: string) => pathname === path

  const navigationLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/services", label: "Services" },
    { href: "/orders", label: "Orders" },
    { href: "/contacts", label: "Contacts" },
  ]

  return (
    <header className="flex items-center justify-between mb-6 sm:mb-8">
      <Link href="/" className="flex items-center hover:opacity-80 transition-opacity flex-shrink-0">
        <Image
          src="/kings-bakery-logo.png"
          alt="Kings Bakery"
          width={120}
          height={120}
          className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-lg object-contain"
        />
      </Link>

      <nav className="hidden lg:flex items-center gap-2 xl:gap-4 bg-white/50 rounded-full px-4 xl:px-6 py-2">
        {navigationLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`px-3 xl:px-4 py-2 text-xs xl:text-sm font-medium rounded-full transition-colors ${
              isActive(link.href) ? "bg-[#c8ff00] text-black font-bold" : "text-black hover:bg-black/5"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Right section */}
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={onSearchOpen}
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/50 flex items-center justify-center hover:bg-white/70 transition-colors flex-shrink-0"
        >
          <Search className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
        </button>

        <Link href="/profile" className="hidden sm:block">
          <Avatar className="w-10 h-10 sm:w-12 sm:h-12 cursor-pointer hover:opacity-80 transition-opacity">
            <AvatarImage src="/diverse-user-avatars.png" alt="User" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </Link>

        <span className="hidden sm:inline text-xs sm:text-sm text-black font-medium">
          {totalItems} {totalItems === 1 ? "item" : "items"}
        </span>

        {/* Cart button */}
        <Link href="/cart">
          <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/50 flex items-center justify-center hover:bg-white/70 transition-colors relative flex-shrink-0">
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-[#c8ff00] rounded-full flex items-center justify-center text-xs font-bold text-black">
                {totalItems}
              </span>
            )}
          </button>
        </Link>

        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/50 hover:bg-white/70"
            >
              <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-[#e8e8e8]">
            <SheetHeader>
              <SheetTitle className="text-left flex items-center gap-2">
                <Image
                  src="/kings-bakery-logo.png"
                  alt="Kings Bakery"
                  width={60}
                  height={60}
                  className="w-12 h-12 rounded-lg object-contain"
                />
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-2 mt-8">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 text-base font-medium rounded-2xl transition-colors ${
                    isActive(link.href) ? "bg-[#c8ff00] text-black font-bold" : "text-black hover:bg-white/50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 text-base font-medium rounded-2xl transition-colors ${
                  isActive("/profile") ? "bg-[#c8ff00] text-black font-bold" : "text-black hover:bg-white/50"
                }`}
              >
                Profile
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
