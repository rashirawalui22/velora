import express from 'express'
import {
  getAnalytics,
  getUsers,
  updateUserRole,
} from '../controllers/adminController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'

const router = express.Router()

router.use(protect, authorize('admin'))

router.get('/analytics', getAnalytics)
router.get('/users', getUsers)
router.put('/users/:id/role', updateUserRole)

export default router
