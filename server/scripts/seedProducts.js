import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Product from '../models/Product.js'
import { connectDB } from '../config/db.js'

dotenv.config()

const products = [
  {
    name: 'Artisan Cordless Drill',
    description:
      'Precision-engineered 20V brushless drill for the discerning maker. Whisper-quiet operation, ergonomic grip, and a battery that endures long sessions.',
    price: 249.99,
    compareAtPrice: 299.99,
    category: 'power-tools',
    brand: 'Atelier Tools',
    images: [
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=900&q=85',
      'https://images.unsplash.com/photo-1586864387773-628c373c22d6?w=900&q=85',
    ],
    stock: 42,
    featured: true,
    rating: 4.9,
    numReviews: 128,
    tags: ['drill', 'cordless', 'professional'],
  },
  {
    name: 'Linen White Interior Paint',
    description:
      'A warm, breathable matte finish inspired by Scandinavian light. Low-VOC formulation with exceptional coverage and a surface that ages gracefully.',
    price: 64.99,
    category: 'paint',
    brand: 'Hue & Form',
    images: [
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=900&q=85',
    ],
    stock: 120,
    featured: true,
    rating: 4.7,
    numReviews: 89,
    tags: ['paint', 'interior', 'matte'],
  },
  {
    name: 'Ambient Panel Light',
    description:
      'Slim LED panel with tunable warmth from candlelight to noon. Dims without flicker; installs flush for a gallery-like ceiling.',
    price: 89.99,
    category: 'lighting',
    brand: 'Lumen Atelier',
    images: [
      'https://images.unsplash.com/photo-1565814329452-4f2579bec647?w=900&q=85',
    ],
    stock: 67,
    featured: true,
    rating: 4.8,
    numReviews: 54,
    tags: ['led', 'smart', 'panel'],
  },
  {
    name: 'Teak Terrace Lounge Set',
    description:
      'Sustainably sourced teak with hand-oiled finish. Designed for outdoor rooms where architecture meets landscape.',
    price: 1299,
    compareAtPrice: 1499,
    category: 'outdoor',
    brand: 'Open Air',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&q=85',
    ],
    stock: 8,
    featured: true,
    rating: 4.9,
    numReviews: 31,
    tags: ['teak', 'furniture', 'outdoor'],
  },
  {
    name: 'Brass Minimal Pendant',
    description:
      'Hand-polished brass shade on a braided cord. Casts a focused pool of light ideal over kitchen islands and reading nooks.',
    price: 185,
    category: 'lighting',
    brand: 'Lumen Atelier',
    images: [
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=900&q=85',
    ],
    stock: 24,
    featured: false,
    rating: 4.6,
    numReviews: 22,
    tags: ['pendant', 'brass'],
  },
  {
    name: 'Japanese Pull Saw',
    description:
      'Rip-cut excellence with a replaceable blade. Pull-stroke design offers control for joinery and trim work.',
    price: 78.5,
    category: 'power-tools',
    brand: 'Atelier Tools',
    images: [
      'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=900&q=85',
    ],
    stock: 55,
    featured: false,
    rating: 4.8,
    numReviews: 76,
    tags: ['saw', 'hand tool'],
  },
  {
    name: 'Clay Mineral Wall Finish',
    description:
      'Natural clay plaster for walls with depth and tactility. Breathable, repairable, and beautifully imperfect.',
    price: 92,
    category: 'materials',
    brand: 'Hue & Form',
    images: [
      'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=900&q=85',
    ],
    stock: 40,
    featured: false,
    rating: 4.5,
    numReviews: 18,
    tags: ['plaster', 'natural'],
  },
  {
    name: 'Solid Brass Door Hardware Set',
    description:
      'Entry set with living finish that develops patina over time. Includes latch, hinges, and strike plate.',
    price: 340,
    category: 'hardware',
    brand: 'Iron & Grain',
    images: [
      'https://images.unsplash.com/photo-1558002038-1055907df827?w=900&q=85',
    ],
    stock: 15,
    featured: false,
    rating: 4.7,
    numReviews: 12,
    tags: ['brass', 'door'],
  },
  {
    name: 'Thermostatic Shower System',
    description:
      'Rainfall head with thermostatic valve for precise temperature. Quiet cartridge, concealed fixings.',
    price: 890,
    category: 'plumbing',
    brand: 'Flow Studio',
    images: [
      'https://images.unsplash.com/photo-1584623457521-4a646b711e1b?w=900&q=85',
    ],
    stock: 11,
    featured: false,
    rating: 4.8,
    numReviews: 27,
    tags: ['shower', 'bathroom'],
  },
  {
    name: 'Smart Dimmer Switch Kit',
    description:
      'Retrofit dimmer with app control and scene presets. No neutral wire required for most installations.',
    price: 54.99,
    category: 'electrical',
    brand: 'Current Co',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85',
    ],
    stock: 88,
    featured: false,
    rating: 4.4,
    numReviews: 41,
    tags: ['smart home', 'dimmer'],
  },
  {
    name: 'Waxed Canvas Tool Roll',
    description:
      'Heritage waxed canvas with leather ties. Holds chisels, drivers, and marking tools for mobile workshops.',
    price: 68,
    category: 'hardware',
    brand: 'Field & Bench',
    images: [
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=900&q=85',
    ],
    stock: 36,
    featured: false,
    rating: 4.6,
    numReviews: 33,
    tags: ['storage', 'canvas'],
  },
  {
    name: 'Architect Task Lamp',
    description:
      'Adjustable arm with warm LED and memory dimming. Weighted base, powder-coated steel.',
    price: 145,
    category: 'lighting',
    brand: 'Lumen Atelier',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=85',
    ],
    stock: 29,
    featured: false,
    rating: 4.7,
    numReviews: 19,
    tags: ['lamp', 'desk'],
  },
]

async function seed() {
  await connectDB()
  await Product.deleteMany({})
  for (const data of products) {
    await Product.create(data)
  }
  console.log(`Seeded ${products.length} products`)
  await mongoose.connection.close()
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
