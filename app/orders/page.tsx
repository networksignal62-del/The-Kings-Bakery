"use client"

import { Header } from "@/components/header"
import { Package, Clock, CheckCircle, XCircle, Truck } from "lucide-react"
import { useState } from "react"
import { SearchDialog } from "@/components/search-dialog"
import Image from "next/image"

interface Order {
  id: string
  date: string
  status: "delivered" | "in-transit" | "preparing" | "cancelled"
  items: {
    name: string
    image: string
    size: string
    quantity: number
    price: number
  }[]
  total: number
  courier: string
  estimatedTime?: string
}

const mockOrders: Order[] = [
  {
    id: "ORD-1234",
    date: "2024-01-15",
    status: "in-transit",
    courier: "John Kamara",
    estimatedTime: "~11:52",
    items: [
      {
        name: "Chicken and vegetable bowls",
        image: "/chicken-vegetable-bowl-with-rice-chicken-vegetable.jpg",
        size: "M",
        quantity: 2,
        price: 15,
      },
    ],
    total: 30,
  },
  {
    id: "ORD-1233",
    date: "2024-01-14",
    status: "delivered",
    courier: "Sarah Johnson",
    items: [
      {
        name: "Healthy Buddha Bowl",
        image: "/healthy-buddha-bowl-with-vegetables-chicken.jpg",
        size: "L",
        quantity: 1,
        price: 18,
      },
      {
        name: "Salmon Poke Bowl",
        image: "/salmon-poke-bowl.png",
        size: "M",
        quantity: 1,
        price: 20,
      },
    ],
    total: 38,
  },
  {
    id: "ORD-1232",
    date: "2024-01-13",
    status: "delivered",
    courier: "Mike Chen",
    items: [
      {
        name: "Spicy Tofu Rice Bowl",
        image: "/spicy-tofu-rice-bowl.jpg",
        size: "S",
        quantity: 3,
        price: 10,
      },
    ],
    total: 30,
  },
  {
    id: "ORD-1231",
    date: "2024-01-12",
    status: "delivered",
    courier: "Emily Davis",
    items: [
      {
        name: "Mediterranean Grain Bowl",
        image: "/mediterranean-grain-bowl-falafel.jpg",
        size: "M",
        quantity: 2,
        price: 14,
      },
    ],
    total: 28,
  },
]

export default function OrdersPage() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState<"all" | "in-transit" | "delivered" | "cancelled">("all")

  const filteredOrders =
    selectedStatus === "all" ? mockOrders : mockOrders.filter((order) => order.status === selectedStatus)

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "in-transit":
        return <Truck className="w-5 h-5 text-[#c8ff00]" />
      case "preparing":
        return <Clock className="w-5 h-5 text-blue-600" />
      case "cancelled":
        return <XCircle className="w-5 h-5 text-red-600" />
    }
  }

  const getStatusText = (status: Order["status"]) => {
    switch (status) {
      case "delivered":
        return "Delivered"
      case "in-transit":
        return "In Transit"
      case "preparing":
        return "Preparing"
      case "cancelled":
        return "Cancelled"
    }
  }

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800"
      case "in-transit":
        return "bg-[#c8ff00] text-black"
      case "preparing":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#c8ff00] via-[#b8f500] to-[#a0e800] p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-[1200px] mx-auto bg-[#e8e8e8] rounded-2xl sm:rounded-3xl lg:rounded-[3rem] p-4 sm:p-6 lg:p-8 shadow-2xl border-2 sm:border-4 border-black min-h-[calc(100vh-4rem)]">
        <Header onSearchOpen={() => setSearchOpen(true)} />

        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-2 sm:mb-4">My Orders</h1>
          <p className="text-base sm:text-lg text-gray-700 font-semibold">Track and manage your order history</p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 sm:gap-3 mb-6 sm:mb-8 bg-white/50 rounded-full p-2 overflow-x-auto">
          <button
            onClick={() => setSelectedStatus("all")}
            className={`px-4 sm:px-6 py-2 rounded-full font-bold text-xs sm:text-sm transition-colors whitespace-nowrap ${
              selectedStatus === "all" ? "bg-[#c8ff00] text-black" : "text-black hover:bg-black/5"
            }`}
          >
            All Orders
          </button>
          <button
            onClick={() => setSelectedStatus("in-transit")}
            className={`px-4 sm:px-6 py-2 rounded-full font-bold text-xs sm:text-sm transition-colors whitespace-nowrap ${
              selectedStatus === "in-transit" ? "bg-[#c8ff00] text-black" : "text-black hover:bg-black/5"
            }`}
          >
            In Transit
          </button>
          <button
            onClick={() => setSelectedStatus("delivered")}
            className={`px-4 sm:px-6 py-2 rounded-full font-bold text-xs sm:text-sm transition-colors whitespace-nowrap ${
              selectedStatus === "delivered" ? "bg-[#c8ff00] text-black" : "text-black hover:bg-black/5"
            }`}
          >
            Delivered
          </button>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 shadow-lg text-center">
              <Package className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-2">No orders found</h3>
              <p className="text-sm sm:text-base text-gray-600 font-semibold">
                {selectedStatus === "all"
                  ? "You haven't placed any orders yet"
                  : `No ${selectedStatus.replace("-", " ")} orders`}
              </p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg">
                <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
                  <div>
                    <div className="flex items-center gap-2 sm:gap-3 mb-2 flex-wrap">
                      <h3 className="text-xl sm:text-2xl font-bold text-black">{order.id}</h3>
                      <span
                        className={`px-3 sm:px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${getStatusColor(order.status)}`}
                      >
                        {getStatusIcon(order.status)}
                        {getStatusText(order.status)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 font-semibold">
                      Ordered on{" "}
                      {new Date(order.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                    {order.status === "in-transit" && (
                      <div className="mt-2 flex items-center gap-2 flex-wrap">
                        <span className="text-xs sm:text-sm text-gray-700 font-semibold">Courier: {order.courier}</span>
                        <span className="text-xs sm:text-sm font-bold text-black">{order.estimatedTime}</span>
                      </div>
                    )}
                  </div>
                  <div className="text-left sm:text-right w-full sm:w-auto">
                    <p className="text-xs sm:text-sm text-gray-600 font-semibold mb-1">Total</p>
                    <p className="text-2xl sm:text-3xl font-bold text-black">Nl {order.total}</p>
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-2 sm:space-y-3">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 sm:gap-4 p-3 bg-gray-50 rounded-2xl">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-black text-sm sm:text-base truncate">{item.name}</h4>
                        <p className="text-xs sm:text-sm text-gray-600 font-semibold">
                          Size: {item.size} • Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-bold text-black text-sm sm:text-base flex-shrink-0">
                        Nl {item.price * item.quantity}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Order Actions */}
                {order.status === "in-transit" && (
                  <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <button className="flex-1 bg-[#c8ff00] text-black hover:bg-[#b8f500] h-10 sm:h-12 rounded-full text-sm sm:text-base font-bold transition-colors">
                      Track Order
                    </button>
                    <button className="flex-1 bg-white border-2 border-black text-black hover:bg-black hover:text-white h-10 sm:h-12 rounded-full text-sm sm:text-base font-bold transition-colors">
                      Contact Courier
                    </button>
                  </div>
                )}

                {order.status === "delivered" && (
                  <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-2 sm:gap-3">
                    <button className="flex-1 bg-[#c8ff00] text-black hover:bg-[#b8f500] h-10 sm:h-12 rounded-full text-sm sm:text-base font-bold transition-colors">
                      Reorder
                    </button>
                    <button className="flex-1 bg-white border-2 border-black text-black hover:bg-black hover:text-white h-10 sm:h-12 rounded-full text-sm sm:text-base font-bold transition-colors">
                      Leave Review
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Bottom Right Logo */}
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
