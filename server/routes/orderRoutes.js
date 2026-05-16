import express from 'express'
import {
  createOrder,
  verifyPayment,
  demoPayOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
} from '../controllers/orderController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/', protect, createOrder)
router.post('/verify', protect, verifyPayment)
router.post('/:id/demo-pay', protect, demoPayOrder)
router.get('/my', protect, getMyOrders)
router.get('/:id', protect, getOrderById)

router.get('/', protect, authorize('admin'), getAllOrders)
router.put('/:id/status', protect, authorize('admin'), updateOrderStatus)

export default router
