
import { useEffect, useRef, useState } from 'react'
import {
  motion,
  animate,
  useInView,
  useReducedMotion,
} from 'motion/react'
import { ArrowUpRight, Asterisk } from 'lucide-react'
import { useEvents } from '../hooks/useEvents'

// Reusable animated number component
function AnimatedNumber({ value, isInView, reduceMotion }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    // Wait until the statistics enter the viewport
    if (!isInView || reduceMotion) return

    // Animate from zero to the final value
    const controls = animate(0, value, {
      duration: 1.4,
      ease: 'easeOut',

      onUpdate: (latest) => {
        setCount(Math.round(latest))
      },
    })

    // Clean up animation when the component unmounts
    return () => controls.stop()
  }, [value, isInView, reduceMotion])

  // Display the final number immediately for reduced motion
  const displayValue = reduceMotion ? value : count

  return (
    <span
      className="block font-display text-[clamp(3.5rem,8vw,7rem)] leading-none tabular-nums"
      aria-hidden="true"
    >
      {String(displayValue).padStart(2, '0')}
    </span>
  )
}

// Reusable statistics card
function StatCard({ stat, index, isInView, reduceMotion }) {
  return (
    <motion.article
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 24 }
      }
      animate={
        isInView || reduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 24 }
      }
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion ? 0 : index * 0.12,
        ease: 'easeOut',
      }}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -5 }
      }
      className={`group relative isolate flex min-w-0 flex-col justify-between overflow-hidden border border-void p-5 text-void sm:p-6 lg:p-8 ${stat.background}`}
    >
      {/* Decorative background pattern */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(to right, #101010 1px, transparent 1px), linear-gradient(to bottom, #101010 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        aria-hidden="true"
      />

      {/* Decorative circular artwork */}
      <div
        className="pointer-events-none absolute -right-12 -bottom-12 -z-10 size-40 rounded-full border border-void/20"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-8 -bottom-8 -z-10 size-40 rounded-full border border-void/20"
        aria-hidden="true"
      />

      {/* Card number and decorative arrow */}
      <div
        className="mb-6 flex items-center justify-between"
        aria-hidden="true"
      >
        <span className="font-mono text-xs font-bold">
          {stat.id}
        </span>

        <motion.span
          className="inline-flex"
          whileHover={
            reduceMotion
              ? undefined
              : { x: 3, y: -3 }
          }
          transition={{ duration: 0.2 }}
        >
          <ArrowUpRight
            size={24}
            strokeWidth={2}
          />
        </motion.span>
      </div>

      {/* Statistics value and label */}
      <div>
        <AnimatedNumber
          value={stat.value}
          isInView={isInView}
          reduceMotion={reduceMotion}
        />

        {/* Stable accessible value for screen readers */}
        <span className="sr-only">
          {stat.value}
        </span>

        <h3 className="mt-3 font-display text-2xl uppercase leading-none sm:text-3xl">
          {stat.label}
        </h3>

        <p className="mt-3 font-body text-sm font-medium leading-relaxed text-void/80">
          {stat.description}
        </p>
      </div>

      {/* Decorative bottom line */}
      <div
        className="mt-6 h-px w-full bg-void/30"
        aria-hidden="true"
      />
    </motion.article>
  )
}

// Main About statistics component
function AboutStats() {
  const { events } = useEvents()

  // Calculate statistics directly from the event dataset
  const totalEvents = events.length

  const totalCategories = new Set(
    events.map((event) => event.category)
  ).size

  const totalFestivalDays = new Set(
    events.map((event) => event.date)
  ).size

  // Statistics card configuration
  const festivalStats = [
    {
      id: '01',
      value: totalEvents,
      label: 'Events',
      description: 'Find your challenge.',
      background: 'bg-lime',
    },
    {
      id: '02',
      value: totalCategories,
      label: 'Categories',
      description: 'Explore your passion.',
      background: 'bg-solar',
    },
    {
      id: '03',
      value: totalFestivalDays,
      label:
        totalFestivalDays === 1
          ? 'Festival Day'
          : 'Festival Days',
      description: 'Make every moment count.',
      background: 'bg-cream',
    },
  ]


  
  const containerRef = useRef(null)

  const reduceMotion = useReducedMotion()

  const isInView = useInView(containerRef, {
    once: true,
    amount: 0.2,
  })

  return (
    <div
      ref={containerRef}
      className="w-full"
    >
      {/* Statistics section heading */}
      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 12 }
        }
        animate={
          isInView || reduceMotion
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 12 }
        }
        transition={{
          duration: reduceMotion ? 0 : 0.4,
        }}
        className="mb-5 flex items-center gap-3"
      >
        <Asterisk
          size={20}
          className="shrink-0 text-lime"
          aria-hidden="true"
        />

        <h3 className="font-mono text-xs uppercase tracking-widest text-lime sm:text-sm">
          NOVAFEST IN NUMBERS
        </h3>

        <div
          className="h-px flex-1 bg-cream/20"
          aria-hidden="true"
        />
      </motion.div>

      {/* Responsive statistics grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {festivalStats.map((stat, index) => (
          <StatCard
            key={stat.id}
            stat={stat}
            index={index}
            isInView={isInView}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
    </div>
  )
}

export default AboutStats
