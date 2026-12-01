
import { motion, useReducedMotion } from 'motion/react'
import {
  CalendarDays,
  Clock,
  MapPin,
  Users,
  User,
  Ticket,
  Radio,
  Asterisk,
  LockKeyhole,
} from 'lucide-react'

function SummaryRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <Icon
        size={18}
        aria-hidden="true"
        className="mt-0.5 shrink-0 text-(--event-accent)"
      />

      <div className="min-w-0">
        <p className="text-xs text-cream/50">
          {label}
        </p>

        <p className="mt-1 wrap-break-word text-sm font-medium text-cream">
          {value}
        </p>
      </div>
    </div>
  )
}

function MissionSummary({ event, registration }) {
  const reduceMotion = useReducedMotion()

  const isTeam = event?.participationType === 'Team'

  const accent = event?.accent ?? '#C6F432'

  const formattedDate = event
    ? new Date(`${event.date}T00:00:00`).toLocaleDateString(
        'en-IN',
        {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }
      )
    : ''

  const formattedTime = event
    ? new Date(
        `${event.date}T${event.time}:00`
      ).toLocaleTimeString('en-IN', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })
    : ''

  return (
    <aside
      aria-label="Mission summary"
      style={{ '--event-accent': accent }}
      className="min-w-0 border border-cream/20 bg-cream/3"
    >
      {/* Panel heading */}
      <div className="flex items-center justify-between gap-3 border-b border-cream/15 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <Radio
            size={16}
            aria-hidden="true"
            className="text-lime"
          />

          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-lime">
            Mission summary
          </h3>
        </div>

        <Asterisk
          size={20}
          aria-hidden="true"
          className="text-solar"
        />
      </div>

      {event ? (
        <motion.div
          key={event.id}
          initial={
            reduceMotion ? false : { opacity: 0 }
          }
          animate={{ opacity: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.3,
          }}
        >
          {/* Decorative mission artwork */}
          <div className="relative isolate flex h-40 items-center justify-center overflow-hidden border-b border-cream/15 bg-(--event-accent)/5">
            <svg
              viewBox="0 0 300 160"
              className="absolute inset-0 h-full w-full text-(--event-accent)"
              aria-hidden="true"
            >
              {Array.from({ length: 16 }, (_, index) => (
                <path
                  key={`vertical-${index}`}
                  d={`M${index * 20} 0V160`}
                  stroke="currentColor"
                  opacity=".08"
                />
              ))}

              {Array.from({ length: 9 }, (_, index) => (
                <path
                  key={`horizontal-${index}`}
                  d={`M0 ${index * 20}H300`}
                  stroke="currentColor"
                  opacity=".08"
                />
              ))}

              <circle
                cx="150"
                cy="80"
                r="65"
                fill="none"
                stroke="currentColor"
                strokeDasharray="4 6"
                opacity=".5"
              />

              <circle
                cx="150"
                cy="80"
                r="48"
                fill="none"
                stroke="currentColor"
                opacity=".25"
              />

              <path
                d="M150 5V155M75 80H225"
                stroke="currentColor"
                opacity=".2"
              />
            </svg>

            <div className="relative flex size-20 items-center justify-center border border-(--event-accent)/50 bg-void text-(--event-accent)">
              {isTeam ? (
                <Users
                  size={36}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              ) : (
                <Ticket
                  size={36}
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
              )}
            </div>
          </div>

          <div className="space-y-5 p-4 sm:p-6">
            {/* Selected event */}
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-(--event-accent)">
                {event.category} / {event.id}
              </p>

              <h4 className="mt-2 wrap-break-word font-display text-4xl uppercase leading-none text-cream">
                {event.title}
              </h4>

              <p className="mt-2 text-sm text-cream/60">
                {event.tagline}
              </p>
            </div>

            {/* Event information */}
            <div className="space-y-4 border-t border-cream/15 pt-5">
              <SummaryRow
                icon={CalendarDays}
                label="Event date"
                value={formattedDate}
              />

              <SummaryRow
                icon={Clock}
                label="Event time (IST)"
                value={formattedTime}
              />

              <SummaryRow
                icon={MapPin}
                label="Venue"
                value={event.venue}
              />

              <SummaryRow
                icon={isTeam ? Users : User}
                label="Participation"
                value={
                  isTeam
                    ? `Team · ${registration.teamSize} members`
                    : 'Individual'
                }
              />
            </div>

            {/* Live fee summary */}
            <div className="border-t border-cream/15 pt-5">
              <p className="font-mono text-xs uppercase tracking-wider text-cream/60">
                Registration fee
              </p>

              <p className="mt-2 font-display text-5xl text-(--event-accent)">
                ₹{event.fee.toLocaleString('en-IN')}
              </p>

              <p className="mt-2 text-xs text-cream/50">
                {isTeam ? 'Per team entry' : 'Per participant'}
              </p>
            </div>
          </div>
        </motion.div>
      ) : (
        <div className="flex min-h-64 flex-col items-center justify-center gap-4 p-6 text-center">
          <Ticket
            size={48}
            strokeWidth={1}
            aria-hidden="true"
            className="text-cream/30"
          />

          <h4 className="font-display text-2xl uppercase text-cream">
            Awaiting mission.
          </h4>

          <p className="max-w-xs text-sm leading-relaxed text-cream/50">
            Select an event to view its schedule,
            participation requirements and registration fee.
          </p>
        </div>
      )}

      {/* Submission notice */}
      <div className="flex items-start gap-3 border-t border-cream/15 p-4 sm:p-5">
        <LockKeyhole
          size={16}
          aria-hidden="true"
          className="shrink-0 text-lime"
        />

        <p className="text-xs leading-relaxed text-cream/50">
        Demo payment mode. Registrations are securely submitted to the server. No real money is collected.
        </p>
      </div>
    </aside>
  )
}

export default MissionSummary
