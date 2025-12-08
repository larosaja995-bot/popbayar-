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

    // Check payment status with Midtrans
    const statusResponse = await snap.transaction.status(transaction.invoiceNumber)

    // Update transaction status based on Midtrans response
    const newStatus = statusResponse.transaction_status
    let paymentMethod = statusResponse.payment_type

    // Update transaction
    await db.transaction.update({
      where: { id: transactionId },
      data: {
        status: newStatus,
        paymentMethod: paymentMethod,
      },
    })

    // Create or update payment record
    if (statusResponse.transaction_status !== 'pending') {
      await db.payment.upsert({
        where: { transactionId },
        update: {
          paymentType: statusResponse.payment_type,
          paymentChannel: statusResponse.acquirer || statusResponse.payment_type,
          amount: statusResponse.gross_amount,
          status: statusResponse.transaction_status,
          fraudStatus: statusResponse.fraud_status,
          approvalCode: statusResponse.approval_code,
          bank: statusResponse.bank,
          vaNumber: statusResponse.va_numbers?.[0]?.va_number,
          billKey: statusResponse.bill_key,
          billerCode: statusResponse.biller_code,
          merchantId: statusResponse.merchant_id,
          signatureKey: statusResponse.signature_key,
          settlementTime: statusResponse.settlement_time ? new Date(statusResponse.settlement_time) : null,
          expiryTime: statusResponse.expiry_time ? new Date(statusResponse.expiry_time) : null,
          rawResponse: JSON.stringify(statusResponse),
        },
        create: {
          transactionId,
          paymentType: statusResponse.payment_type,
          paymentChannel: statusResponse.acquirer || statusResponse.payment_type,
          amount: statusResponse.gross_amount,
          status: statusResponse.transaction_status,
          fraudStatus: statusResponse.fraud_status,
          approvalCode: statusResponse.approval_code,
          bank: statusResponse.bank,
          vaNumber: statusResponse.va_numbers?.[0]?.va_number,
          billKey: statusResponse.bill_key,
          billerCode: statusResponse.biller_code,
          merchantId: statusResponse.merchant_id,
          signatureKey: statusResponse.signature_key,
          settlementTime: statusResponse.settlement_time ? new Date(statusResponse.settlement_time) : null,
          expiryTime: statusResponse.expiry_time ? new Date(statusResponse.expiry_time) : null,
          rawResponse: JSON.stringify(statusResponse),
        },
      })
    }

    return NextResponse.json({
      success: true,
      data: {
        status: statusResponse.transaction_status,
        paymentType: statusResponse.payment_type,
        grossAmount: statusResponse.gross_amount,
        fraudStatus: statusResponse.fraud_status,
        settlementTime: statusResponse.settlement_time,
        expiryTime: statusResponse.expiry_time,
      }
    })
  } catch (error) {
    console.error('Error checking payment status:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to check payment status' },
      { status: 500 }
    )
  }
}