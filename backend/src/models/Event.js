
import mongoose from 'mongoose'

const teamSizeSchema = new mongoose.Schema(
  {
    min: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isInteger,
    },

    max: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isInteger,
    },
  },
  { _id: false }
)

const eventSchema = new mongoose.Schema(
  {
    eventId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      match: /^EVT\d{3,}$/,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 100,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    category: {
      type: String,
      required: true,
      enum: [
        'Technical',
        'Cultural',
        'Gaming',
        'Creative',
        'Sports',
      ],
    },

    tagline: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 3000,
    },

    participationType: {
      type: String,
      required: true,
      enum: ['Individual', 'Team'],
    },

    teamSize: {
      type: teamSizeSchema,
      required: true,
    },

    startAt: {
      type: Date,
      required: true,
    },

    duration: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    venue: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    fee: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isSafeInteger,
    },

    prizePool: {
      type: Number,
      required: true,
      min: 0,
      validate: Number.isSafeInteger,
    },

    capacity: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isSafeInteger,
    },

    registered: {
      type: Number,
      default: 0,
      min: 0,
      validate: Number.isSafeInteger,
    },

    difficulty: {
      type: String,
      required: true,
      enum: [
        'Beginner',
        'Intermediate',
        'Advanced',
        'All Levels',
      ],
    },

    accent: {
      type: String,
      required: true,
      match: /^#[0-9a-fA-F]{6}$/,
    },

    icon: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    rules: {
      type: [
        {
          type: String,
          trim: true,
          required: true,
          maxlength: 500,
        },
      ],
      required: true,
      validate: {
        validator(value) {
          return value.length >= 1 && value.length <= 30
        },
        message: 'An event must have between 1 and 30 rules.',
      },
    },

    status: {
      type: String,
      enum: [
        'draft',
        'open',
        'closed',
        'cancelled',
        'completed',
      ],
      default: 'draft',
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
eventSchema.pre('validate', function () {
  if (this.teamSize) {
    const { min, max } = this.teamSize

    if (min > max) {
      this.invalidate(
        'teamSize.max',
        'Maximum team size cannot be below minimum team size.'
      )
    }

    if (
      this.participationType === 'Individual' &&
      (min !== 1 || max !== 1)
    ) {
      this.invalidate(
        'teamSize',
        'Individual events must have a team size of 1.'
      )
    }

    if (
      this.participationType === 'Team' &&
      min < 2
    ) {
      this.invalidate(
        'teamSize.min',
        'Team events require at least two participants.'
      )
    }
  }

  if (this.registered > this.capacity) {
    this.invalidate(
      'registered',
      'Registration count cannot exceed event capacity.'
    )
  }
})

// Computed availability
eventSchema.virtual('availableSlots').get(function () {
  return Math.max(0, this.capacity - this.registered)
})

eventSchema.virtual('isFull').get(function () {
  return this.registered >= this.capacity
})

eventSchema.virtual('isRegistrationOpen').get(function () {
  return this.status === 'open' && !this.isFull
})

// Indexes for event discovery
eventSchema.index({ category: 1, status: 1 })
eventSchema.index({ featured: 1, status: 1 })
eventSchema.index({ startAt: 1 })

const Event = mongoose.model('Event', eventSchema)

export default Event
