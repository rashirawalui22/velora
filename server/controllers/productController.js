import Product from '../models/Product.js'
import { AppError } from '../middleware/errorMiddleware.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const getProducts = asyncHandler(async (req, res) => {
  const {
    search,
    category,
    minPrice,
    maxPrice,
    featured,
    ids,
    sort = 'newest',
    page = 1,
    limit = 12,
  } = req.query

  const query = {}

  if (ids) {
    const idList = ids.split(',').filter(Boolean)
    query._id = { $in: idList }
    const products = await Product.find(query).lean()
    return res.status(200).json({
      success: true,
      count: products.length,
      total: products.length,
      page: 1,
      pages: 1,
      products,
    })
  }

  if (category && category !== 'all') {
    query.category = category
  }

  if (featured === 'true') {
    query.featured = true
  }

  if (minPrice || maxPrice) {
    query.price = {}
    if (minPrice) query.price.$gte = Number(minPrice)
    if (maxPrice) query.price.$lte = Number(maxPrice)
  }

  if (search?.trim()) {
    query.$text = { $search: search.trim() }
  }

  const sortOptions = {
    newest: { createdAt: -1 },
    'price-asc': { price: 1 },
    'price-desc': { price: -1 },
    name: { name: 1 },
    rating: { rating: -1 },
  }

  const pageNum = Math.max(1, parseInt(page, 10))
  const limitNum = Math.min(48, Math.max(1, parseInt(limit, 10)))
  const skip = (pageNum - 1) * limitNum

  const [products, total] = await Promise.all([
    Product.find(query)
      .sort(sortOptions[sort] || sortOptions.newest)
      .skip(skip)
      .limit(limitNum)
      .lean(),
    Product.countDocuments(query),
  ])

  res.status(200).json({
    success: true,
    count: products.length,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum) || 1,
    products,
  })
})

export const getProduct = asyncHandler(async (req, res) => {
  const { id } = req.params

  const product = await Product.findById(id).populate(
    'reviews.user',
    'name avatar'
  )

  if (!product) {
    throw new AppError('Product not found', 404)
  }

  res.status(200).json({
    success: true,
    product,
  })
})

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Product.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ])

  res.status(200).json({
    success: true,
    categories: categories.map((c) => ({
      id: c._id,
      count: c.count,
    })),
  })
})

export const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body)

  res.status(201).json({
    success: true,
    product,
  })
})

export const updateProduct = asyncHandler(async (req, res) => {
  let product = await Product.findById(req.params.id)

  if (!product) {
    throw new AppError('Product not found', 404)
  }

  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })

  res.status(200).json({
    success: true,
    product,
  })
})

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)

  if (!product) {
    throw new AppError('Product not found', 404)
  }

  await product.deleteOne()

  res.status(200).json({
    success: true,
    message: 'Product removed',
  })
})
