'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Loader2, User, Gamepad2, Shield } from 'lucide-react'

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  discount?: number
  game: {
    name: string
    icon: string
    category: string
  }
}

interface PlayerData {
  playerId: string
  server?: string
  zone?: string
  email?: string
  phone?: string
}

interface PaymentFormProps {
  product: Product
  onSubmit: (playerData: PlayerData) => void
  loading?: boolean
}

export default function PaymentForm({ product, onSubmit, loading = false }: PaymentFormProps) {
  const [playerData, setPlayerData] = useState<PlayerData>({
    playerId: '',
    server: '',
    zone: '',
    email: '',
    phone: '',
  })

  const [errors, setErrors] = useState<Partial<PlayerData>>({})

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const validateForm = () => {
    const newErrors: Partial<PlayerData> = {}

    if (!playerData.playerId.trim()) {
      newErrors.playerId = 'Player ID harus diisi'
    }

    if (!playerData.email.trim()) {
      newErrors.email = 'Email harus diisi'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(playerData.email)) {
      newErrors.email = 'Format email tidak valid'
    }

    if (!playerData.phone.trim()) {
      newErrors.phone = 'Nomor telepon harus diisi'
    } else if (!/^\+?[\d\s-]+$/.test(playerData.phone)) {
      newErrors.phone = 'Format nomor telepon tidak valid'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(playerData)
    }
  }

  const handleInputChange = (field: keyof PlayerData, value: string) => {
    setPlayerData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Payment Form */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Data Pembayaran
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Player ID */}
              <div>
                <Label htmlFor="playerId">Player ID *</Label>
                <Input
                  id="playerId"
                  type="text"
                  placeholder="Masukkan Player ID Anda"
                  value={playerData.playerId}
                  onChange={(e) => handleInputChange('playerId', e.target.value)}
                  className={errors.playerId ? 'border-red-500' : ''}
                />
                {errors.playerId && (
                  <p className="text-red-500 text-sm mt-1">{errors.playerId}</p>
                )}
              </div>

              {/* Server (if applicable) */}
              {(product.game.category === 'Mobile Legends' || 
                product.game.category === 'PUBG Mobile' || 
                product.game.category === 'Free Fire') && (
                <div>
                  <Label htmlFor="server">Server</Label>
                  <Input
                    id="server"
                    type="text"
                    placeholder="Contoh: 1234"
                    value={playerData.server}
                    onChange={(e) => handleInputChange('server', e.target.value)}
                  />
                </div>
              )}

              {/* Zone (if applicable) */}
              {product.game.category === 'Mobile Legends' && (
                <div>
                  <Label htmlFor="zone">Zone ID</Label>
                  <Input
                    id="zone"
                    type="text"
                    placeholder="Contoh: 1234"
                    value={playerData.zone}
                    onChange={(e) => handleInputChange('zone', e.target.value)}
                  />
                </div>
              )}

              <Separator />

              {/* Contact Information */}
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={playerData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={errors.email ? 'border-red-500' : ''}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <Label htmlFor="phone">Nomor Telepon *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+62 812-3456-7890"
                  value={playerData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className={errors.phone ? 'border-red-500' : ''}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full bg-orange-500 hover:bg-orange-600"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  'Lanjut ke Pembayaran'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-1">
        <Card className="sticky top-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gamepad2 className="h-5 w-5" />
              Ringkasan Pesanan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Product Info */}
            <div className="flex items-center space-x-3">
              <div className="text-3xl">{product.game.icon}</div>
              <div>
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-sm text-gray-500">{product.game.name}</p>
              </div>
            </div>

            <Separator />

            {/* Price Details */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Harga</span>
                <span>{formatPrice(product.price)}</span>
              </div>
              
              {product.originalPrice && product.discount && (
                <>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Original Price</span>
                    <span className="line-through">{formatPrice(product.originalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Diskon</span>
                    <span>-{product.discount}%</span>
                  </div>
                </>
              )}

              <Separator />

              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-orange-600">{formatPrice(product.price)}</span>
              </div>
            </div>

            <Separator />

            {/* Features */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Proses Cepat & Aman</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Garansi 100%</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Support 24/7</span>
              </div>
            </div>

            {product.discount && (
              <Badge className="w-full justify-center bg-red-500 hover:bg-red-600">
                Hemat {formatPrice(product.originalPrice! - product.price)}
              </Badge>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}