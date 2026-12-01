
import Event from '../models/Event.js'

import {
  eventSchema,
  eventStatusSchema,
} from '../validators/eventValidator.js'

const publicStatuses = [
  'open',
  'closed',
  'completed',
  'cancelled',
]

function validationError(res, error) {
  return res.status(400).json({
    success: false,
    message: 'Please check the event details.',
    errors: error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    })),
  })
}

// GET /api/events
export async function getEvents(req, res, next) {
  try {
    const events = await Event.find({
      status: { $in: publicStatuses },
    }).sort({ eventId: 1 })

    return res.status(200).json({
      success: true,
      count: events.length,
      events,
    })
  } catch (error) {
    next(error)
  }
}

// GET /api/events/:eventId
export async function getEvent(req, res, next) {
  try {
    const event = await Event.findOne({
      eventId: req.params.eventId.toUpperCase(),
      status: { $in: publicStatuses },
    })

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found.',
      })
    }

    return res.status(200).json({
      success: true,
      event,
    })
  } catch (error) {
    next(error)
  }
}

// POST /api/events
export async function createEvent(req, res, next) {
  try {
    const result = eventSchema.safeParse(req.body)

    if (!result.success) {
      return validationError(res, result.error)
    }

    const event = await Event.create({
      ...result.data,
      registered: 0,
      status: 'draft',
    })

    return res.status(201).json({
      success: true,
      message: 'Event created successfully.',
      event,
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Event ID or slug already exists.',
      })
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid event details.',
      })
    }

    next(error)
  }
}

// PATCH /api/events/:eventId/status
export async function updateEventStatus(req, res, next) {
  try {
    const result = eventStatusSchema.safeParse(req.body)

    if (!result.success) {
      return validationError(res, result.error)
    }

    const event = await Event.findOne({
      eventId: req.params.eventId.toUpperCase(),
    })

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found.',
      })
    }

    event.status = result.data.status

    await event.save()

    return res.status(200).json({
      success: true,
      message: 'Event status updated successfully.',
      event,
    })
  } catch (error) {
    next(error)
  }
}
