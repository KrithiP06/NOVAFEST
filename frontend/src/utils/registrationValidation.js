
import {
  registrationLimits,
  studyYears,
} from '../data/registration.js'

function normalize(value) {
  return String(value ?? '').trim()
}

function normalizeEmail(value) {
  return normalize(value).toLowerCase()
}

function normalizePhone(value) {
  return normalize(value)
    .replace(/[\s()-]/g, '')
    .replace(/^\+91/, '')
}

function validateText(value, label, limits) {
  const text = normalize(value)

  if (!text) {
    return `${label} is required.`
  }

  if (text.length < limits.min) {
    return `${label} must contain at least ${limits.min} characters.`
  }

  if (text.length > limits.max) {
    return `${label} cannot exceed ${limits.max} characters.`
  }

  return ''
}

export function validateParticipantField(field, value) {
  const text = normalize(value)

  switch (field) {
    case 'fullName':
      return validateText(
        text,
        'Full name',
        registrationLimits.fullName
      )

    case 'email':
      if (!text) {
        return 'Email address is required.'
      }

      if (
        text.length > registrationLimits.email.max ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)
      ) {
        return 'Enter a valid email address.'
      }

      return ''

    case 'phone':
      if (!text) {
        return 'Mobile number is required.'
      }

      if (!/^[6-9]\d{9}$/.test(normalizePhone(text))) {
        return 'Enter a valid Indian mobile number.'
      }

      return ''

    case 'college':
      return validateText(
        text,
        'College name',
        registrationLimits.college
      )

    case 'department':
      return validateText(
        text,
        'Department',
        registrationLimits.department
      )

    case 'studyYear':
      return studyYears.some(
        (year) => year.value === text
      )
        ? ''
        : 'Select your year of study.'

    default:
      return ''
  }
}

export function validateParticipant(participant) {
  const errors = {}

  const fields = [
    'fullName',
    'email',
    'phone',
    'college',
    'department',
    'studyYear',
  ]

  fields.forEach((field) => {
    const error = validateParticipantField(
      field,
      participant?.[field]
    )

    if (error) {
      errors[field] = error
    }
  })

  return errors
}

export function validateEventSelection(event) {
  if (!event) {
    return {
      eventId: 'Please select an event.',
    }
  }

  if (event.registered >= event.capacity) {
    return {
      eventId: 'This event is full.',
    }
  }

  if (!event.isRegistrationOpen) {
    return {
      eventId: 'Registration is unavailable for this event.',
    }
  }

  return {}
}

export function validateTeam(registration, event) {
  if (event?.participationType !== 'Team') {
    return {}
  }

  const errors = {}
  const teamSize = registration.teamSize
  const members = registration.members ?? []

  const teamNameError = validateText(
    registration.teamName,
    'Team name',
    registrationLimits.teamName
  )

  if (teamNameError) {
    errors.teamName = teamNameError
  }

  if (
    !Number.isInteger(teamSize) ||
    teamSize < event.teamSize.min ||
    teamSize > event.teamSize.max
  ) {
    errors.teamSize =
      `Team size must be between ${event.teamSize.min} and ${event.teamSize.max}.`
  }

  if (members.length !== teamSize - 1) {
    errors.members = 'Complete all required team member details.'
  }

  const usedEmails = new Set()
  const usedPhones = new Set()

  const leaderEmail = normalizeEmail(
    registration.participant?.email
  )

  const leaderPhone = normalizePhone(
    registration.participant?.phone
  )

  if (leaderEmail) usedEmails.add(leaderEmail)
  if (leaderPhone) usedPhones.add(leaderPhone)

  members.forEach((member, index) => {
    const memberErrors = validateParticipant(member)

    const email = normalizeEmail(member.email)
    const phone = normalizePhone(member.phone)

    if (email && !memberErrors.email) {
      if (usedEmails.has(email)) {
        memberErrors.email =
          'Each participant must have a unique email.'
      }

      usedEmails.add(email)
    }

    if (phone && !memberErrors.phone) {
      if (usedPhones.has(phone)) {
        memberErrors.phone =
          'Each participant must have a unique mobile number.'
      }

      usedPhones.add(phone)
    }

    Object.entries(memberErrors).forEach(
      ([field, message]) => {
        errors[`members.${index}.${field}`] = message
      }
    )
  })

  return errors
}

export function validateReview(registration) {
  return registration.acceptedRules === true
    ? {}
    : {
        acceptedRules:
          'Please acknowledge the event rules before continuing.',
      }
}

export function validateRegistration(registration, event) {
  return {
    ...validateEventSelection(event),
    ...validateParticipant(registration.participant),
    ...validateTeam(registration, event),
    ...validateReview(registration),
  }
}

export function hasValidationErrors(errors) {
  return Object.keys(errors).length > 0
}
