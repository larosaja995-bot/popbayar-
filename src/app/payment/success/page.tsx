'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { CheckCircle, Home, Download, Share2, Clock, Shield } from 'lucide-react'
import Header from '@/components/header'
import Footer from '@/components/footer'

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams()
  const [transactionData, setTransactionData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const orderId = searchParams.get('order_id')
  const transactionStatus = searchParams.get('transaction_status')
  const statusCode = searchParams.get('status_code')

  useEffect(() => {
    if (orderId) {
      checkTransactionStatus()
    } else {
      setError('Order ID not found')
      setLoading(false)
    }
  }, [orderId])

  const checkTransactionStatus = async () => {
    try {
      setLoading(true)
      // In a real implementation, you would fetch transaction details from your API
      // For now, we'll simulate a successful transaction
      const mockTransactionData = {
        invoiceNumber: orderId,
        status: 'settlement',
        paymentMethod: 'bank_transfer',
        amount: 15000,
        productName: 'Mobile Legends Diamond 86',
        gameName: 'Mobile Legends',
        playerData: {
          playerId: '12345678',
          server: '1234',
          email: 'user@example.com'
        },
        createdAt: new Date().toISOString(),
        settlementTime: new Date().toISOString()
      }
      
      setTransactionData(mockTransactionData)
    } catch (err) {
      setError('Failed to load transaction details')
    } finally {
      setLoading(false)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleDownloadInvoice = () => {
    // Implement download invoice functionality
    alert('Download invoice functionality would be implemented here')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Pembayaran Berhasil - popbayar',
        text: `Pembayaran berhasil untuk ${transactionData?.productName}`,
        url: window.location.href
      })
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href)
      alert('Link berhasil disalin!')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
              <p className="text-gray-600">Memuat detail transaksi...</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="text-red-500 mb-4">
                <CheckCircle className="h-16 w-16 mx-auto" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Error</h2>
              <p className="text-gray-600 mb-4">{error}</p>
              <Button onClick={() => window.location.href = '/'}>
                Kembali ke Beranda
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
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Pembayaran Berhasil!</h1>
          <p className="text-gray-600">Terima kasih telah melakukan pembayaran di popbayar</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Transaction Details */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Detail Transaksi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Order Information */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">No. Invoice</span>
                    <span className="font-medium">{transactionData?.invoiceNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status</span>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      Berhasil
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Metode Pembayaran</span>
                    <span className="font-medium">Bank Transfer</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tanggal Pembayaran</span>
                    <span className="font-medium">
                      {transactionData?.settlementTime && formatDate(transactionData.settlementTime)}
                    </span>
                  </div>
                </div>

                <Separator />

                {/* Product Information */}
                <div className="space-y-2">
                  <h3 className="font-semibold">Produk</h3>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Game</span>
                    <span className="font-medium">{transactionData?.gameName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Item</span>
                    <span className="font-medium">{transactionData?.productName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Player ID</span>
                    <span className="font-medium">{transactionData?.playerData?.playerId}</span>
                  </div>
                  {transactionData?.playerData?.server && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Server</span>
                      <span className="font-medium">{transactionData.playerData.server}</span>
                    </div>
                  )}
                </div>

                <Separator />

                {/* Total Amount */}
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total Pembayaran</span>
                  <span className="text-xl font-bold text-orange-600">
                    {transactionData?.amount && formatPrice(transactionData.amount)}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <Button 
                onClick={handleDownloadInvoice}
                variant="outline"
                className="flex items-center justify-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download Invoice
              </Button>
              <Button 
                onClick={handleShare}
                variant="outline"
                className="flex items-center justify-center gap-2"
              >
                <Share2 className="h-4 w-4" />
                Bagikan
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Informasi Penting</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-orange-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Proses Pengiriman</p>
                    <p className="text-xs text-gray-600">Item akan dikirim dalam 5-10 menit</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Garansi</p>
                    <p className="text-xs text-gray-600">100% uang kembali jika item tidak terkirim</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Butuh Bantuan?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-gray-600">
                  Jika Anda mengalami masalah atau memiliki pertanyaan, jangan ragu untuk menghubungi kami.
                </p>
                <div className="space-y-2">
                  <div className="text-sm">
                    <span className="font-medium">Email:</span> support@popbayar.com
                  </div>
                  <div className="text-sm">
                    <span className="font-medium">WhatsApp:</span> +62 812-3456-7890
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Back to Home Button */}
        <div className="text-center mt-8">
          <Button 
            onClick={() => window.location.href = '/'}
            size="lg"
            className="bg-orange-500 hover:bg-orange-600"
          >
            <Home className="h-4 w-4 mr-2" />
            Kembali ke Beranda
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  )
}