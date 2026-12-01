
import { motion, useReducedMotion } from 'motion/react'
import {
  Users,
  User,
  Plus,
  Minus,
  CircleAlert,
  ShieldCheck,
} from 'lucide-react'

import ParticipantDetails from './ParticipantDetails'
import { registrationLimits } from '../../data/registration'

function TeamConfiguration({
  event,
  registration,
  onTeamNameChange,
  onTeamSizeChange,
  onMemberChange,
  errors = {},
}) {
  const reduceMotion = useReducedMotion()

  if (!event || event.participationType !== 'Team') {
    return null
  }

  const { min, max } = event.teamSize
  const { teamName, teamSize, members, participant } =
    registration

  const fixedSize = min === max

  function getMemberErrors(index) {
    const prefix = `members.${index}.`

    return Object.fromEntries(
      Object.entries(errors)
        .filter(([key]) => key.startsWith(prefix))
        .map(([key, message]) => [
          key.slice(prefix.length),
          message,
        ])
    )
  }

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
          <Users size={15} aria-hidden="true" />
          Step 03 / Team configuration
        </div>

        <h3 className="font-display text-4xl uppercase leading-none text-cream sm:text-5xl">
          Assemble your crew.
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-cream/60">
          Configure your team and enter the details of
          every crew member participating in {event.title}.
        </p>
      </div>

      {/* Team name */}
      <div>
        <label
          htmlFor="registration-team-name"
          className="mb-2 block text-sm font-medium text-cream"
        >
          Team name
          <span aria-hidden="true" className="ml-1 text-solar">
            *
          </span>
        </label>

        <input
          id="registration-team-name"
          name="teamName"
          type="text"
          value={teamName}
          onChange={(event) =>
            onTeamNameChange(event.target.value)
          }
          placeholder="Enter your crew name"
          maxLength={registrationLimits.teamName.max}
          required
          aria-invalid={Boolean(errors.teamName)}
          aria-describedby={
            errors.teamName
              ? 'registration-team-name-error'
              : undefined
          }
          className={`w-full min-h-12 border bg-void px-4 py-3 text-sm text-cream outline-none placeholder:text-cream/30 focus:border-lime focus-visible:ring-1 focus-visible:ring-lime ${
            errors.teamName
              ? 'border-solar'
              : 'border-cream/20'
          }`}
        />

        {errors.teamName && (
          <p
            id="registration-team-name-error"
            role="alert"
            className="mt-2 flex items-start gap-2 text-xs text-solar"
          >
            <CircleAlert
              size={14}
              aria-hidden="true"
              className="shrink-0"
            />
            {errors.teamName}
          </p>
        )}
      </div>

      {/* Team size selector */}
      <div
        className="border border-cream/20 bg-cream/3 p-4 sm:p-5"
        role="group"
        aria-labelledby="team-size-label"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4
              id="team-size-label"
              className="text-sm font-bold text-cream"
            >
              Team size
            </h4>

            <p className="mt-1 text-xs text-cream/60">
              {fixedSize
                ? `Exactly ${min} participants required`
                : `${min}–${max} participants allowed`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onTeamSizeChange(teamSize - 1)}
              disabled={teamSize <= min}
              aria-label="Decrease team size"
              className="flex size-11 items-center justify-center border border-cream/20 text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-lime disabled:cursor-not-allowed disabled:opacity-30 motion-reduce:transition-none"
            >
              <Minus size={18} aria-hidden="true" />
            </button>

            <span
              aria-live="polite"
              aria-atomic="true"
              className="min-w-10 text-center font-mono text-2xl font-bold text-lime"
            >
              {String(teamSize).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => onTeamSizeChange(teamSize + 1)}
              disabled={teamSize >= max}
              aria-label="Increase team size"
              className="flex size-11 items-center justify-center border border-cream/20 text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-lime disabled:cursor-not-allowed disabled:opacity-30 motion-reduce:transition-none"
            >
              <Plus size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="mt-4 border-t border-cream/15 pt-3 text-xs text-cream/50">
          Team size includes the team leader.
          {fixedSize && ' This event has a fixed team size.'}
        </p>

        {errors.teamSize && (
          <p role="alert" className="mt-2 text-xs text-solar">
            {errors.teamSize}
          </p>
        )}
      </div>

      {/* Team leader summary */}
      <div className="border border-lime/30 bg-lime/5 p-4">
        <div className="flex items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center border border-lime/40 text-lime">
            <ShieldCheck size={22} aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-wider text-lime">
              Member 01 / Team leader
            </p>

            <p className="mt-2 wrap-break-word font-bold text-cream">
              {participant.fullName || 'Team leader'}
            </p>

            <p className="mt-1 wrap-break-word text-xs text-cream/60">
              {participant.email}
            </p>

            <p className="mt-2 text-xs text-cream/50">
              Details carried forward from Step 02.
            </p>
          </div>
        </div>
      </div>

      {/* Additional team members */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display text-2xl uppercase text-cream">
            Crew members
          </h4>

          <span className="font-mono text-xs text-lime">
            {members.length} additional
          </span>
        </div>

        {errors.members && (
          <p role="alert" className="text-xs text-solar">
            {errors.members}
          </p>
        )}

        {members.map((member, index) => (
          <motion.fieldset
            key={index}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 8 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
            }}
            className="min-w-0 border border-cream/20 bg-cream/3 p-4 sm:p-5"
          >
            <legend className="px-2 font-mono text-xs uppercase tracking-wider text-lime">
              Member {String(index + 2).padStart(2, '0')}
            </legend>

            <div className="mb-5 flex items-center gap-3 border-b border-cream/15 pb-4">
              <User
                size={20}
                aria-hidden="true"
                className="shrink-0 text-lime"
              />

              <p className="min-w-0 wrap-break-word text-sm font-bold text-cream">
                {member.fullName || `Crew member ${index + 2}`}
              </p>
            </div>

            <ParticipantDetails
              participant={member}
              onParticipantChange={(field, value) =>
                onMemberChange(index, field, value)
              }
              errors={getMemberErrors(index)}
              compact
              idPrefix={`registration-member-${index + 2}`}
            />
          </motion.fieldset>
        ))}
      </div>

      {/* Team requirements */}
      <div className="flex items-start gap-3 border border-nova/30 bg-nova/5 p-4">
        <CircleAlert
          size={18}
          aria-hidden="true"
          className="shrink-0 text-nova"
        />

        <p className="text-xs leading-relaxed text-cream/65">
          Each participant must have unique contact details.
          Ensure all crew members agree to participate before
          continuing.
        </p>
      </div>
    </motion.div>
  )
}

export default TeamConfiguration
