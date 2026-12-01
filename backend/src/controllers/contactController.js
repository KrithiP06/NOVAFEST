
import Contact from '../models/Contact.js'

import {
  contactSchema,
  contactStatusSchema,
} from '../validators/contactValidator.js'

function validationError(res, error) {
  return res.status(400).json({
    success: false,
    message: 'Please check the submitted details.',
    errors: error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    })),
  })
}

export async function submitContact(req, res, next) {
  try {
    const result = contactSchema.safeParse(req.body)

    if (!result.success) {
      return validationError(res, result.error)
    }

    const contact = await Contact.create(result.data)

    return res.status(201).json({
      success: true,
      message: 'Your enquiry has been submitted successfully.',
      enquiryId: contact.enquiryId,
    })
  } catch (error) {
    next(error)
  }
}

export async function getContacts(req, res, next) {
  try {
    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(200)

    return res.status(200).json({
      success: true,
      count: contacts.length,
      contacts,
    })
  } catch (error) {
    next(error)
  }
}

export async function updateContactStatus(req, res, next) {
  try {
    const result = contactStatusSchema.safeParse(req.body)

    if (!result.success) {
      return validationError(res, result.error)
    }

    const contact = await Contact.findOne({
      enquiryId: req.params.enquiryId,
    })

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.',
      })
    }

    contact.status = result.data.status

    if (contact.status === 'in_progress') {
      contact.assignedTo = req.user._id
    }

    if (contact.status === 'resolved') {
      contact.assignedTo = req.user._id
      contact.resolvedAt = new Date()
      contact.resolvedBy = req.user._id
    } else {
      contact.resolvedAt = null
      contact.resolvedBy = null
    }

    if (contact.status === 'new') {
      contact.assignedTo = null
    }

    await contact.save()

    return res.status(200).json({
      success: true,
      message: 'Enquiry status updated successfully.',
      contact,
    })
  } catch (error) {
    next(error)
  }
}
