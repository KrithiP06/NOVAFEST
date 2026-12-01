
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

import {
  signupSchema,
  loginSchema,
} from '../validators/authValidator.js'

function generateToken(user) {
  return jwt.sign(
    {},
    process.env.JWT_SECRET,
    {
      subject: user._id.toString(),
      expiresIn: process.env.JWT_EXPIRES_IN || '2h',
      algorithm: 'HS256',
      issuer: 'novafest-api',
      audience: 'novafest-client',
    }
  )
}

function publicProfile(user) {
  return {
    id: user._id.toString(),
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    college: user.college,
    department: user.department,
    studyYear: user.studyYear,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt,
  }
}

function validationError(res, error) {
  return res.status(400).json({
    success: false,
    message: 'Please check the submitted details.',
    errors: error.issues.map(issue => ({
      field: issue.path.join('.'),
      message: issue.message,
    })),
  })
}

export async function signup(req, res, next) {
  const result = signupSchema.safeParse(req.body)

  if (!result.success) {
    return validationError(res, result.error)
  }

  try {
    const existingUser = await User.exists({
      email: result.data.email,
    })

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      })
    }

    const user = await User.create({
      ...result.data,
      role: 'student',
    })

    const token = generateToken(user)

    return res.status(201).json({
      success: true,
      message: 'Student account created successfully.',
      token,
      user: publicProfile(user),
    })

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      })
    }

    next(error)
  }
}

export async function login(req, res, next) {
  const result = loginSchema.safeParse(req.body)

  if (!result.success) {
    return validationError(res, result.error)
  }

  try {
    const { email, password } = result.data

    const user = await User.findOne({ email })
      .select('+password')

    if (
      !user ||
      !user.isActive ||
      !(await user.comparePassword(password))
    ) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    await User.updateOne(
      { _id: user._id },
      { $set: { lastLogin: new Date() } }
    )

    const token = generateToken(user)

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      token,
      user: publicProfile(user),
    })

  } catch (error) {
    next(error)
  }
}

export function getProfile(req, res) {
  return res.status(200).json({
    success: true,
    user: publicProfile(req.user),
  })
}
