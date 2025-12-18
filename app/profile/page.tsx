"use client"

import type React from "react"

import { Header } from "@/components/header"
import { User, MapPin, CreditCard, Bell, Shield, Heart, LogOut, Edit } from "lucide-react"
import { useState } from "react"
import { SearchDialog } from "@/components/search-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"

export default function ProfilePage() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: "John Kamara",
    email: "john.kamara@gmail.com",
    phone: "+232 76 533655",
    address: "23 Robert, Street Freetown",
  })

  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    promotions: true,
    newsletter: false,
  })

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    setIsEditing(false)
    console.log("[v0] Profile updated:", profileData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#c8ff00] via-[#b8f500] to-[#a0e800] p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-[1200px] mx-auto bg-[#e8e8e8] rounded-2xl sm:rounded-3xl lg:rounded-[3rem] p-4 sm:p-6 lg:p-8 shadow-2xl border-2 sm:border-4 border-black">
        <Header onSearchOpen={() => setSearchOpen(true)} />

        {/* Profile Header - Made responsive with vertical layout on mobile */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 shadow-lg mb-4 sm:mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <Avatar className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 border-4 border-[#c8ff00]">
              <AvatarImage src="/diverse-user-avatars.png" alt={profileData.name} />
              <AvatarFallback className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                {profileData.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-2">{profileData.name}</h1>
              <p className="text-sm sm:text-base lg:text-lg text-gray-700 font-semibold mb-3 sm:mb-4 break-words">
                {profileData.email}
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-3">
                <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#c8ff00] text-black text-xs sm:text-sm font-bold rounded-full">
                  Premium Member
                </span>
                <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-black text-white text-xs sm:text-sm font-bold rounded-full">
                  125 Orders
                </span>
              </div>
            </div>
            <Button
              onClick={() => setIsEditing(!isEditing)}
              className="w-full sm:w-auto bg-black text-white hover:bg-gray-800 h-10 sm:h-12 px-4 sm:px-6 rounded-full text-sm sm:text-base font-bold"
            >
              <Edit className="w-4 h-4 mr-2" />
              {isEditing ? "Cancel" : "Edit Profile"}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Personal Information */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#c8ff00] rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-black">Personal Information</h2>
              </div>

              {isEditing ? (
                <form onSubmit={handleSaveProfile} className="space-y-3 sm:space-y-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Full Name</label>
                    <Input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      className="h-10 sm:h-12 rounded-2xl border-2 border-gray-200 focus:border-black text-sm sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Email Address</label>
                    <Input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      className="h-10 sm:h-12 rounded-2xl border-2 border-gray-200 focus:border-black text-sm sm:text-base"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-black mb-2">Phone Number</label>
                    <Input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      className="h-10 sm:h-12 rounded-2xl border-2 border-gray-200 focus:border-black text-sm sm:text-base"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#c8ff00] text-black hover:bg-[#b8f500] h-10 sm:h-12 rounded-full text-sm sm:text-base font-bold"
                  >
                    Save Changes
                  </Button>
                </form>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 font-semibold mb-1">Full Name</p>
                    <p className="text-base sm:text-lg font-bold text-black">{profileData.name}</p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 font-semibold mb-1">Email Address</p>
                    <p className="text-base sm:text-lg font-bold text-black break-words">{profileData.email}</p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600 font-semibold mb-1">Phone Number</p>
                    <p className="text-base sm:text-lg font-bold text-black">{profileData.phone}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Delivery Address */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#c8ff00] rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-black">Delivery Address</h2>
              </div>

              {isEditing ? (
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-black mb-2">Address</label>
                  <Input
                    type="text"
                    value={profileData.address}
                    onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                    className="h-10 sm:h-12 rounded-2xl border-2 border-gray-200 focus:border-black text-sm sm:text-base"
                  />
                </div>
              ) : (
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 font-semibold mb-1">Primary Address</p>
                  <p className="text-base sm:text-lg font-bold text-black">{profileData.address}</p>
                </div>
              )}

              <Button
                variant="outline"
                className="mt-3 sm:mt-4 w-full border-2 border-black text-black hover:bg-black hover:text-white rounded-full text-sm sm:text-base font-bold bg-transparent"
              >
                Add New Address
              </Button>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#c8ff00] rounded-full flex items-center justify-center">
                  <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-black">Payment Methods</h2>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <div className="p-3 sm:p-4 bg-gray-50 rounded-2xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                    <div className="w-10 h-7 sm:w-12 sm:h-8 bg-black rounded flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">VISA</span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-black text-sm sm:text-base">•••• •••• •••• 4242</p>
                      <p className="text-xs text-gray-600 font-semibold">Expires 12/25</p>
                    </div>
                  </div>
                  <span className="px-2 sm:px-3 py-1 bg-[#c8ff00] text-black text-xs font-bold rounded-full whitespace-nowrap">
                    Default
                  </span>
                </div>

                <div className="p-3 sm:p-4 bg-gray-50 rounded-2xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-10 h-7 sm:w-12 sm:h-8 bg-black rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">MC</span>
                    </div>
                    <div>
                      <p className="font-bold text-black text-sm sm:text-base">•••• •••• •••• 8888</p>
                      <p className="text-xs text-gray-600 font-semibold">Expires 08/26</p>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                variant="outline"
                className="mt-3 sm:mt-4 w-full border-2 border-black text-black hover:bg-black hover:text-white rounded-full text-sm sm:text-base font-bold bg-transparent"
              >
                Add Payment Method
              </Button>
            </div>
          </div>

          {/* Right Column - Settings & Stats */}
          <div className="space-y-4 sm:space-y-6">
            {/* Quick Stats */}
            <div className="bg-black rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg text-white">
              <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Your Stats</h3>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-gray-300 font-medium">Total Orders</span>
                  <span className="text-xl sm:text-2xl font-bold">125</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-gray-300 font-medium">Total Spent</span>
                  <span className="text-xl sm:text-2xl font-bold">Nl1,875</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-gray-300 font-medium">Rewards Points</span>
                  <span className="text-xl sm:text-2xl font-bold text-[#c8ff00]">2,450</span>
                </div>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#c8ff00] rounded-full flex items-center justify-center">
                  <Bell className="w-5 h-5 text-black" />
                </div>
                <h3 className="text-xl font-bold text-black">Notifications</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-black text-sm">Order Updates</p>
                    <p className="text-xs text-gray-600 font-semibold">Get notified about your orders</p>
                  </div>
                  <Switch
                    checked={notifications.orderUpdates}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, orderUpdates: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-black text-sm">Promotions</p>
                    <p className="text-xs text-gray-600 font-semibold">Receive special offers</p>
                  </div>
                  <Switch
                    checked={notifications.promotions}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, promotions: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-black text-sm">Newsletter</p>
                    <p className="text-xs text-gray-600 font-semibold">Weekly recipe ideas</p>
                  </div>
                  <Switch
                    checked={notifications.newsletter}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, newsletter: checked })}
                  />
                </div>
              </div>
            </div>

            {/* Favorites */}
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#c8ff00] rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-black" />
                </div>
                <h3 className="text-xl font-bold text-black">Favorites</h3>
              </div>

              <p className="text-sm text-gray-700 font-semibold mb-4">You have 8 favorite dishes</p>

              <Button className="w-full bg-[#c8ff00] text-black hover:bg-[#b8f500] rounded-full font-bold">
                View Favorites
              </Button>
            </div>

            {/* Security */}
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#c8ff00] rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-black" />
                </div>
                <h3 className="text-xl font-bold text-black">Security</h3>
              </div>

              <Button
                variant="outline"
                className="w-full mb-3 border-2 border-black text-black hover:bg-black hover:text-white rounded-full font-bold bg-transparent"
              >
                Change Password
              </Button>

              <Button
                variant="outline"
                className="w-full border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white rounded-full font-bold bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Log Out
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
