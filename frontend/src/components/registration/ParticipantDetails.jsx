
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  User,
  ChevronDown,
  CircleAlert,
} from 'lucide-react'

import {
  studyYears,
  registrationLimits,
} from '../../data/registration'

import {
  validateParticipantField,
} from '../../utils/registrationValidation'

const inputClass =
  'w-full min-h-12 border border-cream/20 bg-void px-4 py-3 text-sm text-cream outline-none placeholder:text-cream/30 transition-colors focus:border-lime focus-visible:ring-1 focus-visible:ring-lime motion-reduce:transition-none'

const participantFields = [
  {
    name: 'fullName',
    label: 'Full name',
    placeholder: 'Enter your full name',
    type: 'text',
    autoComplete: 'name',
    maxLength: registrationLimits.fullName.max,
    fullWidth: true,
  },
  {
    name: 'email',
    label: 'Email address',
    placeholder: 'student@example.com',
    type: 'email',
    autoComplete: 'email',
    maxLength: registrationLimits.email.max,
  },
  {
    name: 'phone',
    label: 'Mobile number',
    placeholder: '+91 98765 43210',
    type: 'tel',
    autoComplete: 'tel',
    maxLength: 20,
  },
  {
    name: 'college',
    label: 'College / Institution',
    placeholder: 'Enter your college name',
    type: 'text',
    autoComplete: 'organization',
    maxLength: registrationLimits.college.max,
    fullWidth: true,
  },
  {
    name: 'department',
    label: 'Department',
    placeholder: 'e.g. Computer Science',
    type: 'text',
    maxLength: registrationLimits.department.max,
  },
  {
    name: 'studyYear',
    label: 'Year of study',
    type: 'select',
    options: studyYears,
  },
]

function ParticipantField({
  field,
  value,
  onChange,
  onBlur,
  error,
  idPrefix,
}) {
  const inputId = `${idPrefix}-${field.name}`
  const errorId = `${inputId}-error`

  const sharedProps = {
    id: inputId,
    name: field.name,
    value: value ?? '',
    required: true,
    onChange: (event) =>
      onChange(field.name, event.target.value),
    onBlur: () => onBlur(field.name),
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    className: `${inputClass} ${
      error ? 'border-solar' : ''
    }`,
  }

  return (
    <div
      className={`min-w-0 ${
        field.fullWidth ? 'sm:col-span-2' : ''
      }`}
    >
      <label
        htmlFor={inputId}
        className="mb-2 block text-sm font-medium text-cream"
      >
        {field.label}
        <span
          aria-hidden="true"
          className="ml-1 text-solar"
        >
          *
        </span>
      </label>

      {field.type === 'select' ? (
        <div className="relative">
          <select
            {...sharedProps}
            className={`${sharedProps.className} appearance-none pr-10`}
          >
            <option value="">Select year</option>

            {field.options.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>

          <ChevronDown
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lime"
          />
        </div>
      ) : (
        <input
          {...sharedProps}
          type={field.type}
          placeholder={field.placeholder}
          autoComplete={field.autoComplete ?? 'off'}
          maxLength={field.maxLength}
        />
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-solar"
        >
          <CircleAlert
            size={14}
            aria-hidden="true"
            className="mt-0.5 shrink-0"
          />
          {error}
        </p>
      )}
    </div>
  )
}

function ParticipantDetails({
  participant,
  onParticipantChange,
  errors = {},
  isTeam = false,
  compact = false,
  idPrefix = 'registration-participant',
}) {
  const reduceMotion = useReducedMotion()
  const [touched, setTouched] = useState({})

  function handleBlur(field) {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }))
  }

  function getFieldError(field) {
    if (errors[field]) {
      return errors[field]
    }

    if (touched[field]) {
      return validateParticipantField(
        field,
        participant[field]
      )
    }

    return ''
  }

  return (
    <motion.div
      initial={
        reduceMotion || compact
          ? false
          : { opacity: 0, y: 10 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.3,
      }}
      className="space-y-6"
    >
      {!compact && (
        <div>
          <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-lime">
            <User size={15} aria-hidden="true" />
            Step 02 / Participant details
          </div>

          <h3 className="font-display text-4xl uppercase leading-none text-cream sm:text-5xl">
            Identify yourself.
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-cream/60">
            {isTeam
              ? 'Enter the team leader’s details. You can add the remaining crew members in the next step.'
              : 'Enter your participant details to continue your NOVAFEST registration.'}
          </p>
        </div>
      )}

      {isTeam && !compact && (
        <div className="flex items-center gap-3 border border-lime/30 bg-lime/5 p-4">
          <User
            size={20}
            aria-hidden="true"
            className="shrink-0 text-lime"
          />

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-lime">
              Team leader
            </p>

            <p className="mt-1 text-xs text-cream/60">
              Primary participant and team contact.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {participantFields.map((field) => (
          <ParticipantField
            key={field.name}
            field={field}
            value={participant[field.name]}
            onChange={onParticipantChange}
            onBlur={handleBlur}
            error={getFieldError(field.name)}
            idPrefix={idPrefix}
          />
        ))}
      </div>

      {!compact && (
        <p className="border-t border-cream/15 pt-4 text-xs leading-relaxed text-cream/50">
          All fields are required. Registration details
          are not submitted until the final review step.
        </p>
      )}
    </motion.div>
  )
}

export default ParticipantDetails
