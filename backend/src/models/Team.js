
import mongoose from 'mongoose'
import { randomUUID } from 'node:crypto'

const memberSchema = new mongoose.Schema(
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

const teamSchema = new mongoose.Schema(
  {
    teamId: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      default: () => `TEAM-${randomUUID().toUpperCase()}`,
    },

    registration: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Registration',
      required: true,
      unique: true,
      immutable: true,
    },

    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
      immutable: true,
    },

    leader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      immutable: true,
    },

    leaderDetails: {
      type: memberSchema,
      required: true,
    },

    teamName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 60,
    },

    teamSize: {
      type: Number,
      required: true,
      min: 2,
      validate: Number.isSafeInteger,
    },

    members: {
      type: [memberSchema],
      required: true,
      default: [],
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

// Team size and duplicate participant validation
teamSchema.pre('validate', function () {
  if (this.members.length !== this.teamSize - 1) {
    this.invalidate(
      'members',
      'Member count must equal team size minus the leader.'
    )
  }

  const emails = new Set()
  const phones = new Set()

  const participants = [
    this.leaderDetails,
    ...this.members,
  ].filter(Boolean)

  for (const participant of participants) {
    const email = participant.email?.trim().toLowerCase()
    const phone = participant.phone?.trim()

    if (email) {
      if (emails.has(email)) {
        this.invalidate(
          'members',
          'Team participants must have unique email addresses.'
        )
      }

      emails.add(email)
    }

    if (phone) {
      if (phones.has(phone)) {
        this.invalidate(
          'members',
          'Team participants must have unique phone numbers.'
        )
      }

      phones.add(phone)
    }
  }
})

// Computed team properties
teamSchema.virtual('memberCount').get(function () {
  return this.members.length
})

teamSchema.virtual('totalParticipants').get(function () {
  return this.members.length + (this.leaderDetails ? 1 : 0)
})

teamSchema.virtual('isComplete').get(function () {
  return (
    Boolean(this.leaderDetails) &&
    this.teamSize >= 2 &&
    this.totalParticipants === this.teamSize
  )
})

// Indexes for team discovery and management
teamSchema.index({ event: 1, teamName: 1 })
teamSchema.index({ leader: 1, createdAt: -1 })
teamSchema.index({ event: 1, 'members.email': 1 })
teamSchema.index({ event: 1, 'members.phone': 1 })

const Team = mongoose.model('Team', teamSchema)

export default Team
