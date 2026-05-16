import express from 'express'
import { chat, getSuggestions } from '../controllers/aiController.js'
import { aiLimiter } from '../middleware/rateLimiter.js'

const router = express.Router()

router.get('/suggestions', getSuggestions)
router.post('/chat', aiLimiter, chat)

export default router
