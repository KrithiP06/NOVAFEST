
import { motion, useReducedMotion } from 'motion/react'
import {
  Asterisk,
  ArrowUpRight,
  ArrowRight,
  Rocket,
  CalendarDays,
} from 'lucide-react'

import Astronaut from './Astronaut'
import AboutStats from './AboutStats'
import MissionCards from './MissionCards'

function About() {
  const reduceMotion = useReducedMotion()

  // Navigate to existing sections with navbar offset
  const handleNavigation = (event, href) => {
    // Preserve normal modified-click behavior
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const target = document.getElementById(
      href.slice(1)
    )

    if (!target) return

    event.preventDefault()

    if (window.location.hash !== href) {
      window.history.pushState(null, '', href)
    }

    requestAnimationFrame(() => {
      const navbar = document.querySelector('header')

      const navbarHeight =
        navbar?.offsetHeight || 0

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight

      window.scrollTo({
        top: Math.max(0, targetPosition),
        left: 0,
        behavior: 'instant',
      })
    })
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-cream/20 bg-void py-16 sm:py-20 lg:py-24"
    >
      {/* Decorative background grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(to right, #F5E9D2 1px, transparent 1px), linear-gradient(to bottom, #F5E9D2 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />

      {/* Decorative purple background glow */}
<div
  className="pointer-events-none absolute top-0 -right-48 -z-10 size-125 rounded-full bg-nova/10 blur-[140px]"
  aria-hidden="true"
/>

      {/* Decorative orange background glow */}
<div
  className="pointer-events-none absolute -bottom-48 -left-48 -z-10 size-112.5 rounded-full bg-solar/10 blur-[140px]"
  aria-hidden="true"
/>

      {/* Main section container */}
      <div className="mx-auto w-full max-w-7xl px-5 md:px-10">

        {/* Section metadata */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 12 }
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
            duration: reduceMotion ? 0 : 0.4,
          }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-cream/20 pb-4 sm:mb-14"
        >
          <div className="flex items-center gap-3">
            <Asterisk
              size={22}
              className="shrink-0 text-lime"
              aria-hidden="true"
            />

            <span className="font-mono text-xs uppercase tracking-widest text-lime sm:text-sm">
              03 / KNOW THE MISSION
            </span>
          </div>

          <span className="hidden font-mono text-xs tracking-wider text-cream/40 sm:block">
            TRANSMISSION_003
          </span>
        </motion.div>

        {/* Introduction and astronaut artwork */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">

          {/* Festival introduction */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 28 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.65,
              ease: 'easeOut',
            }}
            className="min-w-0"
          >
            {/* Section label */}
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-lime sm:text-sm">
              ABOUT NOVAFEST
            </p>

            {/* Main heading */}
            <h2
              id="about-heading"
              className="font-display text-[clamp(3.25rem,7.5vw,6.5rem)] uppercase leading-[0.95] tracking-tight"
            >
              <span className="block text-cream">
                Beyond
              </span>

              <span className="block text-cream">
                the
              </span>

              <span className="block text-solar">
                Ordinary.
              </span>
            </h2>

            {/* Introduction tagline */}
            <p className="mt-7 max-w-xl font-body text-xl font-bold leading-snug text-cream sm:text-2xl">
              One festival. Infinite possibilities.
            </p>

            {/* Festival description */}
            <div className="mt-5 max-w-xl space-y-4 font-body text-base leading-relaxed text-cream/65 sm:text-lg">
              <p>
                NOVAFEST is a convergence of technology,
                creativity, culture and competition.
                Built for the next generation of
                explorers, innovators and creators.
              </p>

              <p>
                From coding challenges and gaming arenas
                to artistic expression and sporting
                competitions, NOVAFEST brings students
                together to discover their potential,
                challenge boundaries and create
                unforgettable experiences.
              </p>
            </div>

            {/* Decorative mission tagline */}
            <div className="mt-7 flex items-center gap-3">
              <span
                className="h-px w-8 shrink-0 bg-lime"
                aria-hidden="true"
              />

              <span className="font-mono text-xs uppercase tracking-wider text-lime">
                IGNITE YOUR POTENTIAL
              </span>
            </div>
          </motion.div>

          {/* Animated astronaut illustration */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.95 }
            }
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              ease: 'easeOut',
            }}
            className="min-w-0"
          >
            <Astronaut />
          </motion.div>

        </div>

        {/* Animated festival statistics */}
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <AboutStats />
        </div>

        {/* Mission and feature cards */}
        <div className="mt-16 sm:mt-20 lg:mt-24">
          <MissionCards />
        </div>

        {/* Call to action panel */}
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
            amount: 0.15,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            ease: 'easeOut',
          }}
          className="relative isolate mt-16 overflow-hidden border border-lime/60 bg-lime/5 p-6 sm:mt-20 sm:p-8 lg:mt-24 lg:p-12"
        >
          {/* CTA decorative background grid */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(to right, #C6F432 1px, transparent 1px), linear-gradient(to bottom, #C6F432 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
            aria-hidden="true"
          />

          {/* Decorative rocket artwork */}
          <div
            className="pointer-events-none absolute top-1/2 -right-12 -z-10 hidden -translate-y-1/2 text-lime/10 md:block"
            aria-hidden="true"
          >
            <Rocket
              size={300}
              strokeWidth={0.7}
            />
          </div>

          {/* CTA decorative orbital circles */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 -z-10 size-80 rounded-full border border-lime/15"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -top-16 -right-16 -z-10 size-80 rounded-full border border-lime/10"
            aria-hidden="true"
          />

          {/* CTA content */}
          <div className="relative z-10">

            {/* Festival date */}
            <div className="mb-5 flex items-center gap-3">
              <CalendarDays
                size={18}
                className="shrink-0 text-lime"
                aria-hidden="true"
              />

              <p className="font-mono text-xs uppercase tracking-wider text-lime sm:text-sm">
                25 DEC 2026 / THE NEXT FRONTIER
              </p>
            </div>

            {/* CTA heading */}
            <h3 className="font-display text-[clamp(2.75rem,6vw,5rem)] uppercase leading-none text-cream">
              Ready for launch?
            </h3>

            {/* CTA description */}
            <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-cream/65 sm:text-lg">
              Your next adventure begins here.
              Discover your passion, choose your
              challenge and become part of NOVAFEST 2026.
            </p>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

              {/* Register button */}
              <motion.a
                href="#register"
                onClick={(event) =>
                  handleNavigation(event, '#register')
                }
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -3 }
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.98 }
                }
                className="group inline-flex min-h-14 items-center justify-center gap-3 border border-lime bg-lime px-6 py-4 text-center font-body text-sm font-bold uppercase text-void transition-colors hover:bg-cream hover:border-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
              >
                Register Now

                <ArrowUpRight
                  size={20}
                  className="shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>

              {/* Explore events button */}
              <motion.a
                href="#events"
                onClick={(event) =>
                  handleNavigation(event, '#events')
                }
                whileHover={
                  reduceMotion
                    ? undefined
                    : { y: -3 }
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.98 }
                }
                className="group inline-flex min-h-14 items-center justify-center gap-3 border border-cream/40 bg-void px-6 py-4 text-center font-body text-sm font-bold uppercase text-cream transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime"
              >
                Explore Events

                <ArrowRight
                  size={20}
                  className="shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default About
