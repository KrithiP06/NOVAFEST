
import { useState } from 'react'

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'motion/react'

import {
  SearchX,
  RotateCcw,
  Asterisk,
  ArrowDownRight,
} from 'lucide-react'

import EventCard from './EventCard'
import EventFilters from './EventFilters'
import EventDetails from './EventDetails'

import { useEvents } from '../hooks/useEvents'


// Main Events section
function Events({ onRegisterEvent }) {
  const { events, loading, error, refreshEvents } = useEvents()

  const reduceMotion = useReducedMotion()

  // Search state
  const [searchQuery, setSearchQuery] = useState('')

  // Category filter state
  const [activeCategory, setActiveCategory] =
    useState('All')

  // Selected event for details modal
  const [selectedEvent, setSelectedEvent] =
    useState(null)

  // Normalize search text
  const normalizedSearch =
    searchQuery.trim().toLowerCase()

  // Filter events by search and category
  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      activeCategory === 'All' ||
      event.category === activeCategory

    const searchableText = [
      event.id,
      event.title,
      event.category,
      event.tagline,
      event.description,
      event.venue,
      event.participationType,
      event.difficulty,
    ]
      .join(' ')
      .toLowerCase()

    const matchesSearch =
      searchableText.includes(normalizedSearch)

    return matchesCategory && matchesSearch
  })

  // Reset search and category filters
  const handleReset = () => {
    setSearchQuery('')
    setActiveCategory('All')
  }

  // Open selected event details
  const handleViewDetails = (event) => {
    setSelectedEvent(event)
  }

  // Close event details
  const handleCloseDetails = () => {
    setSelectedEvent(null)
  }

  // Temporary registration navigation
 
function handleRegister(event) {
  if (!event || !event.isRegistrationOpen) {
    return
  }

  if (
    !window.confirm(
      `Start registration for ${event.title}? Any unfinished registration details will be reset.`
    )
  ) {
    return
  }

  onRegisterEvent?.(event.id)

  setSelectedEvent(null)

  requestAnimationFrame(() => {
    const target = document.getElementById('register')

    if (!target) return

    const navbarHeight =
      document.querySelector('header')?.offsetHeight ?? 0

    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight

    if (window.location.hash !== '#register') {
      window.history.pushState(null, '', '#register')
    }

    window.scrollTo({
      top: Math.max(0, targetPosition),
      left: 0,
      behavior: 'instant',
    })
  })
}


  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-cream/20 bg-void py-16 sm:py-20 lg:py-24"
    >

      {/* Decorative background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(#F5E9D208 1px, transparent 1px),
            linear-gradient(90deg, #F5E9D208 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Decorative background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-0 -z-10 h-96 w-96 rounded-full bg-nova/10 blur-[120px]"
      />

      {/* Main section container */}
      <div className="mx-auto w-full max-w-7xl px-5 md:px-10">

        {/* Section introduction */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 24 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
          className="mb-10 lg:mb-12"
        >

          {/* Technical section label */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

            <div className="flex items-center gap-3">

              <Asterisk
                size={21}
                aria-hidden="true"
                className="text-lime"
              />

              <p className="font-mono text-[10px] uppercase tracking-widest text-lime sm:text-xs">
                02 / Explore the unknown
              </p>

            </div>

            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-cream/40 sm:block">
              Sector_02 // Event directory
            </span>

          </div>

          {/* Main section heading */}
          <div className="flex items-end justify-between gap-5">

            <h2
              id="events-heading"
              className="min-w-0 font-display text-[clamp(3.25rem,10vw,8rem)] uppercase leading-[0.95]"
            >
              <span className="block text-cream">
                Discover
              </span>

              <span className="block text-solar">
                Events.
              </span>
            </h2>

            {/* Decorative arrow */}
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion
                  ? { x: 0, y: 0 }
                  : {
                      x: [0, 5, 0],
                      y: [0, 5, 0],
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 2.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              className="hidden text-lime sm:block"
            >
              <ArrowDownRight
                size={80}
                strokeWidth={1.2}
              />
            </motion.div>

          </div>

          {/* Section description */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/60 sm:text-lg">
            Find your arena. Challenge your limits.
            Make your mark on the universe.
            Explore our festival events and choose
            your next mission.
          </p>

        </motion.div>
              
        
{loading && (
  <p
    role="status"
    className="mb-6 animate-pulse border border-lime/30 p-4 font-mono text-xs uppercase tracking-widest text-lime"
  >
    Establishing connection / Loading events...
  </p>
)}

{error && (
  <div
    role="alert"
    className="mb-6 border border-solar/40 bg-solar/5 p-5"
  >
    <p className="text-sm text-solar">
      {error}
    </p>

    <button
      type="button"
      onClick={refreshEvents}
      className="mt-3 border border-solar px-4 py-2 font-mono text-xs uppercase text-solar hover:bg-solar hover:text-void"
    >
      Retry connection
    </button>
  </div>
)}

        {/* Search and category filters */}
        <EventFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          resultCount={filteredEvents.length}
          totalCount={events.length}
          onReset={handleReset}
        />

        {/* Event results */}
        <div className="mt-8">

          {loading || error ? null : filteredEvents.length > 0 ? (

            /* Responsive event cards grid */
            <motion.div
              layout={!reduceMotion}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
            >

              <AnimatePresence initial={false}>

                {filteredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onViewDetails={handleViewDetails}
                  />
                ))}

              </AnimatePresence>

            </motion.div>

          ) : (

            /* Empty search results */
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 10 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
              }}
              className="relative flex min-h-80 flex-col items-center justify-center overflow-hidden border border-dashed border-cream/20 bg-cream/5 px-5 py-12 text-center"
            >

              {/* Empty state artwork */}
              <div className="relative mb-6 flex h-28 w-28 items-center justify-center">

                <motion.div
                  aria-hidden="true"
                  animate={{
                    rotate: reduceMotion ? 0 : 360,
                  }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : {
                          duration: 18,
                          repeat: Infinity,
                          ease: 'linear',
                        }
                  }
                  className="absolute inset-0 rounded-full border border-dashed border-lime/40"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-3 rounded-full border border-cream/15"
                />

                <SearchX
                  size={48}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-lime"
                />

              </div>

              <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-lime">
                // Signal not detected
              </p>

              <h3 className="font-display text-4xl uppercase text-cream sm:text-5xl">
                No signal found.
              </h3>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/60">
                No events match your current search
                and category filters. Try a different
                keyword or reset your filters to
                discover all available missions.
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 bg-lime px-5 py-3 font-mono text-xs font-bold uppercase text-void transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
              >

                <RotateCcw
                  size={16}
                  aria-hidden="true"
                />

                Clear all filters

              </button>

            </motion.div>

          )}

        </div>

        {/* Section footer */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-cream/15 pt-5">

          <p className="font-mono text-[10px] uppercase tracking-wider text-cream/40">
            // NOVAFEST 2026 — Event directory
          </p>

          <div className="flex items-center gap-2">

            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-lime"
            />

            <span className="font-mono text-[10px] uppercase tracking-wider text-lime">
              {loading ? 'Connecting...' : error ? 'Directory offline' : 'Directory online'}
            </span>

          </div>

        </div>

      </div>

      {/* Event details modal */}
      {selectedEvent && (
        <EventDetails
          event={selectedEvent}
          onClose={handleCloseDetails}
          onRegister={handleRegister}
        />
      )}

    </section>
  )
}

export default Events
