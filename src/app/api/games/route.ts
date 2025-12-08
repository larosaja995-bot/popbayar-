import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where = category ? { category, isActive: true } : { isActive: true }

    const games = await db.game.findMany({
      where,
      include: {
        products: {
          where: { isActive: true },
          select: {
            id: true,
            name: true,
            price: true,
            originalPrice: true,
            discount: true,
          }
        },
        reviews: {
          select: {
            rating: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: limit,
      skip: offset,
    })

    // Calculate average rating for each game
    const gamesWithRating = games.map(game => {
      const avgRating = game.reviews.length > 0 
        ? game.reviews.reduce((sum, review) => sum + review.rating, 0) / game.reviews.length 
        : 0

      return {
        id: game.id,
        name: game.name,
        slug: game.slug,
        description: game.description,
        icon: game.icon,
        category: game.category,
        rating: Math.round(avgRating * 10) / 10,
        totalReviews: game.reviews.length,
        products: game.products,
        minPrice: game.products.length > 0 ? Math.min(...game.products.map(p => p.price)) : 0,
        maxPrice: game.products.length > 0 ? Math.max(...game.products.map(p => p.price)) : 0,
      }
    })

    return NextResponse.json({
      success: true,
      data: gamesWithRating,
      pagination: {
        limit,
        offset,
        hasMore: gamesWithRating.length === limit,
      }
    })
  } catch (error) {
    console.error('Error fetching games:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch games' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, slug, description, icon, category } = body

    if (!name || !slug || !icon || !category) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const game = await db.game.create({
      data: {
        name,
        slug,
        description,
        icon,
        category,
      },
    })

    return NextResponse.json({
      success: true,
      data: game,
    })
  } catch (error) {
    console.error('Error creating game:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create game' },
      { status: 500 }
    )
  }
}