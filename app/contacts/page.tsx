"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from "lucide-react"
import { useState } from "react"
import { SearchDialog } from "@/components/search-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactsPage() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("[v0] Contact form submitted:", formData)
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#c8ff00] via-[#b8f500] to-[#a0e800] p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-[1200px] mx-auto bg-[#e8e8e8] rounded-2xl sm:rounded-3xl lg:rounded-[3rem] p-4 sm:p-6 lg:p-8 shadow-2xl border-2 sm:border-4 border-black">
        <Header onSearchOpen={() => setSearchOpen(true)} />

        {/* Page Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-3 sm:mb-4 text-balance">
            Get In Touch
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-700 font-semibold max-w-2xl mx-auto leading-relaxed">
            Have questions or feedback? We'd love to hear from you. Our team is here to help!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {/* Contact Info Cards */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Phone className="w-7 h-7 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Phone</h3>
            <p className="text-xs sm:text-sm text-gray-700 font-semibold mb-2">Mon-Fri 10AM-10PM</p>
            <a
              href="tel:076533655"
              className="text-base sm:text-lg font-bold text-black hover:text-gray-700 break-words"
            >
              076 533655
            </a>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Mail className="w-7 h-7 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Email</h3>
            <p className="text-xs sm:text-sm text-gray-700 font-semibold mb-2">We'll respond within 24h</p>
            <a
              href="mailto:info@thekingsbakerysl.com"
              className="text-sm sm:text-base lg:text-lg font-bold text-black hover:text-gray-700 break-words"
            >
              info@thekingsbakerysl.com
            </a>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-lg text-center sm:col-span-2 lg:col-span-1">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#c8ff00] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <MapPin className="w-7 h-7 sm:w-8 sm:h-8 text-black" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-black mb-2">Location</h3>
            <p className="text-xs sm:text-sm text-gray-700 font-semibold mb-2">Visit us</p>
            <p className="text-sm sm:text-base lg:text-lg font-bold text-black text-balance">
              117 Main Regent Road, Hill Station, opposite City Supermarket
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 shadow-lg">
            <h2 className="text-2xl sm:text-3xl font-bold text-black mb-4 sm:mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div>
                <label className="block text-xs sm:text-sm font-bold text-black mb-2">Your Name</label>
                <Input
                  type="text"
                  placeholder="John Kamara"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="h-10 sm:h-12 rounded-2xl border-2 border-gray-200 focus:border-black text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-black mb-2">Email Address</label>
                <Input
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="h-10 sm:h-12 rounded-2xl border-2 border-gray-200 focus:border-black text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-black mb-2">Phone Number</label>
                <Input
                  type="tel"
                  placeholder="076 533655"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="h-10 sm:h-12 rounded-2xl border-2 border-gray-200 focus:border-black text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-black mb-2">Subject</label>
                <Input
                  type="text"
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  className="h-10 sm:h-12 rounded-2xl border-2 border-gray-200 focus:border-black text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold text-black mb-2">Message</label>
                <Textarea
                  placeholder="Tell us more about your inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="rounded-2xl border-2 border-gray-200 focus:border-black resize-none text-sm sm:text-base"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-black text-white hover:bg-gray-800 h-10 sm:h-12 lg:h-14 rounded-full text-sm sm:text-base font-bold"
              >
                Send Message <Send className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </form>
          </div>

          {/* FAQ and Additional Info */}
          <div className="space-y-4 sm:space-y-6">
            <div className="bg-black rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 shadow-lg text-white">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Quick Help</h2>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg mb-1">Live Chat</h4>
                    <p className="text-xs sm:text-sm text-gray-300 font-medium">
                      Chat with our support team instantly during business hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#c8ff00] rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base sm:text-lg mb-1">Business Hours</h4>
                    <p className="text-xs sm:text-sm text-gray-300 font-medium">Mon-Fri: 10:00 AM - 10:00 PM</p>
                    <p className="text-xs sm:text-sm text-gray-300 font-medium">Sat-Sun: 11:00 AM - 11:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-4 sm:mb-6">Frequently Asked Questions</h3>
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <h4 className="font-bold text-black mb-2 text-sm sm:text-base">What are the delivery hours?</h4>
                  <p className="text-xs sm:text-sm text-gray-700 font-semibold leading-relaxed">
                    We deliver daily during business hours. Orders placed after hours will be delivered the next day.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-black mb-2 text-sm sm:text-base">Can I modify my order?</h4>
                  <p className="text-xs sm:text-sm text-gray-700 font-semibold leading-relaxed">
                    Yes, you can modify orders within 5 minutes of placing them. Contact support for changes.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-black mb-2 text-sm sm:text-base">Do you offer refunds?</h4>
                  <p className="text-xs sm:text-sm text-gray-700 font-semibold leading-relaxed">
                    If you're not satisfied, we'll refund your order or send a replacement at no extra cost.
                  </p>
                </div>

                <div>
                  <h4 className="font-bold text-black mb-2 text-sm sm:text-base">What areas do you deliver to?</h4>
                  <p className="text-xs sm:text-sm text-gray-700 font-semibold leading-relaxed">
                    We deliver across the Lumley area and beyond within 30-45 minutes.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#c8ff00] rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-3 sm:mb-4">Need immediate help?</h3>
              <p className="text-xs sm:text-sm text-black font-semibold mb-3 sm:mb-4">
                Our customer support team is available to assist you right away
              </p>
              <Button className="w-full bg-black text-white hover:bg-gray-800 h-10 sm:h-12 rounded-full text-sm sm:text-base font-bold">
                Start Live Chat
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
