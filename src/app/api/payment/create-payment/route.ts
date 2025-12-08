import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import Midtrans from 'midtrans-client'

// Initialize Midtrans Snap
const snap = new Midtrans.Snap({
  isProduction: process.env.MIDTRANS_PRODUCTION === 'true',
  serverKey: process.env.MIDTRANS_SERVER_KEY!,
  clientKey: process.env.MIDTRANS_CLIENT_KEY!,
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { transactionId } = body

    if (!transactionId) {
      return NextResponse.json(
        { success: false, error: 'Transaction ID is required' },
        { status: 400 }
      )
    }

    // Get transaction details
    const transaction = await db.transaction.findUnique({
      where: { id: transactionId },
      include: {
        product: {
          include: {
            game: true
          }
        }
      }
    })

    if (!transaction) {
      return NextResponse.json(
        { success: false, error: 'Transaction not found' },
        { status: 404 }
      )
    }

    // Create Midtrans transaction parameters
    const parameter = {
      transaction_details: {
        order_id: transaction.invoiceNumber,
        gross_amount: transaction.totalPrice,
      },
      item_details: [
        {
          id: transaction.product.id,
          price: transaction.product.price,
          quantity: transaction.quantity,
          name: transaction.product.name,
          category: transaction.product.game.category,
          merchant_name: 'popbayar',
        }
      ],
      customer_details: {
        first_name: 'Customer',
        email: 'customer@popbayar.com',
        phone: '+628123456789',
      },
      callbacks: {
        finish: `${process.env.NEXTAUTH_URL}/payment/success`,
        error: `${process.env.NEXTAUTH_URL}/payment/failed`,
        pending: `${process.env.NEXTAUTH_URL}/payment/pending`,
      },
      expiry: {
        unit: 'hours',
        duration: 24,
      },
      enabled_payments: [
        'credit_card',
        'gopay',
        'shopeepay',
        'qris',
        'bca_va',
        'bni_va',
        'bri_va',
        'cimb_va',
        'permata_va',
        'other_va',
        'indomaret',
        'alfamart',
      ],
    }

    // Create Midtrans transaction
    const midtransTransaction = await snap.createTransaction(parameter)

    // Update transaction with payment details
    await db.transaction.update({
      where: { id: transactionId },
      data: {
        paymentToken: midtransTransaction.token,
        paymentUrl: midtransTransaction.redirect_url,
        paymentId: midtransTransaction.transaction_id,
      },
    })

    return NextResponse.json({
      success: true,
      data: {
        token: midtransTransaction.token,
        redirect_url: midtransTransaction.redirect_url,
        transaction_id: midtransTransaction.transaction_id,
      }
    })
  } catch (error) {
    console.error('Error creating payment:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create payment' },
      { status: 500 }
    )
  }
}