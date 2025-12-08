'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2 } from 'lucide-react'

interface Game {
  id: string
  name: string
  icon: string
  category: string
  products: any[]
}

export default function GameCategories() {
  const [games, setGames] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchGames()
  }, [])

  const fetchGames = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/games?limit=8')
      const result = await response.json()
      
      if (result.success) {
        setGames(result.data)
      } else {
        setError('Failed to load games')
      }
    } catch (err) {
      setError('Error loading games')
    } finally {
      setLoading(false)
    }
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Mobile Legends': 'bg-gradient-to-br from-blue-500 to-blue-600',
      'PUBG Mobile': 'bg-gradient-to-br from-orange-500 to-red-500',
      'Free Fire': 'bg-gradient-to-br from-yellow-500 to-orange-500',
      'Genshin Impact': 'bg-gradient-to-br from-purple-500 to-pink-500',
      'Call of Duty': 'bg-gradient-to-br from-green-500 to-teal-500',
      'Valorant': 'bg-gradient-to-br from-red-500 to-pink-500',
      'Apex Legends': 'bg-gradient-to-br from-gray-600 to-gray-800',
      'Roblox': 'bg-gradient-to-br from-blue-400 to-purple-500',
    }
    return colors[category] || 'bg-gradient-to-br from-gray-500 to-gray-600'
  }

  if (loading) {
    return (
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center space-y-4">
              <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
              <p className="text-gray-600">Memuat kategori...</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <p className="text-red-600 mb-4">{error}</p>
              <button 
                onClick={fetchGames}
                className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
              >
                Coba Lagi
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Group games by category and count products
  const categories = games.reduce((acc: any[], game) => {
    const existingCategory = acc.find(cat => cat.name === game.category)
    if (existingCategory) {
      existingCategory.gameCount += game.products.length
    } else {
      acc.push({
        id: game.category.toLowerCase().replace(/\s+/g, '-'),
        name: game.category,
        icon: game.icon,
        color: getCategoryColor(game.category),
        gameCount: game.products.length
      })
    }
    return acc
  }, [])

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Kategori Game Populer
            </h2>
            <p className="text-gray-600">
              Top up game favorit Anda dengan mudah dan aman
            </p>
          </div>
          <Badge variant="secondary" className="hidden md:flex">
            {categories.reduce((total, cat) => total + cat.gameCount, 0)}+ Produk
          </Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => (
            <Card 
              key={category.id} 
              className="group cursor-pointer hover:shadow-lg transition-all duration-200 border-gray-200 hover:border-orange-300"
            >
              <CardContent className="p-4 text-center">
                <div className={`w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 rounded-lg ${category.color} flex items-center justify-center text-2xl md:text-3xl group-hover:scale-110 transition-transform duration-200`}>
                  {category.icon}
                </div>
                <h3 className="font-semibold text-sm text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-500">
                  {category.gameCount} Produk
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <Badge variant="outline" className="cursor-pointer hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300 transition-colors">
            Lihat Semua Game →
          </Badge>
        </div>
      </div>
    </section>
  )
}