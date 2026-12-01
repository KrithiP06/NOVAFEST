
import mongoose from 'mongoose'
import {
  randomUUID,
  randomBytes,
  createHash,
} from 'node:crypto'

const passSchema = new mongoose.Schema(
  {
    passId: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      default: () => `PASS-${randomUUID().toUpperCase()}`,
    },

    registration: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Registration',
      required: true,
      unique: true,
      immutable: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      immutable: true,
    },

    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
      immutable: true,
    },

    tokenHash: {
      type: String,
      required: true,
      unique: true,
      select: false,
      match: /^[a-f0-9]{64}$/,
    },

    status: {
      type: String,
      enum: ['active', 'used', 'revoked'],
      default: 'active',
    },

    issuedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    checkedInAt: {
      type: Date,
      default: null,
    },

    checkedInBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },

    revokedAt: {
      type: Date,
      default: null,
    },

    revokedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },

    revocationReason: {
      type: String,
      trim: true,
      maxlength: 500,
      default: null,
    },
  },

  {
    timestamps: true,

    toJSON: {
      virtuals: true,
      transform(_doc, ret) {
        delete ret.tokenHash
        delete ret.__v
        return ret
      },
    },

    toObject: {
      virtuals: true,
      transform(_doc, ret) {
        delete ret.tokenHash
        delete ret.__v
        return ret
      },
    },
  }
)

// Cross-field validation
passSchema.pre('validate', function () {
  if (
    this.issuedAt &&
    this.expiresAt &&
    this.expiresAt <= this.issuedAt
  ) {
    this.invalidate(
      'expiresAt',
      'Expiration must be after the issue date.'
    )
  }

  if (this.status === 'used') {
    if (!this.checkedInAt) {
      this.invalidate(
        'checkedInAt',
        'Check-in timestamp is required.'
      )
    }

    if (!this.checkedInBy) {
      this.invalidate(
        'checkedInBy',
        'Verifying administrator is required.'
      )
    }
  }

  if (this.checkedInAt) {
    if (
      this.checkedInAt < this.issuedAt ||
      this.checkedInAt >= this.expiresAt
    ) {
      this.invalidate(
        'checkedInAt',
        'Check-in must occur within the pass validity period.'
      )
    }
  }

  if (this.status === 'revoked') {
    if (!this.revokedAt) {
      this.invalidate(
        'revokedAt',
        'Revocation timestamp is required.'
      )
    }

    if (!this.revokedBy) {
      this.invalidate(
        'revokedBy',
        'Revoking administrator is required.'
      )
    }

    if (!this.revocationReason) {
      this.invalidate(
        'revocationReason',
        'Revocation reason is required.'
      )
    }
  }

  if (
    this.revokedAt &&
    this.revokedAt < this.issuedAt
  ) {
    this.invalidate(
      'revokedAt',
      'Revocation cannot precede pass issuance.'
    )
  }
})

// Generate a cryptographically secure QR token
passSchema.statics.generateToken = function () {
  return randomBytes(32).toString('hex')
}

// Hash the token before database storage
passSchema.statics.hashToken = function (token) {
  if (
    typeof token !== 'string' ||
    !/^[a-f0-9]{64}$/.test(token)
  ) {
    throw new TypeError('Invalid QR pass token.')
  }

  return createHash('sha256')
    .update(token)
    .digest('hex')
}

// Computed pass properties
passSchema.virtual('isExpired').get(function () {
  return Boolean(
    this.expiresAt &&
    this.expiresAt.getTime() <= Date.now()
  )
})

passSchema.virtual('isValid').get(function () {
  const now = Date.now()

  return (
    this.status === 'active' &&
    Boolean(this.issuedAt) &&
    Boolean(this.expiresAt) &&
    this.issuedAt.getTime() <= now &&
    this.expiresAt.getTime() > now &&
    !this.checkedInAt &&
    !this.revokedAt
  )
})

passSchema.virtual('effectiveStatus').get(function () {
  if (this.status === 'revoked') return 'revoked'
  if (this.status === 'used') return 'used'
  if (this.isExpired) return 'expired'

  return this.status
})

// Indexes for pass management
passSchema.index({ user: 1, createdAt: -1 })
passSchema.index({ event: 1, status: 1 })
passSchema.index({ expiresAt: 1 })

const Pass = mongoose.model('Pass', passSchema)

export default Pass
