
import User from '../models/User.js'

import {
  connectDatabase,
  disconnectDatabase,
} from '../config/database.js'

async function createAdmin() {
  try {
    const email = process.env.ADMIN_EMAIL
      ?.trim()
      .toLowerCase()

    const password = process.env.ADMIN_PASSWORD

    if (
      !email ||
      !password ||
      password.length < 12 ||
      Buffer.byteLength(password, 'utf8') > 72
    ) {
      throw new Error(
        'Configure ADMIN_EMAIL and a password of at least 12 characters.'
      )
    }

    await connectDatabase()

    const existing = await User.findOne({ email })

    if (existing) {
      if (existing.role !== 'admin') {
        throw new Error(
          'Email already belongs to a non-admin account.'
        )
      }

      console.log('[SKIPPED] Admin account already exists.')
      return
    }

    await User.create({
      fullName: 'NOVAFEST Administrator',
      email,
      password,
      role: 'admin',
      isActive: true,
    })

    console.log('[SUCCESS] Admin account created.')

  } catch (error) {
    console.error('[FAILED]', error.name)

    if (error.name === 'ValidationError') {
      console.error(
        'Invalid fields:',
        Object.keys(error.errors).join(', ')
      )
    } else if (!error.name.includes('Mongo')) {
      console.error(error.message)
    }

    process.exitCode = 1

  } finally {
    await disconnectDatabase()
  }
}

await createAdmin()
