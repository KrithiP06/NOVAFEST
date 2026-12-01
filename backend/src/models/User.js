
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const SALT_ROUNDS = 12

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required.'],
      trim: true,
      minlength: [2, 'Full name is too short.'],
      maxlength: [80, 'Full name is too long.'],
    },

    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Enter a valid email address.',
      ],
    },

    password: {
      type: String,
      required: [true, 'Password is required.'],
      minlength: [8, 'Password must contain at least 8 characters.'],
      select: false,
      validate: {
        validator(value) {
          return Buffer.byteLength(value, 'utf8') <= 72
        },
        message: 'Password must not exceed 72 UTF-8 bytes.',
      },
    },

    phone: {
      type: String,
      trim: true,
      required() {
        return this.role === 'student'
      },
      match: [
        /^[6-9]\d{9}$/,
        'Enter a valid 10-digit Indian mobile number.',
      ],
    },

    college: {
      type: String,
      trim: true,
      required() {
        return this.role === 'student'
      },
      minlength: 2,
      maxlength: 150,
    },

    department: {
      type: String,
      trim: true,
      required() {
        return this.role === 'student'
      },
      minlength: 2,
      maxlength: 100,
    },

    studyYear: {
      type: String,
      required() {
        return this.role === 'student'
      },
      enum: ['1', '2', '3', '4', '5', 'pg', 'other'],
    },

    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student',
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    lastLogin: {
      type: Date,
      default: null,
    },

    passwordChangedAt: {
      type: Date,
      default: null,
    },
  },

  {
    timestamps: true,

    toJSON: {
      transform(_doc, ret) {
        delete ret.password
        delete ret.passwordChangedAt
        delete ret.__v
        return ret
      },
    },

    toObject: {
      transform(_doc, ret) {
        delete ret.password
        delete ret.passwordChangedAt
        delete ret.__v
        return ret
      },
    },
  }
)

// Index for account filtering
userSchema.index({ role: 1, isActive: 1 })

// Hash passwords before saving
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return

  this.password = await bcrypt.hash(
    this.password,
    SALT_ROUNDS
  )

  if (!this.isNew) {
    this.passwordChangedAt = new Date()
  }
})

// Compare a supplied password with the stored hash
userSchema.methods.comparePassword = async function (
  candidatePassword
) {
  if (
    typeof candidatePassword !== 'string' ||
    Buffer.byteLength(candidatePassword, 'utf8') > 72 ||
    !this.password
  ) {
    return false
  }

  return bcrypt.compare(candidatePassword, this.password)
}

const User = mongoose.model('User', userSchema)

export default User
