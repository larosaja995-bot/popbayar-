'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Clock, Home, RefreshCw, AlertTriangle, Shield } from 'lucide-react'
import Header from '@/components/header'
import Footer from '@/components/footer'

export default function PaymentPendingPage() {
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
      // For now, we'll simulate a pending transaction
      const mockTransactionData = {
        invoiceNumber: orderId,
        status: 'pending',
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
        expiryTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours from now
        paymentInstructions: {
          bank: 'BCA',
          vaNumber: '1234567890',
          amount: 15000
        }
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

  const handleCheckStatus = () => {
    // Refresh the page to check payment status
    window.location.reload()
  }

  const handleCopyVaNumber = () => {
    if (transactionData?.paymentInstructions?.vaNumber) {
      navigator.clipboard.writeText(transactionData.paymentInstructions.vaNumber)
      alert('Nomor VA berhasil disalin!')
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Pending Message */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
            <Clock className="h-8 w-8 text-orange-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Menunggu Pembayaran</h1>
          <p className="text-gray-600">Silakan selesaikan pembayaran Anda</p>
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
                    <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                      Menunggu Pembayaran
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Metode Pembayaran</span>
                    <span className="font-medium">Bank Transfer</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tanggal Transaksi</span>
                    <span className="font-medium">
                      {transactionData?.createdAt && formatDate(transactionData.createdAt)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Batas Waktu</span>
                    <span className="font-medium text-orange-600">
                      {transactionData?.expiryTime && formatDate(transactionData.expiryTime)}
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

            {/* Payment Instructions */}
            {transactionData?.paymentInstructions && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Instruksi Pembayaran</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Bank</span>
                      <span className="font-medium">{transactionData.paymentInstructions.bank}</span>
                    </div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-sm text-gray-600">Nomor Virtual Account</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-lg">
                          {transactionData.paymentInstructions.vaNumber}
                        </span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={handleCopyVaNumber}
                        >
                          Salin
                        </Button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Jumlah</span>
                      <span className="font-bold text-lg text-orange-600">
                        {formatPrice(transactionData.paymentInstructions.amount)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium">Cara Pembayaran:</h4>
                    <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
                      <li>Buka aplikasi mobile banking atau internet banking Anda</li>
                      <li>Pilih menu Transfer ke Virtual Account</li>
                      <li>Masukkan nomor Virtual Account {transactionData.paymentInstructions.vaNumber}</li>
                      <li>Masukkan jumlah pembayaran {formatPrice(transactionData.paymentInstructions.amount)}</li>
                      <li>Konfirmasi pembayaran dan selesaikan transaksi</li>
                    </ol>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <Button 
                onClick={handleCheckStatus}
                variant="outline"
                className="flex items-center justify-center gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                Cek Status Pembayaran
              </Button>
              <Button 
                onClick={() => window.location.href = '/'}
                variant="outline"
                className="flex items-center justify-center gap-2"
              >
                <Home className="h-4 w-4" />
                Kembali ke Beranda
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
                    <p className="font-medium text-sm">Batas Waktu</p>
                    <p className="text-xs text-gray-600">Selesaikan pembayaran sebelum batas waktu</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Pembayaran Aman</p>
                    <p className="text-xs text-gray-600">Transaksi Anda terenkripsi dan terjamin</p>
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
                  Jika Anda mengalami kesulitan atau memiliki pertanyaan, jangan ragu untuk menghubungi kami.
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
      </main>

      <Footer />
    </div>
  )
}