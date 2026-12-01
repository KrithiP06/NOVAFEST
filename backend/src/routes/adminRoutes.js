
import { Router } from 'express'

import {
  getDashboard,
  getStudents,
  getAllEvents,
  getAllRegistrations,
  getAllPasses,
} from '../controllers/adminController.js'

import { authenticate } from '../middleware/auth.js'
import { authorize } from '../middleware/authorize.js'

const router = Router()

router.use(authenticate)
router.use(authorize('admin'))

router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store')
  next()
})

router.get('/dashboard', getDashboard)
router.get('/students', getStudents)
router.get('/events', getAllEvents)
router.get('/registrations', getAllRegistrations)
router.get('/passes', getAllPasses)

export default router
