"use client"

import { useState, useMemo } from "react"
import { Search, X } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { menuItems } from "@/lib/menu-data"
import Image from "next/image"
import { useRouter } from "next/navigation"

interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return []

    const query = searchQuery.toLowerCase()
    return menuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query)) ||
        item.ingredients.toLowerCase().includes(query),
    )
  }, [searchQuery])

  const handleSelectItem = (itemId: string) => {
    const index = menuItems.findIndex((item) => item.id === itemId)
    router.push(`/menu?item=${index}`)
    onOpenChange(false)
    setSearchQuery("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Search Menu</DialogTitle>
        </DialogHeader>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search for dishes, ingredients, or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 hover:bg-gray-100 rounded-full p-1"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto mt-4">
          {searchQuery && filteredItems.length === 0 && (
            <p className="text-center text-gray-500 py-8">No dishes found matching "{searchQuery}"</p>
          )}

          {!searchQuery && <p className="text-center text-gray-500 py-8">Type to search for dishes...</p>}

          <div className="space-y-3">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelectItem(item.id)}
                className="w-full flex items-center gap-4 p-3 rounded-lg hover:bg-gray-100 transition-colors text-left"
              >
                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-black truncate">{item.name}</h4>
                  <p className="text-sm text-gray-600 truncate">{item.description}</p>
                  <div className="flex gap-2 mt-1 flex-wrap">
                    {item.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="text-xs bg-[#c8ff00] text-black px-2 py-1 rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-black">${item.sizes.M.price}</p>
                  <p className="text-xs text-gray-500">Medium</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
