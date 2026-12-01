
import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import User from '../models/User.js'

export async function authenticate(req, res, next) {
  const authorization = req.headers.authorization

  if (!authorization?.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required.',
    })
  }

  const token = authorization.slice(7).trim()

  let decoded

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
      issuer: 'novafest-api',
      audience: 'novafest-client',
    })
  } catch {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token. Please log in again.',
    })
  }

  if (
    typeof decoded !== 'object' ||
    !mongoose.isObjectIdOrHexString(decoded.sub)
  ) {
    return res.status(401).json({
      success: false,
      message: 'Invalid authentication token.',
    })
  }

  try {
    const user = await User.findById(decoded.sub)
      .select('+passwordChangedAt')

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account unavailable.',
      })
    }

    if (
      user.passwordChangedAt &&
      (
        !Number.isInteger(decoded.iat) ||
        decoded.iat * 1000 < user.passwordChangedAt.getTime()
      )
    ) {
      return res.status(401).json({
        success: false,
        message: 'Password changed. Please log in again.',
      })
    }

    req.user = user

    next()
  } catch (error) {
    next(error)
  }
}
