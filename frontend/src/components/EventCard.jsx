
import { motion, useReducedMotion } from 'motion/react'

import {
  CodeXml,
  Cpu,
  Bot,
  Music,
  Guitar,
  Mic,
  Gamepad2,
  Gauge,
  Palette,
  Camera,
  Target,
  Trophy,
  Users,
  User,
  CalendarDays,
  ArrowUpRight,
  Star,
} from 'lucide-react'

// Map dataset icon names to Lucide components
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

// Format currency using Indian numbering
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

// Format individual and team participation
function getParticipationLabel(event) {
  if (event.participationType === 'Individual') {
    return 'Individual'
  }

  const { min, max } = event.teamSize

  if (min === max) {
    return `Team · ${min} members`
  }

  return `Team · ${min}–${max} members`
}

// Reusable futuristic event artwork
function EventArtwork({ event }) {
  const reduceMotion = useReducedMotion()

  const EventIcon = eventIcons[event.icon] || Star

  return (
    <div
      aria-hidden="true"
      className="relative flex h-44 items-center justify-center overflow-hidden sm:h-48"
    >
      {/* Radial background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at center, ${event.accent}18, transparent 70%)`,
        }}
      />

      {/* Technical grid background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(${event.accent}0D 1px, transparent 1px),
            linear-gradient(90deg, ${event.accent}0D 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
        }}
      />

      {/* Orbital SVG artwork */}
      <svg
        viewBox="0 0 240 200"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
      >
        {/* Outer circle */}
        <circle
          cx="120"
          cy="100"
          r="84"
          stroke={event.accent}
          strokeWidth="0.8"
          opacity="0.2"
        />

        {/* Animated dashed orbital ring */}
        <motion.g
          style={{
            transformOrigin: '120px 100px',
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
            cx="120"
            cy="100"
            r="68"
            stroke={event.accent}
            strokeWidth="1"
            strokeDasharray="4 7"
            opacity="0.6"
          />

          <circle
            cx="188"
            cy="100"
            r="4"
            fill={event.accent}
          />
        </motion.g>

        {/* Diagonal orbital ring */}
        <ellipse
          cx="120"
          cy="100"
          rx="105"
          ry="32"
          transform="rotate(-35 120 100)"
          stroke={event.accent}
          strokeWidth="1"
          opacity="0.35"
        />

        {/* Technical crosshair */}
        <g
          stroke={event.accent}
          strokeWidth="0.7"
          opacity="0.15"
        >
          <path d="M120 5 V195" />
          <path d="M5 100 H235" />
        </g>

        {/* Decorative stars */}
        <circle
          cx="35"
          cy="45"
          r="2"
          fill={event.accent}
          opacity="0.7"
        />

        <circle
          cx="200"
          cy="155"
          r="2.5"
          fill={event.accent}
          opacity="0.5"
        />

        {/* Corner accents */}
        <path
          d="M12 30 V12 H30"
          stroke={event.accent}
          strokeWidth="1.5"
          opacity="0.7"
        />

        <path
          d="M210 188 H228 V170"
          stroke={event.accent}
          strokeWidth="1.5"
          opacity="0.7"
        />
      </svg>

      {/* Main event icon */}
      <motion.div
        className="relative z-10"
        whileHover={
          reduceMotion
            ? undefined
            : { scale: 1.12, rotate: -5 }
        }
        transition={{
          duration: reduceMotion ? 0 : 0.3,
        }}
      >
        <EventIcon
          size={82}
          strokeWidth={1.6}
          style={{
            color: event.accent,
            filter: `drop-shadow(0 0 12px ${event.accent}40)`,
          }}
        />
      </motion.div>
    </div>
  )
}

// Main reusable event card
function EventCard({ event, onViewDetails }) {
  const reduceMotion = useReducedMotion()

  const isFull = !event.isRegistrationOpen

  const ParticipationIcon =
    event.participationType === 'Team'
      ? Users
      : User

  return (
    <motion.article
      layout={!reduceMotion}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 20 }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.95 }
      }
      whileHover={
        reduceMotion
          ? undefined
          : { y: -6 }
      }
      transition={{
        duration: reduceMotion ? 0 : 0.25,
      }}
      className="group relative flex h-full min-w-0 flex-col overflow-hidden border border-cream/20 bg-void transition-colors hover:border-(--event-accent)"
      style={{
        '--event-accent': event.accent,
      }}
    >
      {/* Event artwork section */}
      <div className="relative border-b border-cream/15 bg-cream/5 p-4">

        {/* Category and event ID */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-(--event-accent)">
            {event.category}
          </span>

          <span className="font-mono text-[10px] text-cream/50">
            / {event.id}
          </span>
        </div>

        {/* Generated event artwork */}
        <EventArtwork event={event} />

        {/* Featured and availability indicators */}
        <div className="relative z-10 flex min-h-6 items-center justify-between gap-2">
          <div>
            {event.featured && (
              <span className="inline-flex items-center gap-1 bg-(--event-accent) px-2 py-1 font-mono text-[9px] font-bold uppercase text-void">
                <Star
                  size={10}
                  fill="currentColor"
                  aria-hidden="true"
                />

                Featured
              </span>
            )}
          </div>

          <span
            className={`flex items-center gap-1.5 font-mono text-[10px] uppercase ${
              isFull ? 'text-solar' : 'text-lime'
            }`}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-current"
            />

            {isFull ? 'Full' : 'Open'}
          </span>
        </div>
      </div>

      {/* Event information */}
      <div className="flex flex-1 flex-col p-5">

        {/* Event title */}
        <h3 className="font-display text-3xl uppercase leading-tight tracking-wide text-cream">
          {event.title}
        </h3>

        {/* Event tagline */}
        <p className="mt-2 text-sm text-cream/60">
          {event.tagline}
        </p>

        {/* Event metadata */}
        <div className="mt-5 space-y-3 border-y border-cream/15 py-4">

          {/* Participation type */}
          <div className="flex items-center gap-3">
            <ParticipationIcon
              size={16}
              className="shrink-0 text-(--event-accent)"
              aria-hidden="true"
            />

            <span className="text-sm text-cream/80">
              {getParticipationLabel(event)}
            </span>
          </div>

          {/* Event date */}
          <div className="flex items-center gap-3">
            <CalendarDays
              size={16}
              className="shrink-0 text-(--event-accent)"
              aria-hidden="true"
            />

            <time
              dateTime={event.date}
              className="font-mono text-xs text-cream/80"
            >
              {formatDate(event.date)}
            </time>
          </div>

          {/* Prize pool */}
          <div className="flex items-center gap-3">
            <Trophy
              size={16}
              className="shrink-0 text-(--event-accent)"
              aria-hidden="true"
            />

            <span className="text-sm text-cream/80">
              {formatCurrency(event.prizePool)} prize pool
            </span>
          </div>
        </div>

        {/* Push footer to bottom for equal-height cards */}
        <div className="flex-1" />

        {/* Entry fee and details button */}
        <div className="mt-5 flex items-center justify-between gap-3">

          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-cream/50">
              Entry fee
            </p>

            <p className="mt-1 font-body text-2xl font-bold text-cream">
              {event.fee === 0
                ? 'FREE'
                : formatCurrency(event.fee)}
            </p>
          </div>

          <motion.button
            type="button"
            onClick={() => onViewDetails(event)}
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.96 }
            }
            aria-label={`View details for ${event.title}`}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 bg-(--event-accent) px-4 py-3 font-mono text-xs font-bold uppercase text-void transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
          >
            Explore

            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </motion.button>

        </div>
      </div>
    </motion.article>
  )
}

export default EventCard
