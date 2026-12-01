
import mongoose from 'mongoose'
import { randomUUID } from 'node:crypto'

import Event from '../models/Event.js'
import Registration from '../models/Registration.js'
import Team from '../models/Team.js'

import {
  registrationSchema,
} from '../validators/registrationValidator.js'

function requestError(status, message) {
  const error = new Error(message)
  error.status = status
  return error
}

export async function createRegistration(req, res, next) {
  const result = registrationSchema.safeParse(req.body)

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: 'Invalid registration details.',
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    })
  }

  const data = result.data
  let session

  try {
    session = await mongoose.startSession()

    let registration
    let team = null

    await session.withTransaction(async () => {
      const event = await Event.findOne({
        eventId: data.eventId,
      }).session(session)

      if (!event) {
        throw requestError(404, 'Event not found.')
      }

      if (
        event.status !== 'open' ||
        event.registered >= event.capacity
      ) {
        throw requestError(409, 'Registration is unavailable.')
      }

      const existing = await Registration.exists({
        user: req.user._id,
        event: event._id,
        status: { $in: ['pending', 'confirmed'] },
      }).session(session)

      if (existing) {
        throw requestError(
          409,
          'You have already registered for this event.'
        )
      }

      const isTeam = event.participationType === 'Team'

      if (isTeam) {
        if (
          data.teamName.length < 2 ||
          data.teamSize < event.teamSize.min ||
          data.teamSize > event.teamSize.max ||
          data.members.length !== data.teamSize - 1
        ) {
          throw requestError(400, 'Invalid team configuration.')
        }

        const participants = [
          data.participant,
          ...data.members,
        ]

        const emails = participants.map((person) => person.email)
        const phones = participants.map((person) => person.phone)

        if (
          new Set(emails).size !== participants.length ||
          new Set(phones).size !== participants.length
        ) {
          throw requestError(
            400,
            'Team members must have unique emails and phone numbers.'
          )
        }
      } else if (
        data.teamSize !== 1 ||
        data.members.length !== 0
      ) {
        throw requestError(
          400,
          'This event requires individual participation.'
        )
      }

      const reservedEvent = await Event.findOneAndUpdate(
        {
          _id: event._id,
          status: 'open',
          $expr: { $lt: ['$registered', '$capacity'] },
        },
        {
          $inc: { registered: 1 },
        },
        {
          new: true,
          session,
        }
      )

      if (!reservedEvent) {
        throw requestError(409, 'No registration slots available.')
      }

      const fee = event.fee

      ;[registration] = await Registration.create(
        [{
          user: req.user._id,
          event: event._id,
          participationType: event.participationType,
          participant: data.participant,
          teamSize: data.teamSize,
          fee,
          currency: 'INR',
          paymentStatus: fee === 0 ? 'not_required' : 'paid',
          paymentReference: fee === 0
            ? null
            : `DEMO-${randomUUID()}`,
          status: 'confirmed',
          acceptedRules: true,
          acceptedRulesAt: new Date(),
          confirmedAt: new Date(),
        }],
        { session }
      )

      if (isTeam) {
        ;[team] = await Team.create(
          [{
            registration: registration._id,
            event: event._id,
            leader: req.user._id,
            leaderDetails: data.participant,
            teamName: data.teamName,
            teamSize: data.teamSize,
            members: data.members,
          }],
          { session }
        )
      }
    })

    return res.status(201).json({
      success: true,
      message: 'Registration confirmed successfully.',
      paymentMode: 'demo',
      registration,
      team,
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Duplicate registration detected.',
      })
    }

    if (error.status) {
      return res.status(error.status).json({
        success: false,
        message: error.message,
      })
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid registration details.',
      })
    }

    next(error)
  } finally {
    if (session) {
      await session.endSession()
    }
  }
}

export async function getMyRegistrations(req, res, next) {
  try {
    const registrations = await Registration.find({
      user: req.user._id,
    })
      .populate('event')
      .sort({ createdAt: -1 })

    const teams = await Team.find({
      registration: {
        $in: registrations.map((item) => item._id),
      },
    })

    const teamMap = new Map(
      teams.map((team) => [
        team.registration.toString(),
        team,
      ])
    )

    return res.status(200).json({
      success: true,
      count: registrations.length,
      registrations: registrations.map((item) => ({
        ...item.toJSON(),
        team: teamMap.get(item._id.toString()) || null,
      })),
    })
  } catch (error) {
    next(error)
  }
}
