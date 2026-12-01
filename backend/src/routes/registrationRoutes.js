
import { Router } from 'express'

import {
  createRegistration,
  getMyRegistrations,
} from '../controllers/registrationController.js'

import { authenticate } from '../middleware/auth.js'
import { authorize } from '../middleware/authorize.js'

const router = Router()

router.use(authenticate)
router.use(authorize('student'))

router.post('/', createRegistration)
router.get('/me', getMyRegistrations)

export default router
