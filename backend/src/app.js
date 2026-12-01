
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import cookieParser from 'cookie-parser'

import {
  connectDatabase,
  getDatabaseStatus,
} from './config/database.js'

import authRoutes from './routes/authRoutes.js'
import eventRoutes from './routes/eventRoutes.js'
import registrationRoutes from './routes/registrationRoutes.js'
import passRoutes from './routes/passRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import adminRoutes from './routes/adminRoutes.js'

const app = express()

// Disable Express identification header
app.disable('x-powered-by')

// Vercel reverse proxy
if (process.env.VERCEL === '1') {
  app.set('trust proxy', 1)
}

// Security headers
app.use(helmet())

// Allowed frontend origins
const allowedOrigins = (
  process.env.CLIENT_URL || 'http://localhost:5173'
)
  .split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean)

// Frontend communication
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true)
      }

      return callback(null, false)
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
)

// API rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
})

app.use('/api', apiLimiter)

// Request parsing
app.use(express.json({ limit: '100kb' }))
app.use(
  express.urlencoded({
    extended: false,
    limit: '100kb',
  })
)
app.use(cookieParser())

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to NOVAFEST 2026 API',
    version: '1.0.0',
  })
})

// Ensure database connectivity before API requests
app.use('/api', async (req, res, next) => {
  try {
    await connectDatabase()
    next()
  } catch {
    console.error('[MongoDB] Unable to connect.')

    res.status(503).json({
      success: false,
      message: 'Database temporarily unavailable. Please try again.',
      status: 'degraded',
      database: {
        status: getDatabaseStatus(),
      },
    })
  }
})

// Health-check endpoint
app.get('/api/health', (req, res) => {
  const databaseStatus = getDatabaseStatus()
  const isHealthy = databaseStatus === 'connected'

  res.status(isHealthy ? 200 : 503).json({
    success: isHealthy,
    message: isHealthy
      ? 'NOVAFEST API is operational'
      : 'NOVAFEST database is unavailable',
    status: isHealthy ? 'online' : 'degraded',
    environment: process.env.NODE_ENV || 'development',
    database: {
      status: databaseStatus,
    },
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
  })
})

// API routes
app.use('/api/auth', authRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/registrations', registrationRoutes)
app.use('/api/passes', passRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/admin', adminRoutes)

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Requested endpoint not found.',
  })
})

// Global error handler
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err)
  }

  const requestedStatus = err.statusCode || err.status

  const statusCode =
    Number.isInteger(requestedStatus) &&
    requestedStatus >= 400 &&
    requestedStatus <= 599
      ? requestedStatus
      : 500

  if (statusCode >= 500) {
    console.error('[API ERROR]', err.name)
  }

  res.status(statusCode).json({
    success: false,
    message:
      statusCode >= 500
        ? 'Internal server error.'
        : err.type === 'entity.parse.failed'
          ? 'Invalid JSON request body.'
          : err.type === 'entity.too.large'
            ? 'Request body is too large.'
            : 'Unable to process the request.',
  })
})

export default app
