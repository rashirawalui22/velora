import User from '../models/User.js'
import Product from '../models/Product.js'
import { AppError } from '../middleware/errorMiddleware.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const getWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate({
    path: 'wishlist',
    model: 'Product',
  })

  res.status(200).json({
    success: true,
    wishlist: user.wishlist || [],
  })
})

export const addToWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body

  if (!productId) {
    throw new AppError('Product ID is required', 400)
  }

  const product = await Product.findById(productId)
  if (!product) {
    throw new AppError('Product not found', 404)
  }

  const user = await User.findById(req.user._id)

  if (user.wishlist.some((id) => id.toString() === productId)) {
    throw new AppError('Product already in wishlist', 400)
  }

  user.wishlist.push(productId)
  await user.save()

  const populated = await User.findById(req.user._id).populate('wishlist')

  res.status(200).json({
    success: true,
    wishlist: populated.wishlist,
  })
})

export const removeFromWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.params

  const user = await User.findById(req.user._id)
  user.wishlist = user.wishlist.filter((id) => id.toString() !== productId)
  await user.save()

  const populated = await User.findById(req.user._id).populate('wishlist')

  res.status(200).json({
    success: true,
    wishlist: populated.wishlist,
  })
})

export const syncWishlist = asyncHandler(async (req, res) => {
  const { productIds } = req.body

  if (!Array.isArray(productIds)) {
    throw new AppError('productIds must be an array', 400)
  }

  const validIds = []
  for (const id of productIds) {
    const exists = await Product.findById(id)
    if (exists) validIds.push(id)
  }

  const user = await User.findById(req.user._id)
  const merged = new Set([
    ...user.wishlist.map((id) => id.toString()),
    ...validIds.map((id) => id.toString()),
  ])
  user.wishlist = [...merged]
  await user.save()

  const populated = await User.findById(req.user._id).populate('wishlist')

  res.status(200).json({
    success: true,
    wishlist: populated.wishlist,
  })
})
