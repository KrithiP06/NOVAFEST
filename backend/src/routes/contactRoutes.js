
import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'

import {
  submitContact,
  getContacts,
  updateContactStatus,
} from '../controllers/contactController.js'

import { authenticate } from '../middleware/auth.js'
import { authorize } from '../middleware/authorize.js'

const router = Router()

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many enquiries. Please try again later.',
  },
})

router.post('/', contactLimiter, submitContact)

router.get(
  '/',
  authenticate,
  authorize('admin'),
  getContacts
)

router.patch(
  '/:enquiryId/status',
  authenticate,
  authorize('admin'),
  updateContactStatus
)

export default router
