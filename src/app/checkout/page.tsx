'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Loader2, ArrowLeft, CheckCircle, AlertCircle, Clock } from 'lucide-react'
import PaymentForm from '@/components/payment-form'
import Header from '@/components/header'
import Footer from '@/components/footer'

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

export default function CheckoutPage() {
  const searchParams = useSearchParams()
  const productId = searchParams.get('productId')
  
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [creatingTransaction, setCreatingTransaction] = useState(false)
  const [transaction, setTransaction] = useState<any>(null)

  useEffect(() => {
    if (productId) {
      fetchProduct()
    } else {
      setError('Product ID is required')
      setLoading(false)
    }
  }, [productId])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/products`)
      const result = await response.json()
      
      if (result.success && result.data.length > 0) {
        // Find the specific product
        const foundProduct = result.data.find((p: Product) => p.id === productId)
        if (foundProduct) {
          setProduct(foundProduct)
        } else {
          setError('Product not found')
        }
      } else {
        setError('Failed to load product')
      }
    } catch (err) {
      setError('Error loading product')
    } finally {
      setLoading(false)
    }
  }

  const handlePaymentSubmit = async (playerData: PlayerData) => {
    if (!product) return

    try {
      setCreatingTransaction(true)

      // Create transaction
      const transactionResponse = await fetch('/api/payment/create-transaction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: product.id,
          quantity: 1,
          playerData,
        }),
      })

      const transactionResult = await transactionResponse.json()

      if (transactionResult.success) {
        setTransaction(transactionResult.data.transaction)

        // Create payment with Midtrans
        const paymentResponse = await fetch('/api/payment/create-payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            transactionId: transactionResult.data.transaction.id,
          }),
        })

        const paymentResult = await paymentResponse.json()

        if (paymentResult.success) {
          // Redirect to Midtrans payment page
          window.location.href = paymentResult.data.redirect_url
        } else {
          setError('Failed to create payment')
        }
      } else {
        setError('Failed to create transaction')
      }
    } catch (err) {
      setError('Error processing payment')
    } finally {
      setCreatingTransaction(false)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center space-y-4">
              <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
              <p className="text-gray-600">Memuat produk...</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Error</h2>
              <p className="text-gray-600 mb-4">{error || 'Product not found'}</p>
              <Button 
                onClick={() => window.history.back()}
                variant="outline"
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-sm">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => window.history.back()}
            className="flex items-center gap-1"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali
          </Button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">Checkout</span>
        </div>

        {/* Checkout Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                1
              </div>
              <span className="ml-2 text-sm font-medium">Data Pembayaran</span>
            </div>
            <div className="w-16 h-1 bg-gray-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">
                2
              </div>
              <span className="ml-2 text-sm text-gray-500">Pembayaran</span>
            </div>
            <div className="w-16 h-1 bg-gray-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-medium">
                3
              </div>
              <span className="ml-2 text-sm text-gray-500">Selesai</span>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <PaymentForm 
          product={product} 
          onSubmit={handlePaymentSubmit}
          loading={creatingTransaction}
        />
      </main>

      <Footer />
    </div>
  )
}