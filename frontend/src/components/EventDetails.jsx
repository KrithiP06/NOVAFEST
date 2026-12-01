
import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'

import {
  X,
  CalendarDays,
  Clock,
  MapPin,
  Users,
  User,
  Timer,
  Trophy,
  Gauge,
  ArrowUpRight,
  ShieldCheck,
  Radio,
  Star,
  CodeXml,
  Cpu,
  Bot,
  Music,
  Guitar,
  Mic,
  Gamepad2,
  Palette,
  Camera,
  Target,
} from 'lucide-react'

// Event icon mapping
const eventIcons = {
  code: CodeXml,
  cpu: Cpu,
  bot: Bot,
  music: Music,
  guitar: Guitar,
  mic: Mic,
  gamepad: Gamepad2,
  gauge: Gauge,
  palette: Palette,
  camera: Camera,
  target: Target,
  trophy: Trophy,
}

// Format Indian currency
function formatCurrency(amount) {
  return `₹${amount.toLocaleString('en-IN')}`
}

// Format event date
function formatDate(date) {
  return new Date(`${date}T00:00:00+05:30`)
    .toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    })
    .toUpperCase()
}

// Convert 24-hour time into 12-hour time
function formatTime(time) {
  const [hours, minutes] = time.split(':').map(Number)

  const period = hours >= 12 ? 'PM' : 'AM'
  const displayHours = hours % 12 || 12

  return `${displayHours}:${String(minutes).padStart(2, '0')} ${period} IST`
}

// Format team size
function formatTeamSize(event) {
  if (event.participationType === 'Individual') {
    return 'Individual'
  }

  const { min, max } = event.teamSize

  return min === max
    ? `${min} members`
    : `${min}–${max} members`
}

// Reusable information tile
function InfoTile({ icon: Icon, label, value }) {
  return (
    <div className="min-w-0 border border-cream/15 bg-cream/5 p-3 sm:p-4">

      <Icon
        size={19}
        aria-hidden="true"
        className="mb-3 text-(--event-accent)"
      />

      <p className="font-mono text-[10px] uppercase tracking-wider text-cream/50">
        {label}
      </p>

      <p className="mt-1 wrap-break-word text-sm font-bold text-cream">
        {value}
      </p>

    </div>
  )
}

// Main event details modal
function EventDetails({
  event,
  onClose,
  onRegister,
}) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const reduceMotion = useReducedMotion()

  // Open the native modal and lock background scrolling
  useEffect(() => {
    const dialog = dialogRef.current

    if (!event || !dialog) return

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow

    if (!dialog.open) {
      dialog.showModal()
    }

    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    return () => {
      if (dialog.open) {
        dialog.close()
      }

      document.body.style.overflow = previousOverflow

      if (
        previouslyFocused instanceof HTMLElement &&
        previouslyFocused.isConnected
      ) {
        previouslyFocused.focus({
          preventScroll: true,
        })
      }
    }
  }, [event])

  // Do not render when no event is selected
  if (!event) return null

  const EventIcon = eventIcons[event.icon] || Star

  const isTeam = event.participationType === 'Team'

  const ParticipationIcon = isTeam ? Users : User

  const remainingSlots = Math.max(
    0,
    event.capacity - event.registered
  )

  const isFull = remainingSlots === 0

  const capacityPercentage =
    event.capacity > 0
      ? Math.min(
          100,
          Math.max(
            0,
            (event.registered / event.capacity) * 100
          )
        )
      : 100

  const information = [
    {
      icon: CalendarDays,
      label: 'Date',
      value: formatDate(event.date),
    },
    {
      icon: Clock,
      label: 'Time',
      value: formatTime(event.time),
    },
    {
      icon: MapPin,
      label: 'Venue',
      value: event.venue,
    },
    {
      icon: ParticipationIcon,
      label: isTeam ? 'Team size' : 'Participation',
      value: formatTeamSize(event),
    },
    {
      icon: Timer,
      label: 'Duration',
      value: event.duration,
    },
    {
      icon: Trophy,
      label: 'Prize pool',
      value: formatCurrency(event.prizePool),
    },
    {
      icon: Gauge,
      label: 'Difficulty',
      value: event.difficulty,
    },
    {
      icon: ShieldCheck,
      label: 'Event type',
      value: event.participationType,
    },
  ]

  // Close when clicking outside the modal
  const handleBackdropClick = (clickEvent) => {
    if (clickEvent.target === clickEvent.currentTarget) {
      onClose()
    }
  }

  // Close when pressing Escape
  const handleCancel = (cancelEvent) => {
    cancelEvent.preventDefault()
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="event-details-title"
      aria-describedby="event-details-description"
      onClick={handleBackdropClick}
      onCancel={handleCancel}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain border border-(--event-accent) bg-void p-0 text-cream shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      style={{
        '--event-accent': event.accent,
        colorScheme: 'dark',
      }}
    >
      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 12 }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.25,
        }}
      >

        {/* Modal top bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-cream/15 bg-void/95 px-4 py-3 backdrop-blur-md sm:px-6">

          <div className="flex min-w-0 items-center gap-2">

            <Radio
              size={17}
              aria-hidden="true"
              className="shrink-0 text-(--event-accent)"
            />

            <span className="font-mono text-[10px] uppercase tracking-wider text-(--event-accent) sm:text-xs">
              Event dossier / {event.id}
            </span>

          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close event details"
            className="shrink-0 cursor-pointer border border-cream/20 p-2 text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            <X size={21} aria-hidden="true" />
          </button>

        </div>

        {/* Event header */}
        <div className="relative overflow-hidden border-b border-cream/15 bg-cream/5 px-5 pb-6 pt-4 sm:px-8">

          {/* Technical background grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(${event.accent}18 1px, transparent 1px),
                linear-gradient(90deg, ${event.accent}18 1px, transparent 1px)
              `,
              backgroundSize: '28px 28px',
            }}
          />

          {/* Event artwork */}
          <div
            aria-hidden="true"
            className="relative flex h-36 items-center justify-center"
          >

            <svg
              viewBox="0 0 300 150"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >

              <circle
                cx="150"
                cy="75"
                r="65"
                stroke={event.accent}
                opacity="0.2"
              />

              <motion.g
                style={{
                  transformOrigin: '150px 75px',
                  transformBox: 'view-box',
                }}
                animate={{
                  rotate: reduceMotion ? 0 : 360,
                }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : {
                        duration: 24,
                        repeat: Infinity,
                        ease: 'linear',
                      }
                }
              >

                <circle
                  cx="150"
                  cy="75"
                  r="54"
                  stroke={event.accent}
                  strokeDasharray="4 6"
                  opacity="0.6"
                />

                <circle
                  cx="204"
                  cy="75"
                  r="3"
                  fill={event.accent}
                />

              </motion.g>

              <ellipse
                cx="150"
                cy="75"
                rx="100"
                ry="28"
                transform="rotate(-25 150 75)"
                stroke={event.accent}
                opacity="0.4"
              />

            </svg>

            <EventIcon
              size={68}
              strokeWidth={1.5}
              className="relative z-10"
              style={{
                color: event.accent,
                filter: `drop-shadow(0 0 12px ${event.accent}40)`,
              }}
            />

          </div>

          {/* Category and availability */}
          <div className="relative flex flex-wrap items-center gap-3">

            <span className="bg-(--event-accent) px-3 py-1 font-mono text-[10px] font-bold uppercase text-void">
              {event.category}
            </span>

            <span
              className={`flex items-center gap-2 font-mono text-[10px] uppercase ${
                isFull ? 'text-solar' : 'text-lime'
              }`}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-current"
              />

              {isFull
                ? 'Registration full'
                : 'Registration open'}
            </span>

          </div>

          {/* Event title */}
          <h2
            id="event-details-title"
            className="relative mt-4 wrap-break-word font-display text-4xl uppercase leading-tight sm:text-6xl"
          >
            {event.title}
          </h2>

          <p className="relative mt-2 text-sm text-cream/60 sm:text-base">
            {event.tagline}
          </p>

        </div>

        {/* Modal content */}
        <div className="space-y-7 p-5 sm:p-8">

          {/* Mission brief */}
          <section>

            <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-(--event-accent)">
              01 / Mission brief
            </h3>

            <p
              id="event-details-description"
              className="text-sm leading-relaxed text-cream/80 sm:text-base"
            >
              {event.description}
            </p>

          </section>

          {/* Event information tiles */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

            {information.map((item) => (
              <InfoTile
                key={item.label}
                icon={item.icon}
                label={item.label}
                value={item.value}
              />
            ))}

          </div>

          {/* Event rules */}
          <section className="border-t border-cream/15 pt-6">

            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-(--event-accent)">
              02 / Mission rules
            </h3>

            <ol className="space-y-3">

              {event.rules.map((rule, index) => (
                <li
                  key={rule}
                  className="flex items-start gap-3"
                >

                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-xs text-(--event-accent)"
                  >
                    {String(index + 1).padStart(2, '0')}.
                  </span>

                  <span className="text-sm leading-relaxed text-cream/80">
                    {rule}
                  </span>

                </li>
              ))}

            </ol>

          </section>

          {/* Registration capacity */}
          <section className="border-t border-cream/15 pt-6">

            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-(--event-accent)">
              03 / Registration status
            </h3>

            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">

              <span className="font-mono text-[10px] uppercase text-cream/60">
                {event.registered} / {event.capacity} registered
              </span>

              <span
                className={`font-mono text-[10px] uppercase ${
                  isFull ? 'text-solar' : 'text-lime'
                }`}
              >
                {isFull
                  ? 'Capacity reached'
                  : `${remainingSlots} slots left`}
              </span>

            </div>

            {/* Capacity progress bar */}
            <div
              role="progressbar"
              aria-label="Registration capacity used"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(capacityPercentage)}
              className="h-2 overflow-hidden bg-cream/10"
            >

              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { width: 0 }
                }
                animate={{
                  width: `${capacityPercentage}%`,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                }}
                className={`h-full ${
                  isFull ? 'bg-solar' : 'bg-lime'
                }`}
              />

            </div>

          </section>

        </div>

        {/* Registration footer */}
        <div className="sticky bottom-0 z-20 flex flex-wrap items-center justify-between gap-4 border-t border-cream/20 bg-void/95 p-5 backdrop-blur-md sm:px-8">

          <div>

            <p className="font-mono text-[10px] uppercase tracking-wider text-cream/50">
              Entry fee / {isTeam ? 'team' : 'person'}
            </p>

            <p className="mt-1 font-body text-3xl font-bold text-cream">
              {event.fee === 0
                ? 'FREE'
                : formatCurrency(event.fee)}
            </p>

          </div>

          <motion.button
            type="button"
            disabled={isFull}
            onClick={() => onRegister(event)}
            whileTap={
              reduceMotion || isFull
                ? undefined
                : { scale: 0.97 }
            }
            className="inline-flex items-center justify-center gap-3 bg-(--event-accent) px-5 py-4 font-mono text-xs font-bold uppercase text-void transition-colors enabled:cursor-pointer enabled:hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
          >
            {isFull
              ? 'Registration full'
              : 'Register now'}

            <ArrowUpRight
              size={18}
              aria-hidden="true"
            />

          </motion.button>

        </div>

      </motion.div>
    </dialog>
  )
}

export default EventDetails
