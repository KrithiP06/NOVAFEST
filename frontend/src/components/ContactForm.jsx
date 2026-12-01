
import { useRef, useState } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  Radio,
  Send,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  LoaderCircle,
  Asterisk,
} from 'lucide-react'

import {
  enquiryTypes,
  initialContactForm,
  contactFormLimits,
  contactSubmission,
} from '../data/contact'

// Validate an individual form field
function validateField(name, value) {
  const trimmedValue = value.trim()

  switch (name) {
    case 'name':
      if (!trimmedValue) {
        return 'Please enter your full name.'
      }

      if (trimmedValue.length < contactFormLimits.name.min) {
        return 'Name must contain at least 2 characters.'
      }

      if (trimmedValue.length > contactFormLimits.name.max) {
        return 'Name cannot exceed 80 characters.'
      }

      return ''

    case 'email':
      if (!trimmedValue) {
        return 'Please enter your email address.'
      }

      if (trimmedValue.length > contactFormLimits.email.max) {
        return 'Email address is too long.'
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
        return 'Please enter a valid email address.'
      }

      return ''

    case 'enquiryType':
      if (!enquiryTypes.some((type) => type.value === value)) {
        return 'Please select an enquiry type.'
      }

      return ''

    case 'message':
      if (!trimmedValue) {
        return 'Please enter your message.'
      }

      if (
        trimmedValue.length <
        contactFormLimits.message.min
      ) {
        return 'Message must contain at least 10 characters.'
      }

      if (
        value.length >
        contactFormLimits.message.max
      ) {
        return 'Message cannot exceed 1000 characters.'
      }

      return ''

    default:
      return ''
  }
}

// Validate all form fields
function validateForm(values) {
  const errors = {}

  Object.keys(initialContactForm).forEach((name) => {
    const error = validateField(name, values[name])

    if (error) {
      errors[name] = error
    }
  })

  return errors
}

// Reusable input styling
function getInputClasses(hasError) {
  return `w-full min-w-0 border bg-void px-4 py-3.5
    font-body text-base text-cream
    placeholder:text-cream/40
    outline-none
    transition-colors duration-200
    focus:border-lime
    focus:ring-1 focus:ring-lime
    disabled:cursor-not-allowed
    disabled:opacity-60
    motion-reduce:transition-none
    ${
      hasError
        ? 'border-solar'
        : 'border-cream/20'
    }`
}

// Reusable field label
function FieldLabel({ htmlFor, children }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-cream"
    >
      {children}

      <span
        className="ml-1 text-lime"
        aria-hidden="true"
      >
        *
      </span>
    </label>
  )
}

// Reusable field error
function FieldError({ id, message }) {
  if (!message) {
    return null
  }

  return (
    <p
      id={id}
      className="mt-2 flex items-start gap-2 text-sm text-solar"
    >
      <CircleAlert
        size={15}
        className="mt-0.5 shrink-0"
        aria-hidden="true"
      />

      <span>{message}</span>
    </p>
  )
}

function ContactForm() {
  const reduceMotion = useReducedMotion()

  const formRef = useRef(null)
  const submissionLock = useRef(false)

  const [values, setValues] = useState({
    ...initialContactForm,
  })

  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  // Update controlled input values
  function handleChange(event) {
    const { name, value } = event.target

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }))

    setStatus(null)

    // Revalidate fields that have already been visited
    if (touched[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: validateField(name, value),
      }))
    }
  }

  // Validate a field when the user leaves it
  function handleBlur(event) {
    const { name, value } = event.target

    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: validateField(name, value),
    }))
  }

  // Handle form submission
  async function handleSubmit(event) {
    event.preventDefault()

    if (submissionLock.current) {
      return
    }

    setStatus(null)

    const validationErrors = validateForm(values)

    setErrors(validationErrors)

    setTouched({
      name: true,
      email: true,
      enquiryType: true,
      message: true,
    })

    // Stop submission if any field is invalid
    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidField =
        Object.keys(validationErrors)[0]

      formRef.current?.elements
        .namedItem(firstInvalidField)
        ?.focus()

      return
    }

    // Development mode: validate without sending
    if (!contactSubmission.enabled) {
      setStatus({
        type: 'info',
        title: 'Validation successful',
        message:
          'Message submission is temporarily unavailable. Please try again later.',
      })

      return
    }

    // Prepare the request payload
    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      enquiryType: values.enquiryType,
      message: values.message.trim(),
    }

    submissionLock.current = true
    setIsSubmitting(true)

    try {
      const response = await fetch(
        contactSubmission.endpoint,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify(payload),
        }
      )

      const result = await response.json()

      if (!response.ok || result.success !== true) {
        throw new Error('Contact submission failed')
      }

      // Reset only after confirmed API success
      setValues({
        ...initialContactForm,
      })

      setErrors({})
      setTouched({})

      setStatus({
        type: 'success',
        title: 'Transmission received',
        message:
          'Your enquiry has been submitted successfully.',
      })
    } catch {
      setStatus({
        type: 'error',
        title: 'Transmission failed',
        message:
          'We could not confirm that your message was received. Please try again later.',
      })
    } finally {
      submissionLock.current = false
      setIsSubmitting(false)
    }
  }

  const messageLength = values.message.length

  const isNearMessageLimit =
    messageLength >= contactFormLimits.message.max * 0.9

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 24,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.55,
        ease: 'easeOut',
      }}
      className="relative w-full min-w-0 border border-cream/20 bg-cream/3 p-5 sm:p-7 lg:p-8"
    >
      {/* Decorative corner accents */}
      <div
        className="pointer-events-none absolute left-0 top-0 size-5 border-l-2 border-t-2 border-lime"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute bottom-0 right-0 size-5 border-b-2 border-r-2 border-lime"
        aria-hidden="true"
      />

      {/* Terminal heading */}
      <div className="mb-7 border-b border-cream/15 pb-6">
        <div className="mb-5 flex items-center gap-3">
          <Radio
            size={20}
            className="shrink-0 text-lime"
            aria-hidden="true"
          />

          <p className="font-mono text-xs uppercase tracking-widest text-lime">
            Transmission terminal
          </p>

          <div
            className="h-px flex-1 bg-cream/15"
            aria-hidden="true"
          />

          <Asterisk
            size={20}
            className="shrink-0 text-lime"
            aria-hidden="true"
          />
        </div>

        <h3
          id="contact-form-heading"
          className="font-display text-4xl uppercase leading-none text-cream sm:text-5xl"
        >
          Send a{' '}
          <span className="text-solar">
            signal.
          </span>
        </h3>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/65 sm:text-base">
          Have a question about NOVAFEST? Get in
          touch with our team.
        </p>
      </div>

      {/* Contact form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby="contact-form-heading"
        aria-busy={isSubmitting}
        className="flex flex-col gap-6"
      >
        {/* Full name */}
        <div>
          <FieldLabel htmlFor="contact-name">
            Full name
          </FieldLabel>

          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={contactFormLimits.name.max}
            required
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={
              errors.name
                ? 'contact-name-error'
                : undefined
            }
            className={getInputClasses(
              Boolean(errors.name)
            )}
          />

          <FieldError
            id="contact-name-error"
            message={errors.name}
          />
        </div>

        {/* Email address */}
        <div>
          <FieldLabel htmlFor="contact-email">
            Email address
          </FieldLabel>

          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={contactFormLimits.email.max}
            required
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email
                ? 'contact-email-error'
                : undefined
            }
            className={getInputClasses(
              Boolean(errors.email)
            )}
          />

          <FieldError
            id="contact-email-error"
            message={errors.email}
          />
        </div>

        {/* Enquiry type */}
        <div>
          <FieldLabel htmlFor="contact-enquiry">
            Enquiry type
          </FieldLabel>

          <div className="relative">
            <select
              id="contact-enquiry"
              name="enquiryType"
              value={values.enquiryType}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.enquiryType)}
              aria-describedby={
                errors.enquiryType
                  ? 'contact-enquiry-error'
                  : undefined
              }
              style={{
                colorScheme: 'dark',
              }}
              className={`${getInputClasses(
                Boolean(errors.enquiryType)
              )} cursor-pointer appearance-none pr-12`}
            >
              <option value="" disabled>
                Select enquiry type
              </option>

              {enquiryTypes.map((type) => (
                <option
                  key={type.value}
                  value={type.value}
                >
                  {type.label}
                </option>
              ))}
            </select>

            <ChevronDown
              size={19}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lime"
              aria-hidden="true"
            />
          </div>

          <FieldError
            id="contact-enquiry-error"
            message={errors.enquiryType}
          />
        </div>

        {/* Message */}
        <div>
          <FieldLabel htmlFor="contact-message">
            Message
          </FieldLabel>

          <textarea
            id="contact-message"
            name="message"
            rows={6}
            placeholder="Write your message here..."
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={contactFormLimits.message.max}
            required
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message
                ? 'contact-message-error contact-message-count'
                : 'contact-message-count'
            }
            className={`${getInputClasses(
              Boolean(errors.message)
            )} min-h-36 resize-y`}
          />

          <div className="mt-1 flex flex-wrap items-start justify-between gap-2">
            <FieldError
              id="contact-message-error"
              message={errors.message}
            />

            <p
              id="contact-message-count"
              className={`ml-auto font-mono text-xs ${
                isNearMessageLimit
                  ? 'text-solar'
                  : 'text-cream/50'
              }`}
            >
              {messageLength} /{' '}
              {contactFormLimits.message.max}
            </p>
          </div>
        </div>

        {/* Required field notice */}
        <p className="font-mono text-xs text-cream/50">
          <span className="text-lime">*</span>{' '}
          All fields are required.
        </p>

        {/* Submit button */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          whileHover={
            reduceMotion || isSubmitting
              ? undefined
              : {
                  y: -2,
                }
          }
          whileTap={
            reduceMotion || isSubmitting
              ? undefined
              : {
                  scale: 0.98,
                }
          }
          className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 border border-lime bg-lime px-5 py-4 text-left font-mono text-sm font-bold uppercase tracking-wider text-void transition-colors duration-300 hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
        >
          <span>
            {isSubmitting
              ? 'Transmitting...'
              : 'Transmit message'}
          </span>

          {isSubmitting ? (
            <LoaderCircle
              size={21}
              className="shrink-0 motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Send
              size={21}
              strokeWidth={1.8}
              className="shrink-0"
              aria-hidden="true"
            />
          )}
        </motion.button>

        {/* Submission feedback */}
        <div aria-live="polite" aria-atomic="true">
          <AnimatePresence initial={false}>
            {status && (
              <motion.div
                key={status.type}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 8,
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.25,
                }}
                className={`flex items-start gap-3 border p-4 ${
                  status.type === 'error'
                    ? 'border-solar/50 bg-solar/5'
                    : 'border-lime/40 bg-lime/5'
                }`}
              >
                {status.type === 'error' ? (
                  <CircleAlert
                    size={21}
                    className="mt-0.5 shrink-0 text-solar"
                    aria-hidden="true"
                  />
                ) : (
                  <CircleCheck
                    size={21}
                    className="mt-0.5 shrink-0 text-lime"
                    aria-hidden="true"
                  />
                )}

                <div className="min-w-0">
                  <p
                    className={`font-bold ${
                      status.type === 'error'
                        ? 'text-solar'
                        : 'text-lime'
                    }`}
                  >
                    {status.title}
                  </p>

                  <p className="mt-1 text-sm leading-relaxed text-cream/70">
                    {status.message}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Development notice */}
        {!contactSubmission.enabled && (
          <div className="flex items-start gap-2 border-t border-cream/15 pt-4">
            <CircleAlert
              size={15}
              className="mt-0.5 shrink-0 text-cream/50"
              aria-hidden="true"
            />

            <p className="font-mono text-xs leading-relaxed text-cream/50">
              Message delivery is currently unavailable.
              Form validation is active.
            </p>
          </div>
        )}
      </form>
    </motion.div>
  )
}

export default ContactForm
