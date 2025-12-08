'use client'

import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

export default function HeroSection() {
  const banners = [
    {
      id: 1,
      title: "Bonus 10% untuk Semua Game",
      subtitle: "Top up sekarang dan dapatkan bonus ekstra!",
      badge: "PROMOSI",
      bgColor: "bg-gradient-to-r from-orange-400 to-red-500",
      textColor: "text-white"
    },
    {
      id: 2,
      title: "Mobile Legends Diamond Sale",
      subtitle: "Diskon hingga 20% untuk pembelian diamond",
      badge: "DISKON",
      bgColor: "bg-gradient-to-r from-blue-500 to-purple-600",
      textColor: "text-white"
    },
    {
      id: 3,
      title: "PUBG UC Special Offer",
      subtitle: "Dapatkan bonus item eksklusif",
      badge: "LIMITED",
      bgColor: "bg-gradient-to-r from-green-500 to-teal-600",
      textColor: "text-white"
    }
  ]

  const features = [
    {
      icon: "⚡",
      title: "Proses Cepat",
      description: "Transaksi instan tanpa menunggu"
    },
    {
      icon: "🔒",
      title: "Aman 100%",
      description: "Pembayaran terenkripsi dan terjamin"
    },
    {
      icon: "💬",
      title: "Support 24/7",
      description: "Bantuan kapan saja yang Anda butuhkan"
    },
    {
      icon: "🎮",
      title: "Game Lengkap",
      description: "Ribuan game tersedia"
    }
  ]

  return (
    <section className="relative">
      {/* Banner Carousel */}
      <div className="relative overflow-hidden">
        <div className="flex transition-transform duration-300 ease-in-out">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className={`w-full flex-shrink-0 ${banner.bgColor} ${banner.textColor}`}
            >
              <div className="container mx-auto px-4 py-12 md:py-20">
                <div className="flex flex-col md:flex-row items-center justify-between">
                  <div className="text-center md:text-left mb-6 md:mb-0">
                    <Badge className="mb-4 bg-white/20 hover:bg-white/30 text-white border-white/30">
                      {banner.badge}
                    </Badge>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                      {banner.title}
                    </h2>
                    <p className="text-lg md:text-xl opacity-90 mb-6">
                      {banner.subtitle}
                    </p>
                    <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                      Top Up Sekarang
                    </Button>
                  </div>
                  <div className="hidden md:block">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
                      <div className="flex items-center space-x-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-sm font-medium">4.9/5 Rating</p>
                      <p className="text-xs opacity-75">100,000+ Transaksi</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Controls */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {banners.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === 0 ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                <CardContent className="p-4 text-center">
                  <div className="text-3xl mb-2">{feature.icon}</div>
                  <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                  <p className="text-xs text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}