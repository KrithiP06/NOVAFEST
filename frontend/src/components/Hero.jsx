
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import Planet from './Planet'
import Countdown from './Countdown'

function Hero() {
  const reduceMotion = useReducedMotion()

  const entrance = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  }

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  }

  const handleNavigation = (event, href) => {
    event.preventDefault()

    const target = document.getElementById(href.slice(1))

    if (!target) return

    if (window.location.hash !== href) {
      window.history.pushState(null, '', href)
    }

    requestAnimationFrame(() => {
      const navbarHeight =
        document.querySelector('header')?.offsetHeight || 0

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
      id="home"
      className="relative isolate overflow-hidden bg-void text-cream scroll-mt-20"
    >
      {/* Subtle technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#F5E9D2 1px, transparent 1px), linear-gradient(90deg, #F5E9D2 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Orbital atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at 65% 45%, rgba(121, 80, 242, 0.16), transparent 55%)',
        }}
      />

      {/* Main poster composition */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pt-6 pb-3 md:px-10 lg:pt-7">

        {/* Planet positioning layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[42%] -right-8 z-0 w-[95%] -translate-y-1/2 sm:top-1/2 sm:right-0 sm:w-[70%] lg:left-[24%] lg:right-auto lg:w-[58%]"
        >
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.85 }
            }
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1,
              delay: reduceMotion ? 0 : 0.2,
            }}
          >
            <Planet />
          </motion.div>
        </div>

        {/* Foreground content */}
        <motion.div
          variants={container}
          initial={reduceMotion ? false : 'hidden'}
          animate="visible"
          className="relative z-10"
        >
          {/* Transmission status */}
          <motion.div
            variants={entrance}
            className="mb-3 flex items-center gap-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-lime opacity-75 motion-safe:animate-ping" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>

            <span className="font-mono text-[10px] tracking-wider text-lime sm:text-xs">
              TRANSMISSION INCOMING
            </span>
          </motion.div>

          {/* Festival label */}
          <motion.p
            variants={entrance}
            className="mb-4 font-mono text-[10px] uppercase tracking-wider text-cream/70 sm:text-xs"
          >
            The ultimate college festival
          </motion.p>

          {/* Main festival title */}
          <motion.h1
            variants={entrance}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
            }}
            className="w-fit font-body text-[clamp(4rem,min(19vw,22svh),12rem)] font-bold uppercase leading-[0.82] tracking-[-0.045em] lg:origin-left lg:scale-x-110"
            style={{
              textShadow: '3px 3px 0 #101010',
            }}
          >
            <span className="block">
              NOVA
            </span>

            <span className="block text-solar">
              FEST
            </span>
          </motion.h1>

          {/* Festival tagline */}
          <motion.p
            variants={entrance}
            className="mt-5 w-fit font-body text-lg font-bold uppercase tracking-tight sm:text-2xl"
            style={{
              textShadow: '2px 2px 0 #101010',
            }}
          >
            Beyond the Ordinary.
          </motion.p>

          {/* Call-to-action buttons */}
          <motion.div
            variants={entrance}
            className="mt-4 flex flex-wrap gap-3"
          >
            <motion.a
              href="#events"
              onClick={(event) =>
                handleNavigation(event, '#events')
              }
              whileHover={
                reduceMotion ? undefined : { y: -3 }
              }
              whileTap={
                reduceMotion ? undefined : { scale: 0.97 }
              }
              className="group inline-flex items-center justify-center gap-3 bg-lime px-4 py-3 text-xs font-bold uppercase text-void transition-colors hover:bg-solar focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime sm:px-6 sm:py-4 sm:text-sm"
            >
              Explore Events

              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
              />
            </motion.a>

            <motion.a
              href="#register"
              onClick={(event) =>
                handleNavigation(event, '#register')
              }
              whileHover={
                reduceMotion ? undefined : { y: -3 }
              }
              whileTap={
                reduceMotion ? undefined : { scale: 0.97 }
              }
              className="inline-flex items-center justify-center gap-3 border border-cream/60 bg-void px-4 py-3 text-xs font-bold uppercase transition-colors hover:border-lime hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime sm:px-6 sm:py-4 sm:text-sm"
            >
              Register

              <ArrowUpRight
                size={18}
                aria-hidden="true"
              />
            </motion.a>
          </motion.div>
        
  </motion.div>

  {/* Countdown positioning layer */}
  <div className="relative z-20 mt-6 w-full xl:absolute xl:right-10 xl:top-1/2 xl:mt-0 xl:w-[22%] xl:-translate-y-1/2">
    <Countdown />
  </div>

</div>

{/* Bottom technical strip */}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10">
        <div className="flex items-center justify-between gap-3 border-t border-cream/10 py-3">

          <a
            href="#events"
            onClick={(event) =>
              handleNavigation(event, '#events')
            }
            className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-cream/70 transition-colors hover:text-lime"
          >
            Scroll to discover

            <ArrowDown
              size={15}
              aria-hidden="true"
              className="text-lime motion-safe:animate-bounce"
            />
          </a>

          <span className="font-mono text-[10px] uppercase tracking-widest text-lime">
            01 / Initiate
          </span>
        </div>
      </div>
    </section>
  )
}

export default Hero
