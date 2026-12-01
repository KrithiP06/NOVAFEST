
import mongoose from 'mongoose'
import { randomUUID } from 'node:crypto'

const participantSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
      match: /^[6-9]\d{9}$/,
    },

    college: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 150,
    },

    department: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    studyYear: {
      type: String,
      required: true,
      enum: ['1', '2', '3', '4', '5', 'pg', 'other'],
    },
  },
  { _id: false }
)

const registrationSchema = new mongoose.Schema(
  {
    registrationId: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      default: () => `NOVA-${randomUUID().toUpperCase()}`,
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

    participationType: {
      type: String,
      required: true,
      enum: ['Individual', 'Team'],
    },

    participant: {
      type: participantSchema,
      required: true,
    },

    teamSize: {
      type: Number,
      required: true,
      default: 1,
      min: 1,
      validate: Number.isSafeInteger,
    },

    fee: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isSafeInteger,
    },

    currency: {
      type: String,
      enum: ['INR'],
      default: 'INR',
    },

    paymentStatus: {
      type: String,
      enum: [
        'not_required',
        'pending',
        'paid',
        'failed',
        'refunded',
      ],
      default() {
        return this.fee === 0
          ? 'not_required'
          : 'pending'
      },
    },

    paymentReference: {
      type: String,
      trim: true,
      maxlength: 200,
      default: null,
    },

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending',
    },

    acceptedRules: {
      type: Boolean,
      required: true,
      validate: {
        validator(value) {
          return value === true
        },
        message: 'Event rules must be accepted.',
      },
    },

    acceptedRulesAt: {
      type: Date,
      required: true,
      default: Date.now,
    },

    confirmedAt: {
      type: Date,
      default: null,
    },

    cancelledAt: {
      type: Date,
      default: null,
    },

    cancellationReason: {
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
        delete ret.__v
        return ret
      },
    },

    toObject: {
      virtuals: true,
    },
  }
)

// Cross-field validation
registrationSchema.pre('validate', function () {
  if (
    this.participationType === 'Individual' &&
    this.teamSize !== 1
  ) {
    this.invalidate(
      'teamSize',
      'Individual registrations require exactly one participant.'
    )
  }

  if (
    this.participationType === 'Team' &&
    this.teamSize < 2
  ) {
    this.invalidate(
      'teamSize',
      'Team registrations require at least two participants.'
    )
  }

  if (
    this.fee === 0 &&
    this.paymentStatus !== 'not_required'
  ) {
    this.invalidate(
      'paymentStatus',
      'Free registrations do not require payment.'
    )
  }

  if (
    this.fee > 0 &&
    this.paymentStatus === 'not_required'
  ) {
    this.invalidate(
      'paymentStatus',
      'This registration requires payment.'
    )
  }

  if (
    ['paid', 'refunded'].includes(this.paymentStatus) &&
    !this.paymentReference
  ) {
    this.invalidate(
      'paymentReference',
      'Payment reference is required.'
    )
  }

  if (this.status === 'confirmed') {
    if (
      !['paid', 'not_required'].includes(this.paymentStatus)
    ) {
      this.invalidate(
        'status',
        'Payment requirements must be satisfied before confirmation.'
      )
    }

    if (!this.confirmedAt) {
      this.invalidate(
        'confirmedAt',
        'Confirmation timestamp is required.'
      )
    }
  }

  if (this.status === 'cancelled' && !this.cancelledAt) {
    this.invalidate(
      'cancelledAt',
      'Cancellation timestamp is required.'
    )
  }
})

// Computed registration properties
registrationSchema.virtual('isTeam').get(function () {
  return this.participationType === 'Team'
})

registrationSchema.virtual('isPaymentComplete').get(function () {
  return ['paid', 'not_required'].includes(this.paymentStatus)
})

registrationSchema.virtual('isPassEligible').get(function () {
  return (
    this.status === 'confirmed' &&
    this.isPaymentComplete &&
    this.acceptedRules === true
  )
})

// Prevent duplicate active registrations
registrationSchema.index(
  { user: 1, event: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: { $in: ['pending', 'confirmed'] },
    },
  }
)

// Indexes for dashboards and event management
registrationSchema.index({ user: 1, createdAt: -1 })
registrationSchema.index({ event: 1, status: 1 })
registrationSchema.index({ status: 1, paymentStatus: 1 })

const Registration = mongoose.model(
  'Registration',
  registrationSchema
)

export default Registration
