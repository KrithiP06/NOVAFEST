
import { Router } from 'express'
import rateLimit from 'express-rate-limit'

import {
  signup,
  login,
  getProfile,
} from '../controllers/authController.js'

import { authenticate } from '../middleware/auth.js'

const router = Router()

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many attempts. Please try again later.',
  },
})

router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store')
  next()
})

router.post('/signup', authLimiter, signup)

router.post('/login', authLimiter, login)

router.get('/me', authenticate, getProfile)

export default router
