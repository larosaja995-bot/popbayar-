'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  CreditCard, 
  Smartphone, 
  QrCode, 
  Building, 
  Store, 
  Wallet,
  ArrowRight
} from 'lucide-react'

interface PaymentMethod {
  id: string
  name: string
  icon: React.ReactNode
  description: string
  popular?: boolean
  fee?: number
}

interface PaymentMethodsProps {
  onSelectMethod: (method: string) => void
  selectedMethod?: string
}

export default function PaymentMethods({ onSelectMethod, selectedMethod }: PaymentMethodsProps) {
  const [methods] = useState<PaymentMethod[]>([
    {
      id: 'credit_card',
      name: 'Kartu Kredit/Debit',
      icon: <CreditCard className="h-6 w-6" />,
      description: 'Visa, Mastercard, JCB',
      popular: true,
      fee: 0
    },
    {
      id: 'gopay',
      name: 'GoPay',
      icon: <Smartphone className="h-6 w-6" />,
      description: 'Bayar instan dengan GoPay',
      popular: true,
      fee: 0
    },
    {
      id: 'shopeepay',
      name: 'ShopeePay',
      icon: <Smartphone className="h-6 w-6" />,
      description: 'Bayar instan dengan ShopeePay',
      popular: true,
      fee: 0
    },
    {
      id: 'qris',
      name: 'QRIS',
      icon: <QrCode className="h-6 w-6" />,
      description: 'Scan QR dengan e-wallet apapun',
      fee: 0
    },
    {
      id: 'bca_va',
      name: 'BCA Virtual Account',
      icon: <Building className="h-6 w-6" />,
      description: 'Transfer ke BCA Virtual Account',
      fee: 0
    },
    {
      id: 'bni_va',
      name: 'BNI Virtual Account',
      icon: <Building className="h-6 w-6" />,
      description: 'Transfer ke BNI Virtual Account',
      fee: 0
    },
    {
      id: 'bri_va',
      name: 'BRI Virtual Account',
      icon: <Building className="h-6 w-6" />,
      description: 'Transfer ke BRI Virtual Account',
      fee: 0
    },
    {
      id: 'permata_va',
      name: 'Permata Virtual Account',
      icon: <Building className="h-6 w-6" />,
      description: 'Transfer ke Permata Virtual Account',
      fee: 0
    },
    {
      id: 'cimb_va',
      name: 'CIMB Niaga Virtual Account',
      icon: <Building className="h-6 w-6" />,
      description: 'Transfer ke CIMB Virtual Account',
      fee: 0
    },
    {
      id: 'indomaret',
      name: 'Indomaret',
      icon: <Store className="h-6 w-6" />,
      description: 'Bayar di gerai Indomaret',
      fee: 2500
    },
    {
      id: 'alfamart',
      name: 'Alfamart',
      icon: <Store className="h-6 w-6" />,
      description: 'Bayar di gerai Alfamart',
      fee: 2500
    }
  ])

  const formatFee = (fee: number) => {
    if (fee === 0) return 'Gratis'
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(fee)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Pilih Metode Pembayaran
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {methods.map((method) => (
            <div
              key={method.id}
              onClick={() => onSelectMethod(method.id)}
              className={`
                relative p-4 border rounded-lg cursor-pointer transition-all duration-200
                ${selectedMethod === method.id 
                  ? 'border-orange-500 bg-orange-50' 
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }
              `}
            >
              {method.popular && (
                <Badge className="absolute -top-2 -right-2 bg-orange-500 hover:bg-orange-600 text-xs">
                  Populer
                </Badge>
              )}
              
              <div className="flex items-center space-x-3">
                <div className={`
                  p-2 rounded-lg
                  ${selectedMethod === method.id 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'bg-gray-100 text-gray-600'
                  }
                `}>
                  {method.icon}
                </div>
                
                <div className="flex-1">
                  <h3 className="font-medium text-sm">{method.name}</h3>
                  <p className="text-xs text-gray-500">{method.description}</p>
                  {method.fee !== undefined && (
                    <p className="text-xs text-green-600 font-medium">
                      Biaya admin: {formatFee(method.fee)}
                    </p>
                  )}
                </div>
                
                {selectedMethod === method.id && (
                  <ArrowRight className="h-4 w-4 text-orange-500" />
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-medium text-sm text-blue-900 mb-2">💡 Tips Pembayaran</h4>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• Pembayaran dengan e-wallet (GoPay, ShopeePay) akan diproses instan</li>
            <li>• Transfer Virtual Account biasanya diproses dalam 5-10 menit</li>
            <li>• Pembayaran di minimarket (Indomaret, Alfamart) butuh konfirmasi manual</li>
            <li>• Simpan bukti pembayaran untuk keperluan verifikasi</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}