
import QRCode from 'qrcode'

import Pass from '../models/Pass.js'
import Registration from '../models/Registration.js'
import Event from '../models/Event.js'

export async function generatePass(req, res, next) {
  try {
    const registration = await Registration.findOne({
      registrationId: req.params.registrationId,
      user: req.user._id,
      status: 'confirmed',
      paymentStatus: {
        $in: ['paid', 'not_required'],
      },
    }).populate('event')

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Eligible registration not found.',
      })
    }

    const event = registration.event

    if (
      !event ||
      ['draft', 'cancelled', 'completed'].includes(event.status)
    ) {
      return res.status(409).json({
        success: false,
        message: 'Event pass is unavailable.',
      })
    }

    const issuedAt = new Date()

    const expiresAt = new Date(
      event.startAt.getTime() + 24 * 60 * 60 * 1000
    )

    if (expiresAt <= issuedAt) {
      return res.status(409).json({
        success: false,
        message: 'The event pass has expired.',
      })
    }

    const token = Pass.generateToken()
    const tokenHash = Pass.hashToken(token)

    const qrCode = await QRCode.toDataURL(token, {
      width: 320,
      margin: 2,
      errorCorrectionLevel: 'M',
    })

    const existing = await Pass.findOne({
      registration: registration._id,
    })

    if (existing && existing.status !== 'active') {
      return res.status(409).json({
        success: false,
        message: 'This pass has already been used or revoked.',
      })
    }

    let pass

    if (existing) {
      pass = await Pass.findOneAndUpdate(
        {
          _id: existing._id,
          status: 'active',
        },
        {
          $set: {
            tokenHash,
            issuedAt,
            expiresAt,
          },
        },
        {
          new: true,
          runValidators: true,
        }
      )
    } else {
      pass = await Pass.create({
        registration: registration._id,
        user: req.user._id,
        event: event._id,
        tokenHash,
        issuedAt,
        expiresAt,
        status: 'active',
      })
    }

    if (!pass) {
      return res.status(409).json({
        success: false,
        message: 'Pass is no longer available.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'QR pass generated successfully.',
      pass: {
        passId: pass.passId,
        registrationId: registration.registrationId,
        eventTitle: event.title,
        participant: registration.participant.fullName,
        participationType: registration.participationType,
        teamSize: registration.teamSize,
        issuedAt: pass.issuedAt,
        expiresAt: pass.expiresAt,
        status: pass.status,
        qrCode,
      },
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Pass already exists. Please retry.',
      })
    }

    next(error)
  }
}

export async function checkIn(req, res, next) {
  try {
    const { token } = req.body || {}

    if (
      typeof token !== 'string' ||
      !/^[a-f0-9]{64}$/.test(token)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid QR token.',
      })
    }

    const tokenHash = Pass.hashToken(token)

    const existing = await Pass.findOne({ tokenHash })

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Invalid or outdated pass.',
      })
    }

    const event = await Event.findById(existing.event)

    const registration = await Registration.findOne({
      _id: existing.registration,
      status: 'confirmed',
      paymentStatus: {
        $in: ['paid', 'not_required'],
      },
    })

    if (
      !registration ||
      !event ||
      ['draft', 'cancelled', 'completed'].includes(event.status)
    ) {
      return res.status(409).json({
        success: false,
        message: 'Registration is no longer eligible.',
      })
    }

    const now = new Date()

    const pass = await Pass.findOneAndUpdate(
      {
        tokenHash,
        status: 'active',
        issuedAt: { $lte: now },
        expiresAt: { $gt: now },
      },
      {
        $set: {
          status: 'used',
          checkedInAt: now,
          checkedInBy: req.user._id,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    )

    if (!pass) {
      return res.status(409).json({
        success: false,
        message: 'Pass is expired, revoked or already used.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Check-in successful.',
      passId: pass.passId,
      eventTitle: event.title,
      participant: registration.participant.fullName,
      teamSize: registration.teamSize,
      checkedInAt: pass.checkedInAt,
    })
  } catch (error) {
    next(error)
  }
}
