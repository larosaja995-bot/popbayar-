'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Star, TrendingUp, Clock, Loader2 } from 'lucide-react'

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  discount?: number
  game: {
    id: string
    name: string
    slug: string
    icon: string
    category: string
  }
  totalSales: number
  hasDiscount: boolean
}

export default function GameList() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/products?limit=8')
      const result = await response.json()
      
      if (result.success) {
        setProducts(result.data)
      } else {
        setError('Failed to load products')
      }
    } catch (err) {
      setError('Error loading products')
    } finally {
      setLoading(false)
    }
  }

  const getBadgeColor = (badge?: string) => {
    switch (badge) {
      case 'hot':
        return 'bg-red-500 hover:bg-red-600'
      case 'new':
        return 'bg-green-500 hover:bg-green-600'
      case 'sale':
        return 'bg-orange-500 hover:bg-orange-600'
      default:
        return 'bg-gray-500 hover:bg-gray-600'
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatSales = (sales: number) => {
    if (sales >= 1000) {
      return `${(sales / 1000).toFixed(1)}k`
    }
    return sales.toString()
  }

  const getBadge = (product: Product) => {
    if (product.hasDiscount) return 'sale'
    if (product.totalSales > 100) return 'hot'
    return undefined
  }

  if (loading) {
    return (
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center space-y-4">
              <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
              <p className="text-gray-600">Memuat game...</p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <p className="text-red-600 mb-4">{error}</p>
              <Button onClick={fetchProducts} variant="outline">
                Coba Lagi
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Game Terpopuler
            </h2>
            <p className="text-gray-600">
              Pilihan game terbaik dengan harga terjangkau
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <TrendingUp className="h-4 w-4 mr-2" />
              Terlaris
            </Button>
            <Button variant="outline" size="sm">
              <Star className="h-4 w-4 mr-2" />
              Rating Tertinggi
            </Button>
            <Button variant="outline" size="sm">
              <Clock className="h-4 w-4 mr-2" />
              Terbaru
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card 
              key={product.id} 
              className="group hover:shadow-xl transition-all duration-300 border-gray-200 overflow-hidden"
            >
              {/* Game Image Container */}
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  {product.game.icon}
                </div>
                
                {/* Badge */}
                {getBadge(product) && (
                  <Badge 
                    className={`absolute top-3 left-3 ${getBadgeColor(getBadge(product))} text-white text-xs px-2 py-1`}
                  >
                    {getBadge(product)?.toUpperCase()}
                  </Badge>
                )}

                {/* Discount Badge */}
                {product.discount && (
                  <Badge className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1">
                    -{product.discount}%
                  </Badge>
                )}
              </div>

              <CardContent className="p-4">
                {/* Product Name */}
                <h3 className="font-semibold text-lg text-gray-900 mb-1 group-hover:text-orange-600 transition-colors">
                  {product.name}
                </h3>
                
                {/* Game Category */}
                <p className="text-sm text-gray-500 mb-3">{product.game.name}</p>

                {/* Sales Info */}
                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm text-gray-500">
                    {formatSales(product.totalSales)} terjual
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl font-bold text-orange-600">
                      {formatPrice(product.price)}
                    </div>
                    {product.originalPrice && (
                      <div className="text-sm text-gray-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-4 pt-0">
                <Button 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                  onClick={() => {
                    window.location.href = `/checkout?productId=${product.id}`
                  }}
                >
                  Top Up Sekarang
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-8">
          <Button variant="outline" className="hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300">
            Muat Lebih Banyak
          </Button>
        </div>
      </div>
    </section>
  )
}