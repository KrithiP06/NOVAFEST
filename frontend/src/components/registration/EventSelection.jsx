
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  ChevronDown,
  Users,
  User,
  Ticket,
  CircleAlert,
  Radio,
} from 'lucide-react'

import { categories } from '../../data/events'
import { useEvents } from '../../hooks/useEvents'

const selectClass =
  'w-full appearance-none border border-cream/20 bg-void px-4 py-3 pr-10 text-sm text-cream outline-none transition-colors focus:border-lime focus-visible:ring-1 focus-visible:ring-lime motion-reduce:transition-none'

function EventSelection({
  eventId,
  onEventChange,
  errors = {},
}) {
  const { events } = useEvents()

  const reduceMotion = useReducedMotion()

  const selectedEvent = events.find(
    (event) => event.id === eventId
  )

  const [category, setCategory] = useState(
    selectedEvent?.category ?? 'All'
  )

  const activeCategory =
    selectedEvent?.category ?? category

  const filteredEvents = events.filter(
    (event) =>
      activeCategory === 'All' ||
      event.category === activeCategory
  )

  const isFull =
    selectedEvent &&
    !selectedEvent.isRegistrationOpen

  function handleCategoryChange(event) {
    const nextCategory = event.target.value

    setCategory(nextCategory)

    if (
      selectedEvent &&
      nextCategory !== 'All' &&
      selectedEvent.category !== nextCategory
    ) {
      onEventChange('')
    } else if (nextCategory === 'All') {
      onEventChange('')
    }
  }

  function handleEventChange(event) {
    const nextEventId = event.target.value

    setCategory(activeCategory)
    onEventChange(nextEventId)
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
          <Radio size={15} aria-hidden="true" />
          Step 01 / Event selection
        </div>

        <h3 className="font-display text-4xl uppercase leading-none text-cream sm:text-5xl">
          Choose your mission.
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-cream/60">
          Select an event to begin your NOVAFEST
          registration journey.
        </p>
      </div>

      {/* Category selection */}
      <div>
        <label
          htmlFor="registration-category"
          className="mb-2 block text-sm font-medium text-cream"
        >
          Event category
        </label>

        <div className="relative">
          <select
            id="registration-category"
            value={activeCategory}
            onChange={handleCategoryChange}
            className={selectClass}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === 'All' ? 'All categories' : item}
              </option>
            ))}
          </select>

          <ChevronDown
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lime"
          />
        </div>
      </div>

      {/* Event selection */}
      <div>
        <label
          htmlFor="registration-event"
          className="mb-2 block text-sm font-medium text-cream"
        >
          Select event
          <span className="ml-1 text-solar">*</span>
        </label>

        <div className="relative">
          <select
            id="registration-event"
            value={eventId}
            onChange={handleEventChange}
            required
            aria-invalid={Boolean(errors.eventId)}
            aria-describedby={
              errors.eventId
                ? 'registration-event-error'
                : undefined
            }
            className={`${selectClass} ${
              errors.eventId ? 'border-solar' : ''
            }`}
          >
            <option value="">Choose an event</option>

            {filteredEvents.map((event) => {
              const full =
                !event.isRegistrationOpen

              return (
                <option
                  key={event.id}
                  value={event.id}
                  disabled={full}
                >
                  {event.title}
                  {full ? ' — Unavailable' : ''}
                </option>
              )
            })}
          </select>

          <ChevronDown
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-lime"
          />
        </div>

        {errors.eventId && (
          <p
            id="registration-event-error"
            role="alert"
            className="mt-2 flex items-start gap-2 text-xs text-solar"
          >
            <CircleAlert
              size={14}
              aria-hidden="true"
              className="shrink-0"
            />
            {errors.eventId}
          </p>
        )}
      </div>

      {/* Selected event information */}
      {selectedEvent ? (
        <div
          aria-live="polite"
          style={{
            '--event-accent': selectedEvent.accent,
          }}
          className="space-y-4 border border-(--event-accent)/40 bg-(--event-accent)/5 p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-(--event-accent)">
              {selectedEvent.category}
            </span>

            <span
              className={`font-mono text-xs uppercase ${
                isFull ? 'text-solar' : 'text-lime'
              }`}
            >
              {isFull ? 'Registration unavailable' : 'Registration open'}
            </span>
          </div>

          <div>
            <h4 className="font-display text-3xl uppercase text-cream">
              {selectedEvent.title}
            </h4>

            <p className="mt-1 text-sm text-cream/60">
              {selectedEvent.tagline}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-cream/15 pt-4 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              {selectedEvent.participationType === 'Team' ? (
                <Users
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 text-(--event-accent)"
                />
              ) : (
                <User
                  size={20}
                  aria-hidden="true"
                  className="shrink-0 text-(--event-accent)"
                />
              )}

              <div>
                <p className="text-xs text-cream/50">
                  Participation
                </p>

                <p className="text-sm font-medium text-cream">
                  {selectedEvent.participationType === 'Team'
                    ? selectedEvent.teamSize.min ===
                      selectedEvent.teamSize.max
                      ? `${selectedEvent.teamSize.min} members`
                      : `${selectedEvent.teamSize.min}–${selectedEvent.teamSize.max} members`
                    : 'Individual'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Ticket
                size={20}
                aria-hidden="true"
                className="shrink-0 text-(--event-accent)"
              />

              <div>
                <p className="text-xs text-cream/50">
                  Entry fee
                </p>

                <p className="text-sm font-medium text-cream">
                  ₹{selectedEvent.fee.toLocaleString('en-IN')}
                  {' / '}
                  {selectedEvent.participationType === 'Team'
                    ? 'team'
                    : 'person'}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3 border border-dashed border-cream/20 p-5 text-cream/50">
          <Ticket size={24} aria-hidden="true" />

          <p className="text-sm">
            Select an event to view participation
            requirements and entry fees.
          </p>
        </div>
      )}
    </motion.div>
  )
}

export default EventSelection
