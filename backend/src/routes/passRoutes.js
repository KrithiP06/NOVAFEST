
import { Router } from 'express'

import {
  generatePass,
  checkIn,
} from '../controllers/passController.js'

import { authenticate } from '../middleware/auth.js'
import { authorize } from '../middleware/authorize.js'

const router = Router()

router.use(authenticate)

router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store')
  next()
})

router.post(
  '/generate/:registrationId',
  authorize('student'),
  generatePass
)

router.post(
  '/check-in',
  authorize('admin'),
  checkIn
)

export default router
