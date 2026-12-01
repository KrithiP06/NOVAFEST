
import { useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  Asterisk,
  ArrowRight,
  ArrowLeft,
  CircleCheck,
  CircleAlert,
  Rocket,
} from 'lucide-react'

import RegistrationProgress from './RegistrationProgress'
import EventSelection from './EventSelection'
import ParticipantDetails from './ParticipantDetails'
import TeamConfiguration from './TeamConfiguration'
import MissionSummary from './MissionSummary'
import RegistrationReview from './RegistrationReview'

import { useEvents } from '../../hooks/useEvents'
import { useAuth } from '../../hooks/useAuth'
import { registrationsApi } from '../../services/api'

import {
  createInitialRegistration,
  createTeamMember,
  getRegistrationSteps,
} from '../../data/registration'

import {
  validateEventSelection,
  validateParticipant,
  validateTeam,
  validateReview,
  validateRegistration,
  hasValidationErrors,
} from '../../utils/registrationValidation'

const primaryButtonClass =
  'inline-flex min-h-12 items-center justify-center gap-3 bg-lime px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-void transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime motion-reduce:transition-none'

const secondaryButtonClass =
  'inline-flex min-h-12 items-center justify-center gap-3 border border-cream/25 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime motion-reduce:transition-none'

function initializeRegistration(eventId, events) {
  const registration = createInitialRegistration()

  const event = events.find(
    (item) => item.id === eventId
  )

  if (!event || !event.isRegistrationOpen) {
    return registration
  }

  const teamSize =
    event.participationType === 'Team'
      ? event.teamSize.min
      : 1

  return {
    ...registration,
    eventId: event.id,
    teamSize,
    members: Array.from(
      { length: teamSize - 1 },
      () => createTeamMember()
    ),
  }
}

function Registration({ initialEventId = '', onLoginRequired }) {
  const { events, refreshEvents } = useEvents()
  const { user, loading } = useAuth()
  const [submitting, setSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState('')
  const [registrationResult, setRegistrationResult] = useState(null)
  const submissionLock = useRef(false)
  const reduceMotion = useReducedMotion()
  const formRef = useRef(null)
  const formPanelRef = useRef(null)

  const [registration, setRegistration] = useState(
    () => initializeRegistration(initialEventId, events)
  )

  const [currentStep, setCurrentStep] = useState('event')
  const [errors, setErrors] = useState({})
  const [previewComplete, setPreviewComplete] =
    useState(false)

  const selectedEvent = events.find(
    (event) => event.id === registration.eventId
  )

  const steps = getRegistrationSteps(selectedEvent)

  const currentIndex = steps.findIndex(
    (step) => step.id === currentStep
  )

  const isTeam =
    selectedEvent?.participationType === 'Team'

  const isFirstStep = currentIndex === 0
  const isLastStep = currentIndex === steps.length - 1

  // Scroll to the active form panel
  function focusFormPanel() {
    requestAnimationFrame(() => {
      const panel = formPanelRef.current

      if (!panel) return

      const navbarHeight =
        document.querySelector('header')?.offsetHeight ?? 0

      const targetPosition =
        panel.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight -
        16

      panel.focus({ preventScroll: true })

      window.scrollTo({
        top: Math.max(0, targetPosition),
        left: 0,
        behavior: 'instant',
      })
    })
  }

  // Focus the first invalid field
  function focusFirstError() {
    requestAnimationFrame(() => {
      const invalidField =
        formRef.current?.querySelector(
          '[aria-invalid="true"]'
        )

      if (invalidField) {
        invalidField.focus()
      } else {
        focusFormPanel()
      }
    })
  }

  // Clear errors when a field is edited
  function clearError(field) {
    setErrors((previous) => {
      const next = { ...previous }
      delete next[field]
      return next
    })
  }

  // Change selected event
  function handleEventChange(eventId) {
    const event = events.find(
      (item) => item.id === eventId
    )

    if (event && !event.isRegistrationOpen) {
      return
    }

    if (eventId === registration.eventId) return

    const teamSize =
      event?.participationType === 'Team'
        ? event.teamSize.min
        : 1

    setRegistration((previous) => ({
      ...previous,
      eventId: event?.id ?? '',
      teamName: '',
      teamSize,
      members: Array.from(
        { length: teamSize - 1 },
        () => createTeamMember()
      ),
      acceptedRules: false,
    }))

    setErrors({})
    setPreviewComplete(false)
  }

  // Update primary participant
  function handleParticipantChange(field, value) {
    setRegistration((previous) => ({
      ...previous,
      participant: {
        ...previous.participant,
        [field]: value,
      },
      acceptedRules: false,
    }))

    clearError(field)
  }

  // Update team name
  function handleTeamNameChange(value) {
    setRegistration((previous) => ({
      ...previous,
      teamName: value,
      acceptedRules: false,
    }))

    clearError('teamName')
  }

  // Dynamically resize team
  function handleTeamSizeChange(nextSize) {
    if (!isTeam) return

    const { min, max } = selectedEvent.teamSize

    if (
      !Number.isInteger(nextSize) ||
      nextSize < min ||
      nextSize > max
    ) {
      return
    }

    if (nextSize === registration.teamSize) return

    // Prevent accidental loss of entered member details
    if (nextSize < registration.teamSize) {
      const removedMembers =
        registration.members.slice(nextSize - 1)

      const containsDetails = removedMembers.some(
        (member) =>
          Object.values(member).some(
            (value) => String(value).trim() !== ''
          )
      )

      if (
        containsDetails &&
        !window.confirm(
          'Reducing the team size will remove the last member’s details. Continue?'
        )
      ) {
        return
      }
    }

    setRegistration((previous) => {
      const members = previous.members.slice(
        0,
        nextSize - 1
      )

      while (members.length < nextSize - 1) {
        members.push(createTeamMember())
      }

      return {
        ...previous,
        teamSize: nextSize,
        members,
        acceptedRules: false,
      }
    })

    setErrors({})
  }

  // Update additional team member
  function handleMemberChange(index, field, value) {
    setRegistration((previous) => ({
      ...previous,
      members: previous.members.map(
        (member, memberIndex) =>
          memberIndex === index
            ? { ...member, [field]: value }
            : member
      ),
      acceptedRules: false,
    }))

    // Clear related duplicate-contact errors
    setErrors((previous) => {
      const next = { ...previous }

      delete next[`members.${index}.${field}`]

      if (field === 'email' || field === 'phone') {
        Object.keys(next).forEach((key) => {
          if (
            key.startsWith('members.') &&
            key.endsWith(`.${field}`)
          ) {
            delete next[key]
          }
        })
      }

      return next
    })
  }

  // Update event rules acknowledgement
  function handleRulesChange(value) {
    setRegistration((previous) => ({
      ...previous,
      acceptedRules: value,
    }))

    clearError('acceptedRules')
  }

  // Validate the active step
  function validateCurrentStep() {
    switch (currentStep) {
      case 'event':
        return validateEventSelection(selectedEvent)

      case 'participant':
        return validateParticipant(
          registration.participant
        )

      case 'team':
        return validateTeam(
          registration,
          selectedEvent
        )

      case 'review':
        return validateReview(registration)

      default:
        return {}
    }
  }

  // Navigate to the next step
  function handleNext() {
    const stepErrors = validateCurrentStep()

    setErrors(stepErrors)

    if (hasValidationErrors(stepErrors)) {
      focusFirstError()
      return
    }

    const nextStep = steps[currentIndex + 1]

    if (nextStep) {
      setCurrentStep(nextStep.id)
      focusFormPanel()
    }
  }

  // Navigate backwards without losing details
  function handleBack() {
    const previousStep = steps[currentIndex - 1]

    if (previousStep) {
      setCurrentStep(previousStep.id)
      setErrors({})
      focusFormPanel()
    }
  }

  // Validate the complete registration
  async function handlePreviewSubmission() {
    const allErrors = validateRegistration(
      registration,
      selectedEvent
    )

    if (hasValidationErrors(allErrors)) {
      const eventErrors =
        validateEventSelection(selectedEvent)

      const participantErrors =
        validateParticipant(registration.participant)

      const teamErrors =
        validateTeam(registration, selectedEvent)

      if (hasValidationErrors(eventErrors)) {
        setCurrentStep('event')
        setErrors(eventErrors)
      } else if (
        hasValidationErrors(participantErrors)
      ) {
        setCurrentStep('participant')
        setErrors(participantErrors)
      } else if (hasValidationErrors(teamErrors)) {
        setCurrentStep('team')
        setErrors(teamErrors)
      } else {
        setCurrentStep('review')
        setErrors(validateReview(registration))
      }

      focusFirstError()
      return
    }

    if (loading || submissionLock.current) return

    if (!user) {
      onLoginRequired?.()
      return
    }

    if (user.role !== 'student') {
      setSubmissionError('Only student accounts can register.')
      return
    }

    const normalizeParticipant = (participant) => ({
      ...participant,
      fullName: participant.fullName.trim(),
      email: participant.email.trim().toLowerCase(),
      phone: participant.phone.replace(/[\s()-]/g, '').replace(/^\+91/, ''),
      college: participant.college.trim(),
      department: participant.department.trim(),
    })

    submissionLock.current = true
    setSubmitting(true)
    setSubmissionError('')
    setErrors({})

    try {
      const result = await registrationsApi.create({
        ...registration,
        participant: normalizeParticipant(registration.participant),
        teamName: registration.teamName.trim(),
        members: registration.members.map(normalizeParticipant),
      })

      setRegistrationResult(result.registration)
      setPreviewComplete(true)
      refreshEvents()
      focusFormPanel()
    } catch (error) {
      setSubmissionError(error.message)
    } finally {
      submissionLock.current = false
      setSubmitting(false)
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (previewComplete || submitting) return

    if (isLastStep) {
      handlePreviewSubmission()
    } else {
      handleNext()
    }
  }

  

  function handleReset() {
    setRegistrationResult(null)
    setSubmissionError('')
    setRegistration(createInitialRegistration())
    setCurrentStep('event')
    setErrors({})
    setPreviewComplete(false)
    focusFormPanel()
  }

  function renderCurrentStep() {
    switch (currentStep) {
      case 'event':
        return (
          <EventSelection
            eventId={registration.eventId}
            onEventChange={handleEventChange}
            errors={errors}
          />
        )

      case 'participant':
        return (
          <ParticipantDetails
            participant={registration.participant}
            onParticipantChange={handleParticipantChange}
            errors={errors}
            isTeam={isTeam}
          />
        )

      case 'team':
        return (
          <TeamConfiguration
            event={selectedEvent}
            registration={registration}
            onTeamNameChange={handleTeamNameChange}
            onTeamSizeChange={handleTeamSizeChange}
            onMemberChange={handleMemberChange}
            errors={errors}
          />
        )

      case 'review':
        return (
          <RegistrationReview
            event={selectedEvent}
            registration={registration}
            onRulesChange={handleRulesChange}
            errors={errors}
          />
        )

      default:
        return null
    }
  }

  return (
    <section
      id="register"
      aria-labelledby="registration-heading"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-cream/20 bg-void py-16 sm:py-20 lg:py-24"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,233,210,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(245,233,210,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 -z-10 size-125 rounded-full bg-lime/5 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-10">

        {/* Section metadata */}
        <div className="mb-8 flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest">
          <div className="flex items-center gap-2 text-lime">
            <Asterisk size={18} aria-hidden="true" />
            05 / Initiate registration
          </div>

          <span className="hidden text-cream/40 sm:block">
            Registration portal
          </span>
        </div>

        {/* Section heading */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
          }}
          className="mb-10 sm:mb-12"
        >
          <h2
            id="registration-heading"
            className="font-display text-[clamp(3.25rem,10vw,8rem)] uppercase leading-none text-cream"
          >
            Secure your{' '}
            <span className="text-solar">spot.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/65 sm:text-lg">
            Choose your mission. Assemble your crew.
            Prepare for launch.
          </p>
        </motion.div>

        {/* Registration progress */}
        <div className="mb-8">
          <RegistrationProgress
            steps={steps}
            currentStep={currentStep}
          />
        </div>

        {/* Main registration layout */}
        <div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-8">

          {/* Registration form panel */}
          <div
            ref={formPanelRef}
            tabIndex={-1}
            className="min-w-0 border border-cream/20 bg-void/90 p-4 outline-none sm:p-6 lg:p-8"
          >
            {previewComplete ? (
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                }}
                className="space-y-6 py-8 text-center sm:py-12"
              >
                <div className="mx-auto flex size-24 items-center justify-center border border-lime/40 bg-lime/5 text-lime">
                  <CircleCheck
                    size={48}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <p className="font-mono text-xs uppercase tracking-widest text-lime">
                  Registration confirmed
                </p>

                <h3
                  role="status"
                  className="font-display text-4xl uppercase leading-none text-cream sm:text-5xl"
                >
                  Mission accepted.
                </h3>

                <p className="mx-auto max-w-md text-sm leading-relaxed text-cream/65">
                  Your registration has been confirmed for{' '}
                  <strong className="text-cream">
                    {selectedEvent?.title}
                  </strong>.
                </p>

                <div className="mx-auto flex max-w-md items-start gap-3 border border-nova/40 bg-nova/5 p-4 text-left">
                  <CircleAlert
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-nova"
                  />

                  <p className="text-xs leading-relaxed text-cream/70">
                    Registration ID: {registrationResult?.registrationId}. Payment is simulated. No real money has been collected.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  

                  <button
                    type="button"
                    onClick={handleReset}
                    className={primaryButtonClass}
                  >
                    Start over
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={currentStep}
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0 }
                    }
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.2,
                    }}
                  >
                    {renderCurrentStep()}
                  </motion.div>
                </AnimatePresence>

                {/* Validation feedback */}
                {hasValidationErrors(errors) && (
                  <div
                    role="alert"
                    className="mt-6 flex items-start gap-3 border border-solar/30 bg-solar/5 p-4"
                  >
                    <CircleAlert
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-solar"
                    />

                    <p className="text-xs leading-relaxed text-cream/75">
                      Please correct the highlighted
                      information before continuing.
                    </p>
                  </div>
                )}

                {submissionError && (
                  <p role="alert" className="mt-5 border border-solar/40 bg-solar/5 p-4 text-sm text-solar">
                    {submissionError}
                  </p>
                )}

                {/* Step navigation */}
                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-cream/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {!isFirstStep ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={submitting}
                      className={secondaryButtonClass}
                    >
                      <ArrowLeft
                        size={16}
                        aria-hidden="true"
                      />
                      Back
                    </button>
                  ) : (
                    <span className="hidden sm:block" />
                  )}

                  <button
                    type="submit"
                    disabled={submitting || loading}
                    className={primaryButtonClass}
                  >
                    {isLastStep
                      ? 'Confirm registration (Demo payment)'
                      : 'Continue'}

                    {isLastStep ? (
                      <Rocket
                        size={17}
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowRight
                        size={17}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Live mission summary */}
          <div className="min-w-0 lg:sticky lg:top-24">
            <MissionSummary
              event={selectedEvent}
              registration={registration}
            />
          </div>
        </div>

        {/* Section footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 pt-5 font-mono text-xs uppercase tracking-wider text-cream/40">
          <span>NOVAFEST 2026 / Registration portal</span>
          <span className="text-lime">
            Registration online
          </span>
        </div>
      </div>
    </section>
  )
}

export default Registration
