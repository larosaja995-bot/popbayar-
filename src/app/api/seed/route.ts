import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

const gamesData = [
  {
    name: 'Mobile Legends',
    slug: 'mobile-legends',
    description: 'Game MOBA 5v5 yang populer di mobile',
    icon: '⚔️',
    category: 'Mobile Legends',
    products: [
      { name: 'Mobile Legends Diamond 86', price: 15000, originalPrice: 20000, discount: 25 },
      { name: 'Mobile Legends Diamond 172', price: 30000, originalPrice: 40000, discount: 25 },
      { name: 'Mobile Legends Diamond 257', price: 45000, originalPrice: 60000, discount: 25 },
      { name: 'Mobile Legends Diamond 344', price: 60000, originalPrice: 80000, discount: 25 },
      { name: 'Mobile Legends Diamond 429', price: 75000, originalPrice: 100000, discount: 25 },
    ]
  },
  {
    name: 'PUBG Mobile',
    slug: 'pubg-mobile',
    description: 'Battle royale game dengan grafis HD',
    icon: '🔫',
    category: 'PUBG Mobile',
    products: [
      { name: 'PUBG Mobile UC 60', price: 12000, originalPrice: 15000, discount: 20 },
      { name: 'PUBG Mobile UC 325', price: 50000, originalPrice: 65000, discount: 23 },
      { name: 'PUBG Mobile UC 660', price: 95000, originalPrice: 120000, discount: 21 },
      { name: 'PUBG Mobile UC 1320', price: 180000, originalPrice: 240000, discount: 25 },
    ]
  },
  {
    name: 'Free Fire',
    slug: 'free-fire',
    description: 'Battle royale game yang ringan dan seru',
    icon: '🔥',
    category: 'Free Fire',
    products: [
      { name: 'Free Fire Diamond 100', price: 10000, originalPrice: 14000, discount: 29 },
      { name: 'Free Fire Diamond 310', price: 28000, originalPrice: 40000, discount: 30 },
      { name: 'Free Fire Diamond 520', price: 45000, originalPrice: 65000, discount: 31 },
      { name: 'Free Fire Diamond 1060', price: 90000, originalPrice: 130000, discount: 31 },
    ]
  },
  {
    name: 'Genshin Impact',
    slug: 'genshin-impact',
    description: 'RPG open world dengan grafis anime yang memukau',
    icon: '🌟',
    category: 'Genshin Impact',
    products: [
      { name: 'Genshin Impact Crystal 60', price: 12000, originalPrice: 15000, discount: 20 },
      { name: 'Genshin Impact Crystal 300', price: 55000, originalPrice: 70000, discount: 21 },
      { name: 'Genshin Impact Crystal 980', price: 170000, originalPrice: 220000, discount: 23 },
      { name: 'Genshin Impact Crystal 1980', price: 330000, originalPrice: 440000, discount: 25 },
    ]
  },
  {
    name: 'Call of Duty Mobile',
    slug: 'call-of-duty-mobile',
    description: 'FPS action game dengan berbagai mode permainan',
    icon: '🎯',
    category: 'Call of Duty',
    products: [
      { name: 'COD Points 50', price: 10000, originalPrice: 12000, discount: 17 },
      { name: 'COD Points 100', price: 18000, originalPrice: 24000, discount: 25 },
      { name: 'COD Points 200', price: 35000, originalPrice: 48000, discount: 27 },
      { name: 'COD Points 500', price: 85000, originalPrice: 120000, discount: 29 },
    ]
  },
  {
    name: 'Valorant',
    slug: 'valorant',
    description: 'Tactical FPS game dengan karakter unik',
    icon: '💠',
    category: 'Valorant',
    products: [
      { name: 'Valorant Points 475', price: 65000, originalPrice: 80000, discount: 19 },
      { name: 'Valorant Points 1000', price: 130000, originalPrice: 160000, discount: 19 },
      { name: 'Valorant Points 2050', price: 260000, originalPrice: 320000, discount: 19 },
      { name: 'Valorant Points 3650', price: 450000, originalPrice: 560000, discount: 20 },
    ]
  },
  {
    name: 'Apex Legends',
    slug: 'apex-legends',
    description: 'Battle royale dengan hero shooter mechanics',
    icon: '🏆',
    category: 'Apex Legends',
    products: [
      { name: 'Apex Coins 1000', price: 150000, originalPrice: 180000, discount: 17 },
      { name: 'Apex Coins 2150', price: 300000, originalPrice: 380000, discount: 21 },
      { name: 'Apex Coins 4350', price: 600000, originalPrice: 750000, discount: 20 },
      { name: 'Apex Coins 6700', price: 900000, originalPrice: 1150000, discount: 22 },
    ]
  },
  {
    name: 'Roblox',
    slug: 'roblox',
    description: 'Platform game creation dengan jutaan game',
    icon: '🎮',
    category: 'Roblox',
    products: [
      { name: 'Roblox Robux 80', price: 8000, originalPrice: 10000, discount: 20 },
      { name: 'Roblox Robux 200', price: 18000, originalPrice: 24000, discount: 25 },
      { name: 'Roblox Robux 400', price: 35000, originalPrice: 48000, discount: 27 },
      { name: 'Roblox Robux 800', price: 65000, originalPrice: 90000, discount: 28 },
      { name: 'Roblox Robux 2000', price: 150000, originalPrice: 210000, discount: 29 },
    ]
  }
]

export async function POST() {
  try {
    console.log('Starting database seeding...')

    for (const gameData of gamesData) {
      // Check if game already exists
      const existingGame = await db.game.findUnique({
        where: { slug: gameData.slug }
      })

      if (!existingGame) {
        // Create game
        const game = await db.game.create({
          data: {
            name: gameData.name,
            slug: gameData.slug,
            description: gameData.description,
            icon: gameData.icon,
            category: gameData.category,
          },
        })

        console.log(`Created game: ${game.name}`)

        // Create products for this game
        for (const productData of gameData.products) {
          await db.product.create({
            data: {
              name: productData.name,
              price: productData.price,
              originalPrice: productData.originalPrice,
              discount: productData.discount,
              gameId: game.id,
            },
          })
        }

        console.log(`Created ${gameData.products.length} products for ${game.name}`)
      } else {
        console.log(`Game ${gameData.name} already exists, skipping...`)
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully',
      data: {
        gamesCount: gamesData.length,
        productsCount: gamesData.reduce((total, game) => total + game.products.length, 0)
      }
    })
  } catch (error) {
    console.error('Error seeding database:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to seed database' },
      { status: 500 }
    )
  }
}