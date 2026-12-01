
import app from './app.js'
import {
  connectDatabase,
  disconnectDatabase,
  getDatabaseStatus,
} from './config/database.js'

const PORT = Number(process.env.PORT || 5000)
const HOST = process.env.HOST || '127.0.0.1'

let server
let isShuttingDown = false

async function startServer() {
  try {
    await connectDatabase()

    server = app.listen(PORT, HOST, () => {
      console.log('\n========================================')
      console.log('       NOVAFEST 2026 - BACKEND')
      console.log('========================================')
      console.log('Status      : ONLINE')
      console.log(`Environment : ${process.env.NODE_ENV || 'development'}`)
      console.log(`Server      : http://${HOST}:${PORT}`)
      console.log(`Health API  : http://${HOST}:${PORT}/api/health`)
      console.log(`Database    : ${getDatabaseStatus().toUpperCase()}`)
      console.log('========================================\n')
    })

    server.on('error', async (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use.`)
      } else {
        console.error('HTTP server error:', error.code || error.name)
      }

      await shutdown('SERVER_ERROR', 1)
    })
  } catch (error) {
    console.error('[Startup] Backend startup failed:', error.name)
    await shutdown('STARTUP_ERROR', 1)
  }
}

async function shutdown(signal, exitCode = 0) {
  if (isShuttingDown) return

  isShuttingDown = true

  console.log(`\n${signal} received. Shutting down backend...`)

  const timeout = setTimeout(() => {
    console.error('Shutdown timed out.')
    process.exit(1)
  }, 10000)

  timeout.unref()

  try {
    if (server?.listening) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error)
          else resolve()
        })
      })

      console.log('[Express] Server stopped successfully.')
    }

    await disconnectDatabase()

    console.log('[NOVAFEST] Shutdown completed.')
    clearTimeout(timeout)
    process.exit(exitCode)
  } catch (error) {
    console.error('Shutdown failed:', error.name)
    clearTimeout(timeout)
    process.exit(1)
  }
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))

startServer()
