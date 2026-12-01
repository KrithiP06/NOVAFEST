
import mongoose from 'mongoose'

let connectionPromise = null

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI
  const dbName = process.env.MONGODB_DB_NAME || 'novafest'

  if (!uri) {
    throw new Error('MONGODB_URI is not configured.')
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(uri, {
        dbName,
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
        maxPoolSize: 10,
        minPoolSize: 0,
      })
      .then((connection) => {
        console.log('[MongoDB] Connected successfully.')
        console.log(
          `[MongoDB] Database: ${connection.connection.name}`
        )

        return connection
      })
      .finally(() => {
        connectionPromise = null
      })
  }

  return connectionPromise
}

export async function disconnectDatabase() {
  await mongoose.disconnect()
  connectionPromise = null

  console.log('[MongoDB] Disconnected successfully.')
}

export function getDatabaseStatus() {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  }

  return states[mongoose.connection.readyState] || 'unknown'
}

mongoose.connection.on('error', () => {
  console.error('[MongoDB] Connection error.')
})

mongoose.connection.on('disconnected', () => {
  console.log('[MongoDB] Connection closed.')
})

mongoose.connection.on('reconnected', () => {
  console.log('[MongoDB] Connection restored.')
})
