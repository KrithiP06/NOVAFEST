
import mongoose from 'mongoose'
import { randomUUID } from 'node:crypto'

const contactSchema = new mongoose.Schema(
  {
    enquiryId: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      default: () => `ENQ-${randomUUID().toUpperCase()}`,
    },

    name: {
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

    enquiryType: {
      type: String,
      required: true,
      enum: [
        'general',
        'registration',
        'events',
        'team',
        'payment',
        'technical',
        'sponsorship',
        'other',
      ],
    },

    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 1000,
    },

    status: {
      type: String,
      enum: [
        'new',
        'in_progress',
        'resolved',
        'closed',
      ],
      default: 'new',
    },

    priority: {
      type: String,
      enum: ['low', 'normal', 'high', 'urgent'],
      default: 'normal',
    },

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },

    adminNotes: {
      type: String,
      trim: true,
      maxlength: 3000,
      default: '',
      select: false,
    },

    resolvedAt: {
      type: Date,
      default: null,
    },

    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
  },

  {
    timestamps: true,

    toJSON: {
      virtuals: true,
      transform(_doc, ret) {
        delete ret.adminNotes
        delete ret.__v
        return ret
      },
    },

    toObject: {
      virtuals: true,
      transform(_doc, ret) {
        delete ret.adminNotes
        delete ret.__v
        return ret
      },
    },
  }
)

// Cross-field validation
contactSchema.pre('validate', function () {
  if (this.status === 'in_progress' && !this.assignedTo) {
    this.invalidate(
      'assignedTo',
      'An administrator must be assigned.'
    )
  }

  if (this.status === 'resolved') {
    if (!this.resolvedAt) {
      this.invalidate(
        'resolvedAt',
        'Resolution timestamp is required.'
      )
    }

    if (!this.resolvedBy) {
      this.invalidate(
        'resolvedBy',
        'Resolving administrator is required.'
      )
    }
  }
})

// Computed enquiry properties
contactSchema.virtual('isOpen').get(function () {
  return ['new', 'in_progress'].includes(this.status)
})

contactSchema.virtual('isResolved').get(function () {
  return this.status === 'resolved'
})

// Indexes for admin enquiry management
contactSchema.index({ status: 1, createdAt: -1 })
contactSchema.index({ enquiryType: 1, status: 1 })
contactSchema.index({ assignedTo: 1, status: 1 })
contactSchema.index({ email: 1, createdAt: -1 })
contactSchema.index({ priority: 1, status: 1 })

const Contact = mongoose.model('Contact', contactSchema)

export default Contact
