import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { v4 as uuidv4 } from 'uuid'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId, quantity = 1, playerData } = body

    if (!productId) {
      return NextResponse.json(
        { success: false, error: 'Product ID is required' },
        { status: 400 }
      )
    }

    // Get product details
    const product = await db.product.findUnique({
      where: { id: productId },
      include: {
        game: true
      }
    })

    if (!product) {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      )
    }

    // Calculate total price
    const totalPrice = product.price * quantity

    // Generate invoice number
    const invoiceNumber = `INV-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // Create transaction
    const transaction = await db.transaction.create({
      data: {
        invoiceNumber,
        productId,
        quantity,
        totalPrice,
        status: 'pending',
        playerData: playerData ? JSON.stringify(playerData) : null,
        expiryTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours expiry
      },
      include: {
        product: {
          include: {
            game: true
          }
        }
      }
    })

    return NextResponse.json({
      success: true,
      data: {
        transaction: {
          id: transaction.id,
          invoiceNumber: transaction.invoiceNumber,
          product: {
            id: transaction.product.id,
            name: transaction.product.name,
            price: transaction.product.price,
            originalPrice: transaction.product.originalPrice,
            discount: transaction.product.discount,
            game: {
              name: transaction.product.game.name,
              icon: transaction.product.game.icon,
              category: transaction.product.game.category,
            }
          },
          quantity: transaction.quantity,
          totalPrice: transaction.totalPrice,
          status: transaction.status,
          playerData: transaction.playerData ? JSON.parse(transaction.playerData) : null,
          createdAt: transaction.createdAt,
          expiryTime: transaction.expiryTime,
        }
      }
    })
  } catch (error) {
    console.error('Error creating transaction:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create transaction' },
      { status: 500 }
    )
  }
}