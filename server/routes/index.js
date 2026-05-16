import express from 'express'
import authRoutes from './authRoutes.js'
import productRoutes from './productRoutes.js'
import wishlistRoutes from './wishlistRoutes.js'
import orderRoutes from './orderRoutes.js'
import aiRoutes from './aiRoutes.js'
import adminRoutes from './adminRoutes.js'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Velora API is running',
    timestamp: new Date().toISOString(),
  })
})

router.use('/auth', authRoutes)
router.use('/products', productRoutes)
router.use('/wishlist', wishlistRoutes)
router.use('/orders', orderRoutes)
router.use('/ai', aiRoutes)
router.use('/admin', adminRoutes)

router.get('/admin/ping', protect, authorize('admin'), (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Admin access granted',
    user: {
      _id: req.user._id,
      name: req.user.name,
      role: req.user.role,
    },
  })
})

export default router
