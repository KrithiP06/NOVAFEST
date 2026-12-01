
import { motion, useReducedMotion } from 'motion/react'
import {
  User,
  Users,
  ShieldCheck,
  Ticket,
  CircleAlert,
  Check,
} from 'lucide-react'

import { studyYears } from '../../data/registration'

function ReviewField({ label, value }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-cream/50">
        {label}
      </dt>

      <dd className="mt-1 wrap-break-word text-sm font-medium text-cream">
        {value || 'Not provided'}
      </dd>
    </div>
  )
}

function ParticipantReview({ participant, title }) {
  const yearLabel = studyYears.find(
    (year) => year.value === participant.studyYear
  )?.label

  return (
    <div className="min-w-0 border border-cream/15 bg-cream/3 p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-2 border-b border-cream/15 pb-3">
        <User
          size={17}
          aria-hidden="true"
          className="shrink-0 text-lime"
        />

        <h5 className="font-mono text-xs uppercase tracking-wider text-lime">
          {title}
        </h5>
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ReviewField
          label="Full name"
          value={participant.fullName}
        />

        <ReviewField
          label="Email address"
          value={participant.email}
        />

        <ReviewField
          label="Mobile number"
          value={participant.phone}
        />

        <ReviewField
          label="College / Institution"
          value={participant.college}
        />

        <ReviewField
          label="Department"
          value={participant.department}
        />

        <ReviewField
          label="Year of study"
          value={yearLabel}
        />
      </dl>
    </div>
  )
}

function RegistrationReview({
  event,
  registration,
  onRulesChange,
  errors = {},
}) {
  const reduceMotion = useReducedMotion()

  if (!event) return null

  const isTeam = event.participationType === 'Team'

  return (
    <motion.div
      initial={
        reduceMotion ? false : { opacity: 0, y: 10 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : 0.3,
      }}
      className="space-y-6"
    >
      {/* Step heading */}
      <div>
        <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-lime">
          <ShieldCheck size={15} aria-hidden="true" />

          Step {isTeam ? '04' : '03'} / Final review
        </div>

        <h3 className="font-display text-4xl uppercase leading-none text-cream sm:text-5xl">
          Prepare for launch.
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-cream/60">
          Review your registration details and event
          requirements before continuing.
        </p>
      </div>

      {/* Event review */}
      <div
        style={{ '--event-accent': event.accent }}
        className="border border-(--event-accent)/40 bg-(--event-accent)/5 p-4 sm:p-5"
      >
        <div className="flex items-start gap-3">
          <Ticket
            size={24}
            aria-hidden="true"
            className="shrink-0 text-(--event-accent)"
          />

          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-wider text-(--event-accent)">
              Selected mission
            </p>

            <h4 className="mt-2 wrap-break-word font-display text-3xl uppercase text-cream">
              {event.title}
            </h4>

            <p className="mt-1 text-sm text-cream/60">
              {event.category} · {event.participationType}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 pt-4">
          <span className="text-sm text-cream/60">
            Registration fee
          </span>

          <span className="font-display text-3xl text-(--event-accent)">
            ₹{event.fee.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* Participant review */}
      <div className="space-y-3">
        <h4 className="font-display text-2xl uppercase text-cream">
          Participant details
        </h4>

        <ParticipantReview
          participant={registration.participant}
          title={isTeam ? 'Member 01 / Team leader' : 'Primary participant'}
        />
      </div>

      {/* Team review */}
      {isTeam && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Users
              size={20}
              aria-hidden="true"
              className="text-lime"
            />

            <h4 className="font-display text-2xl uppercase text-cream">
              Team details
            </h4>
          </div>

          <dl className="grid grid-cols-2 gap-4 border border-lime/30 bg-lime/5 p-4">
            <ReviewField
              label="Team name"
              value={registration.teamName}
            />

            <ReviewField
              label="Total participants"
              value={String(registration.teamSize)}
            />
          </dl>

          {registration.members.map((member, index) => (
            <ParticipantReview
              key={index}
              participant={member}
              title={`Member ${String(index + 2).padStart(2, '0')}`}
            />
          ))}
        </div>
      )}

      {/* Event rules */}
      <div className="border border-cream/20 p-4 sm:p-5">
        <h4 className="font-display text-2xl uppercase text-cream">
          Mission rules
        </h4>

        <ul className="mt-4 space-y-3">
          {event.rules.map((rule, index) => (
            <li
              key={index}
              className="flex items-start gap-3 text-sm leading-relaxed text-cream/70"
            >
              <Check
                size={16}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-lime"
              />

              <span>{rule}</span>
            </li>
          ))}
        </ul>

        {/* Rules acknowledgement */}
        <div className="mt-5 border-t border-cream/15 pt-5">
          <label
            htmlFor="registration-accepted-rules"
            className="flex cursor-pointer items-start gap-3"
          >
            <input
              id="registration-accepted-rules"
              name="acceptedRules"
              type="checkbox"
              checked={registration.acceptedRules}
              onChange={(event) =>
                onRulesChange(event.target.checked)
              }
              required
              aria-invalid={Boolean(errors.acceptedRules)}
              aria-describedby={
                errors.acceptedRules
                  ? 'registration-rules-error'
                  : undefined
              }
              className="mt-0.5 size-5 shrink-0 cursor-pointer accent-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
            />

            <span className="text-sm leading-relaxed text-cream">
              I have read and acknowledge the listed event
              rules and participation requirements.
            </span>
          </label>

          {errors.acceptedRules && (
            <p
              id="registration-rules-error"
              role="alert"
              className="mt-3 flex items-start gap-2 text-xs text-solar"
            >
              <CircleAlert
                size={14}
                aria-hidden="true"
                className="shrink-0"
              />

              {errors.acceptedRules}
            </p>
          )}
        </div>
      </div>

      {/* Preview notice */}
      <div className="flex items-start gap-3 border border-nova/40 bg-nova/5 p-4">
        <CircleAlert
          size={20}
          aria-hidden="true"
          className="shrink-0 text-nova"
        />

        <div>
          <p className="text-sm font-bold text-cream">
            Simulated payment mode
          </p>

          <p className="mt-1 text-xs leading-relaxed text-cream/60">
            Confirm your registration to reserve your spot. Your registration will be saved to the database using a simulated payment. No real money will be collected.
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default RegistrationReview
