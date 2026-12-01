
import { Router } from 'express'

import {
  getEvents,
  getEvent,
  createEvent,
  updateEventStatus,
} from '../controllers/eventController.js'

import { authenticate } from '../middleware/auth.js'
import { authorize } from '../middleware/authorize.js'

const router = Router()

router.get('/', getEvents)

router.get('/:eventId', getEvent)

router.post(
  '/',
  authenticate,
  authorize('admin'),
  createEvent
)

router.patch(
  '/:eventId/status',
  authenticate,
  authorize('admin'),
  updateEventStatus
)

export default router
